"""Train our own letter-to-sound model on CMU, for the words estimate_pronunciations.py has to guess.

Usage: python3 tools/train_g2p.py [--eval | --export]
  (needs torch; ~9 min on a CUDA GPU, ~2.5 h on CPU; a killed run resumes from its checkpoint)
Output: tools/data/g2p/model.pt (gitignored: retrain to regenerate; estimated.dict is the committed result).
--export writes the app's copy, src/assets/model/en-us/g2p.bin + g2p.json, and test/g2p_fixture.txt.

A small transformer (letters in, ARPAbet sounds with stress out). 1 word in 20 of CMU is held out to grade
it. g2p_en was trained on all of CMU, so its held-out score is flattered; British spellings (agonised,
which CMU lists as agonized) are the fair test, since neither model saw them.
"""
import json, random, sys, time, zlib
import torch
import torch.nn as nn
from wordfreq import iter_wordlist, zipf_frequency
from build_word_model import DATA, ROOT, SOUNDS, load_custom, load_dict
from estimate_pronunciations import VOWELS, Analogy, bare, respell, rhyme_key

MODEL = DATA / "g2p" / "model.pt"
CHECKPOINT = DATA / "g2p" / "checkpoint.pt"
PAD, BOS, EOS = 0, 1, 2
MAX_LEN = 40
DEV = "cuda" if torch.cuda.is_available() else "cpu"


def held_out(w):
    return zlib.crc32(w.encode()) % 20 == 0


class G2P(nn.Module):
    def __init__(self, chars, phones, d=256, layers=3):
        super().__init__()
        self.chars, self.phones = chars, phones
        self.cid = {c: i + 3 for i, c in enumerate(chars)}
        self.src = nn.Embedding(len(chars) + 3, d)
        self.tgt = nn.Embedding(len(phones) + 3, d)
        self.pos = nn.Embedding(MAX_LEN + 2, d)
        self.t = nn.Transformer(d, 4, layers, layers, 4 * d, 0.1, batch_first=True, norm_first=True)
        self.out = nn.Linear(d, len(phones) + 3)

    def embed(self, emb, x):
        return emb(x) + self.pos(torch.arange(x.size(1), device=DEV))

    def encode_words(self, words):
        return pad([[self.cid[c] for c in w] for w in words])

    def forward(self, x, y):
        mask = causal(y.size(1))
        h = self.t(self.embed(self.src, x), self.embed(self.tgt, y), tgt_mask=mask, tgt_is_causal=True,
                   src_key_padding_mask=x == PAD, tgt_key_padding_mask=y == PAD, memory_key_padding_mask=x == PAD)
        return self.out(h)

    @torch.no_grad()
    def predict(self, words, batch=512):
        """Greedy decoding. shortcut: no beam search; add it if a few points of accuracy matter."""
        self.eval()
        out = []
        for i in range(0, len(words), batch):
            x = self.encode_words(words[i:i + batch])
            mem = self.t.encoder(self.embed(self.src, x), src_key_padding_mask=x == PAD)
            y = torch.full((x.size(0), 1), BOS, device=DEV)
            done = torch.zeros(x.size(0), dtype=torch.bool, device=DEV)
            for _ in range(MAX_LEN):
                mask = causal(y.size(1))
                h = self.t.decoder(self.embed(self.tgt, y), mem, tgt_mask=mask, tgt_is_causal=True, memory_key_padding_mask=x == PAD)
                nxt = torch.where(done, PAD, self.out(h[:, -1]).argmax(-1))
                y = torch.cat([y, nxt[:, None]], 1)
                done |= nxt == EOS
                if done.all():
                    break
            for row in y[:, 1:].tolist():
                ph = []
                for t in row:
                    if t in (EOS, PAD):
                        break
                    ph.append(self.phones[t - 3])
                out.append(ph)
        return out


def causal(n):
    return torch.ones(n, n, dtype=torch.bool, device=DEV).triu(1)


