// Our letter-to-sound model (tools/train_g2p.py, exported with --export), run in the rhyme worker for
// words the lexicon lacks. A pre-norm transformer, greedy decoding, the same maths as PyTorch's nn.Transformer.

export interface G2pMeta { chars: string[]; phones: string[]; heads: number; maxLen: number; tensors: [string, number[], 'i8' | 'f32'][] }

const BOS = 1, EOS = 2, FIRST = 3; // ids below FIRST are padding/start/end; chars and phones start at 3

export class G2p {
  private w = new Map<string, Float32Array>();
  private meta: G2pMeta;
  private cid: Map<string, number>;
  private d: number;
  private layers: number;
  private memo = new Map<string, string[]>();

  constructor(meta: G2pMeta, bin: ArrayBuffer) {
    this.meta = meta;
    let at = 0;
    for (const [name, shape, kind] of meta.tensors) {
      const n = shape.reduce((a, b) => a * b, 1);
      if (kind === 'f32') {
        this.w.set(name, new Float32Array(bin.slice(at, at + 4 * n)));
        at += 4 * n;
      } else {
        // int8 rows, each with its own float32 scale written first
        const [rows, cols] = shape;
        const scale = new Float32Array(bin.slice(at, at + 4 * rows));
        const q = new Int8Array(bin, at + 4 * rows, n);
        const f = new Float32Array(n);
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) f[r * cols + c] = q[r * cols + c] * scale[r];
        this.w.set(name, f);
        at += 4 * rows + n;
      }
    }
    if (at !== bin.byteLength) throw new Error('g2p.bin does not match g2p.json');
    this.d = meta.tensors.find(([n]) => n === 'src.weight')![1][1];
    this.layers = meta.tensors.filter(([n]) => /^t\.encoder\.layers\.\d+\.norm1\.weight$/.test(n)).length;
    this.cid = new Map(meta.chars.map((c, i) => [c, i + FIRST]));
  }

  /** ARPAbet sounds with stress digits (W AH1 N D ER0 F AH0 L); [] if the word has no letters the model knows. */
  predict(word: string): string[] {
    const known = this.memo.get(word);
    if (known) return known;
    const ids = [...word.toLowerCase()].map((c) => this.cid.get(c)).filter((x) => x !== undefined).slice(0, this.meta.maxLen);
    const out: string[] = [];
    if (ids.length) {
      const d = this.d, L = this.layers;
      // Encoder: every letter attends to every letter.
      let xs = ids.map((id, i) => add(this.row('src.weight', id), this.row('pos.weight', i)));
      for (let l = 0; l < L; l++) {
        const p = `t.encoder.layers.${l}.`;
        const qkv = xs.map((x) => this.lin(p + 'self_attn.in_proj_weight', p + 'self_attn.in_proj_bias', this.norm(p + 'norm1', x)));
        const ks = qkv.map((v) => v.subarray(d, 2 * d)), vs = qkv.map((v) => v.subarray(2 * d));
        xs = xs.map((x, i) => add(x, this.lin(p + 'self_attn.out_proj.weight', p + 'self_attn.out_proj.bias', this.attend(qkv[i].subarray(0, d), ks, vs))));
        xs = xs.map((x) => add(x, this.ff(p, this.norm(p + 'norm2', x))));
      }
      const mem = xs.map((x) => this.norm('t.encoder.norm', x));
      // Decoder keys/values for the letters, once per layer; for the sounds so far, grown one step at a time.
      const memK: Float32Array[][] = [], memV: Float32Array[][] = [], selfK: Float32Array[][] = [], selfV: Float32Array[][] = [];
      for (let l = 0; l < L; l++) {
        const p = `t.decoder.layers.${l}.multihead_attn.`;
        const kv = mem.map((m) => this.lin(p + 'in_proj_weight', p + 'in_proj_bias', m));
        memK.push(kv.map((v) => v.subarray(d, 2 * d)));
        memV.push(kv.map((v) => v.subarray(2 * d)));
        selfK.push([]);
        selfV.push([]);
      }
      let tok = BOS;
      for (let pos = 0; pos < this.meta.maxLen; pos++) {
        let x = add(this.row('tgt.weight', tok), this.row('pos.weight', pos));
        for (let l = 0; l < L; l++) {
          const p = `t.decoder.layers.${l}.`;
          const qkv = this.lin(p + 'self_attn.in_proj_weight', p + 'self_attn.in_proj_bias', this.norm(p + 'norm1', x));
          selfK[l].push(qkv.subarray(d, 2 * d));
          selfV[l].push(qkv.subarray(2 * d));
          x = add(x, this.lin(p + 'self_attn.out_proj.weight', p + 'self_attn.out_proj.bias', this.attend(qkv.subarray(0, d), selfK[l], selfV[l])));
          const q = this.lin(p + 'multihead_attn.in_proj_weight', p + 'multihead_attn.in_proj_bias', this.norm(p + 'norm2', x), d);
          x = add(x, this.lin(p + 'multihead_attn.out_proj.weight', p + 'multihead_attn.out_proj.bias', this.attend(q, memK[l], memV[l])));
          x = add(x, this.ff(p, this.norm(p + 'norm3', x)));
        }
        const logits = this.lin('out.weight', 'out.bias', this.norm('t.decoder.norm', x));
        let best = 0;
        for (let i = 1; i < logits.length; i++) if (logits[i] > logits[best]) best = i;
        if (best < FIRST) break; // end (or padding)
        out.push(this.meta.phones[best - FIRST]);
        tok = best;
      }
    }
    this.memo.set(word, out);
    return out;
  }

  private row(name: string, i: number) {
    return this.w.get(name)!.subarray(i * this.d, (i + 1) * this.d);
  }

  // y = W x + b, optionally only the first `rows` outputs (the query part of a q/k/v projection).
  private lin(wName: string, bName: string, x: Float32Array, rows?: number): Float32Array {
    const W = this.w.get(wName)!, b = this.w.get(bName)!, n = x.length, y = new Float32Array(rows ?? b.length);
    for (let r = 0; r < y.length; r++) {
      let s = b[r];
      for (let c = 0, o = r * n; c < n; c++) s += W[o + c] * x[c];
      y[r] = s;
    }
    return y;
  }

  private norm(name: string, x: Float32Array): Float32Array {
    const g = this.w.get(name + '.weight')!, b = this.w.get(name + '.bias')!, n = x.length;
    let mean = 0, v = 0;
    for (const a of x) mean += a;
    mean /= n;
    for (const a of x) v += (a - mean) ** 2;
    const k = 1 / Math.sqrt(v / n + 1e-5);
    return x.map((a, i) => (a - mean) * k * g[i] + b[i]);
  }

  private ff(p: string, x: Float32Array): Float32Array {
    const h = this.lin(p + 'linear1.weight', p + 'linear1.bias', x).map((a) => (a > 0 ? a : 0));
    return this.lin(p + 'linear2.weight', p + 'linear2.bias', h);
  }

  private attend(q: Float32Array, ks: Float32Array[], vs: Float32Array[]): Float32Array {
    const H = this.meta.heads, hd = this.d / H, out = new Float32Array(this.d), scale = 1 / Math.sqrt(hd);
    for (let h = 0; h < H; h++) {
      const o = h * hd;
      const s = ks.map((k) => {
        let t = 0;
        for (let i = 0; i < hd; i++) t += q[o + i] * k[o + i];
        return t * scale;
      });
      const max = Math.max(...s);
      const e = s.map((a) => Math.exp(a - max));
      const sum = e.reduce((a, b) => a + b, 0);
      vs.forEach((v, j) => {
        for (let i = 0; i < hd; i++) out[o + i] += (e[j] / sum) * v[o + i];
      });
    }
    return out;
  }
}

function add(a: Float32Array, b: Float32Array): Float32Array {
  return a.map((x, i) => x + b[i]);
}
