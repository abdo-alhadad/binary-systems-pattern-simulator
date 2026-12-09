export const BIT_COUNT = 16;

export function toBits(value) {
  const bits = new Array(BIT_COUNT).fill(0);
  let rest = Math.abs(value) % 2 ** BIT_COUNT;
  for (let i = BIT_COUNT - 1; i >= 0; i -= 1) {
    bits[i] = rest % 2;
    rest = Math.floor(rest / 2);
  }
  return bits;
}

export function fromBits(bits) {
  return bits.reduce((total, bit, index) => (bit ? total + 2 ** (bits.length - 1 - index) : total), 0);
}

export function toSigned(unsigned) {
  return unsigned >= 2 ** (BIT_COUNT - 1) ? unsigned - 2 ** BIT_COUNT : unsigned;
}

export function groupBits(bits, size = 4) {
  const out = [];
  for (let i = 0; i < bits.length; i += size) out.push(bits.slice(i, i + size).join(''));
  return out.join(' ');
}

export const RULES = [
  { id: 30, name: 'Rule 30', note: 'Chaotic. Used as a random number source in Mathematica.' },
  { id: 90, name: 'Rule 90', note: 'XOR of the neighbours. Draws a Sierpinski triangle.' },
  { id: 110, name: 'Rule 110', note: 'Turing complete: simple rules, universal machine.' },
  { id: 150, name: 'Rule 150', note: 'XOR of the cell and both neighbours. Symmetric.' },
  { id: 184, name: 'Rule 184', note: 'Traffic flow: cars moving right into empty cells.' },
];

// One step of an elementary cellular automaton: the next state of a cell is
// looked up in the rule number, indexed by the three cells above it.
export function stepRow(row, ruleNumber) {
  const width = row.length;
  const next = new Array(width).fill(0);
  for (let i = 0; i < width; i += 1) {
    const left = row[(i - 1 + width) % width];
    const centre = row[i];
    const right = row[(i + 1) % width];
    const index = (left << 2) | (centre << 1) | right;
    next[i] = (ruleNumber >> index) & 1;
  }
  return next;
}

export function runAutomaton(ruleNumber, width, rows) {
  let row = new Array(width).fill(0);
  row[Math.floor(width / 2)] = 1;
  const grid = [row];
  for (let i = 1; i < rows; i += 1) {
    row = stepRow(row, ruleNumber);
    grid.push(row);
  }
  return grid;
}