def pad(rows):
    n = max(map(len, rows))
    return torch.tensor([r + [PAD] * (n - len(r)) for r in rows], device=DEV)


def load():
    saved = torch.load(MODEL, map_location=DEV)
    m = G2P(saved["chars"], saved["phones"])
    m.load_state_dict(saved["state"])
    return m.to(DEV)


def rhymes_like(p, truth):
    return any(bare(x) in VOWELS for x in p) and rhyme_key(p) == rhyme_key(truth)


def grade(name, words, guesses, truth):
    n = len(words)
    exact = sum(g == truth[w] for w, g in zip(words, guesses))
    rhyme = sum(rhymes_like(g, truth[w]) for w, g in zip(words, guesses))
    syl = sum(sum(x[-1].isdigit() for x in g) == sum(x[-1].isdigit() for x in truth[w]) for w, g in zip(words, guesses))
    print(f"  {name:28} rhyme {rhyme / n:6.1%}   exact {exact / n:6.1%}   syllables {syl / n:6.1%}   ({n} words)")
    return rhyme / n


def evaluate(model, cmu):
    from g2p_en import G2p
    g2p = G2p()
    analogy = Analogy(cmu)
    test = sorted(w for w in cmu if held_out(w) and len(w) <= MAX_LEN)
    print("held-out CMU words (g2p_en trained on these, so its score is flattered):")
    ours = grade("ours", test, model.predict(test), cmu)
    grade("g2p_en", test, [g2p.predict(w) for w in test], cmu)
    # Fair test: British spellings no CMU entry has; truth = the American word's CMU entry.
    brit = {}
    for w in iter_wordlist("en"):
        if zipf_frequency(w, "en") < 1.5:
            break
        if w not in cmu and w.isalpha() and (v := respell(w, cmu)) and "'" not in v:
            brit[w] = cmu[v]
    words = sorted(brit)
    print("British spellings (neither model saw them):")
    mine, theirs = model.predict(words), [[x for x in g2p.predict(w) if bare(x) in SOUNDS] for w in words]
    fair = grade("ours", words, mine, brit)
    grade("ours + look-alike endings", words, [analogy.fix(w, g) if g else g for w, g in zip(words, mine)], brit)
    grade("g2p_en", words, theirs, brit)
    grade("g2p_en + look-alike endings", words, [analogy.fix(w, g) if g else g for w, g in zip(words, theirs)], brit)
    return ours, fair


def train(cmu, epochs=30, batch=256):
    torch.manual_seed(0)
    random.seed(0)
    pairs = [(w, p) for w, p in cmu.items() if not held_out(w) and len(w) <= MAX_LEN and len(p) < MAX_LEN]
    chars = sorted({c for w in cmu for c in w})
    phones = sorted({x for p in cmu.values() for x in p})
    model = G2P(chars, phones).to(DEV)
    pid = {p: i + 3 for i, p in enumerate(phones)}
    steps = epochs * -(-len(pairs) // batch)
    opt = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=0.01)
    sched = torch.optim.lr_scheduler.OneCycleLR(opt, max_lr=1e-3, total_steps=steps, pct_start=0.1)
    loss_fn = nn.CrossEntropyLoss(ignore_index=PAD, label_smoothing=0.1)
    first = 0
    if CHECKPOINT.exists():  # a long run can be killed; pick up where it stopped
        ck = torch.load(CHECKPOINT, map_location=DEV)
        for part in (model, opt, sched):
            part.load_state_dict(ck[type(part).__name__])
        first = ck["epoch"]
    print(f"training on {len(pairs)} words, {sum(p.numel() for p in model.parameters()):,} weights, epochs {first + 1}-{epochs}")
    for epoch in range(first, epochs):
        model.train()
        random.seed(epoch)
        random.shuffle(pairs)
        # Similar lengths share a batch (less padding): sort within chunks of 50 batches.
        chunks = [sorted(pairs[i:i + batch * 50], key=lambda q: len(q[0])) for i in range(0, len(pairs), batch * 50)]
        batches = [c[i:i + batch] for c in chunks for i in range(0, len(c), batch)]
        random.shuffle(batches)
        total, start = 0.0, time.time()
        for b in batches:
            x = model.encode_words([w for w, _ in b])
            y = pad([[BOS] + [pid[t] for t in p] + [EOS] for _, p in b])
            logits = model(x, y[:, :-1])
            loss = loss_fn(logits.reshape(-1, logits.size(-1)), y[:, 1:].reshape(-1))
            opt.zero_grad()
            loss.backward()
            nn.utils.clip_grad_norm_(model.parameters(), 1.0)
            opt.step()
            sched.step()
            total += loss.item()
        print(f"epoch {epoch + 1}/{epochs}  loss {total / len(batches):.3f}  {time.time() - start:.0f}s", flush=True)
        MODEL.parent.mkdir(exist_ok=True)
        torch.save({"epoch": epoch + 1, **{type(p).__name__: p.state_dict() for p in (model, opt, sched)}}, CHECKPOINT)
    torch.save({"state": model.state_dict(), "chars": chars, "phones": phones}, MODEL)
    CHECKPOINT.unlink()
    return model


