# Binary Systems & Pattern Simulator

Click bits and watch a number change, then run elementary cellular automata in the same page.

**Live:** https://abdo-alhadad.github.io/binary-systems-pattern-simulator/

## What it does
- 16-bit register you can toggle bit by bit, with +1, −1, shifts, invert and clear
- The same value read four ways: unsigned, signed two's complement, hex and octal, plus a popcount
- Pattern lab with rules 30, 90, 110, 150 and 184, drawn 65 cells wide and 26 rows deep
- Everything computed in the browser from `src/bits.js`; no data or backend

## Tech
- React 18 + Vite
- Plain CSS with custom properties
- Bit maths and the automaton step are small pure functions in `src/bits.js`
