// Melodies written as scale degrees, so one tune plays in any key: "1 2 3 - 5 . 8".
// A number is a degree of the key's scale (8 = 1 an octave up, 0 = 7 below), "-" holds the note before
// one more step, "." is a rest, "|" is a bar line for the reader and is ignored. One step = an eighth note.

export interface MelodyNote {
  degree: number | null; // null = rest
  semis: number | null; // above the key's tonic
  start: number; // in steps
  steps: number;
}

export function melodyNotes(notation: string, scale: number[]): MelodyNote[] {
  const out: MelodyNote[] = [];
  let t = 0;
  for (const tok of notation.split(/\s+/).filter((s) => s && s !== '|')) {
    if (tok === '-') {
      if (out.length) out[out.length - 1].steps++;
    } else if (tok === '.') {
      out.push({ degree: null, semis: null, start: t, steps: 1 });
    } else {
      const d = Number(tok);
      if (!Number.isInteger(d)) throw new Error(`bad melody token: ${tok}`);
      const i = (((d - 1) % 7) + 7) % 7;
      out.push({ degree: d, semis: scale[i] + 12 * Math.floor((d - 1) / 7), start: t, steps: 1 });
    }
    t++;
  }
  return out;
}

// Length in steps (a held note or rest counts its full length).
export const melodySteps = (notation: string) => notation.split(/\s+/).filter((s) => s && s !== '|').length;