def export(model, cmu):
    """Weights for the app (src/engines/g2p.ts runs them in the rhyme worker): matrices as int8 with a
    float32 scale per row, everything else float32, in state_dict order. g2p.json says the layout.
    Run on CPU (CUDA_VISIBLE_DEVICES=) so test/g2p_fixture.txt matches what the app computes."""
    model.eval()
    meta, blobs = [], []
    with torch.no_grad():
        for name, param in model.state_dict().items():
            t = param.float().cpu()
            if t.dim() == 2:
                scale = t.abs().amax(1).clamp(min=1e-8) / 127
                q = (t / scale[:, None]).round().to(torch.int8)
                param.copy_(q.float() * scale[:, None])  # the model now holds exactly what the app will
                blobs += [scale.numpy().tobytes(), q.numpy().tobytes()]
                meta.append([name, list(t.shape), "i8"])
            else:
                blobs.append(t.numpy().tobytes())
                meta.append([name, list(t.shape), "f32"])
    out = ROOT / "src" / "assets" / "model" / "en-us"
    (out / "g2p.bin").write_bytes(b"".join(blobs))
    (out / "g2p.json").write_text(json.dumps({"chars": model.chars, "phones": model.phones, "heads": 4, "maxLen": MAX_LEN, "tensors": meta}), encoding="utf-8", newline="\n")
    test = sorted(w for w in cmu if held_out(w) and len(w) <= MAX_LEN)
    right = sum(rhymes_like(g, cmu[w]) for w, g in zip(test, model.predict(test))) / len(test)
    print(f"int8 weights: {right:.1%} held-out rhyme, {(out / 'g2p.bin').stat().st_size:,} bytes")
    assert right >= 0.77, "int8 weights lost too much; keep more bits"
    words = ["glowtown", "starlite", "skrrtin", "yeeted", "rizzler", "vibing", "slantsmith", "lyricize", "xylography", "agonised", "moonbeams", "heartbreaker"]
    (ROOT / "test" / "g2p_fixture.txt").write_text("".join(f"{w} {' '.join(p)}\n" for w, p in zip(words, model.predict(words))), encoding="utf-8", newline="\n")


def main():
    torch.set_num_threads(16)
    cmu = {**load_dict(DATA / "cmudict.dict"), **load_custom()}
    if "--export" in sys.argv:
        return export(load(), cmu)
    model = load() if "--eval" in sys.argv else train(cmu)
    ours, fair = evaluate(model, cmu)
    # Measured 2026-12-03: 78.5% held-out, 82.3% British (g2p_en: 75.9%, 48.3%).
    assert ours >= 0.77 and fair >= 0.80, "model rhymes worse than expected; don't regenerate estimated.dict with it"


if __name__ == "__main__":
    sys.exit(main())
