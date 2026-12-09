import { useMemo, useState } from 'react';
import { BIT_COUNT, RULES, fromBits, groupBits, runAutomaton, toBits, toSigned } from './bits.js';

const PATTERN_WIDTH = 65;
const PATTERN_ROWS = 26;

function Readout({ label, value, hint }) {
  return (
    <div className="readout">
      <span className="readout__label">{label}</span>
      <strong className="readout__value">{value}</strong>
      {hint ? <span className="readout__hint">{hint}</span> : null}
    </div>
  );
}

export default function App() {
  const [bits, setBits] = useState(() => toBits(172));
  const [rule, setRule] = useState(30);

  const unsigned = fromBits(bits);
  const signed = toSigned(unsigned);
  const ones = bits.filter(Boolean).length;

  function apply(next) {
    setBits(next.slice(0, BIT_COUNT));
  }

  function toggleBit(index) {
    apply(bits.map((bit, position) => (position === index ? (bit ? 0 : 1) : bit)));
  }

  const grid = useMemo(() => runAutomaton(rule, PATTERN_WIDTH, PATTERN_ROWS), [rule]);
  const activeRule = RULES.find((item) => item.id === rule);

  return (
    <div className="app">
      <header className="header">
        <div className="shell header__inner">
          <a className="logo" href="#top">
            <span className="logo__mark" aria-hidden="true" />
            Binary Lab
          </a>
          <nav className="header__nav">
            <span className="is-active">Register</span>
            <span>Patterns</span>
            <span>Notes</span>
          </nav>
          <span className="header__meta">{BIT_COUNT}-bit register</span>
        </div>
      </header>

      <section className="hero">
        <div className="shell">
          <span className="eyebrow">Flip a bit, watch the number change</span>
          <h1>Sixteen switches and the numbers they make.</h1>
          <p className="hero__text">
            A register you can click, read as unsigned, signed, hex or octal, plus a pattern lab that runs
            elementary cellular automata row by row. Every value here is computed in the browser.
          </p>
        </div>
      </section>

      <main className="shell">
        <section className="panel" id="top">
          <div className="panel__head">
            <h2>Register</h2>
            <span>Click any bit to toggle it</span>
          </div>

          <div className="bits" role="group" aria-label="Bits">
            {bits.map((bit, index) => (
              <button
                key={index}
                type="button"
                className={`bit ${bit ? 'is-on' : ''}`}
                onClick={() => toggleBit(index)}
                aria-pressed={Boolean(bit)}
                aria-label={`Bit ${BIT_COUNT - 1 - index}`}
              >
                <span className="bit__value">{bit}</span>
                <span className="bit__index">{BIT_COUNT - 1 - index}</span>
              </button>
            ))}
          </div>

          <div className="binaryLine">
            <code>{groupBits(bits)}</code>
            <span>{ones} set {ones === 1 ? 'bit' : 'bits'}</span>
          </div>

          <div className="readouts">
            <Readout label="Unsigned" value={unsigned.toLocaleString()} hint="0 – 65,535" />
            <Readout label="Signed" value={signed.toLocaleString()} hint="two's complement" />
            <Readout label="Hex" value={`0x${unsigned.toString(16).toUpperCase().padStart(4, '0')}`} />
            <Readout label="Octal" value={`0o${unsigned.toString(8)}`} />
          </div>

          <div className="ops">
            <button type="button" onClick={() => apply(toBits((unsigned + 1) % 2 ** BIT_COUNT))}>+1</button>
            <button type="button" onClick={() => apply(toBits((unsigned - 1 + 2 ** BIT_COUNT) % 2 ** BIT_COUNT))}>−1</button>
            <button type="button" onClick={() => apply([...bits.slice(1), 0])}>Shift left</button>
            <button type="button" onClick={() => apply([0, ...bits.slice(0, -1)])}>Shift right</button>
            <button type="button" onClick={() => apply(bits.map((bit) => (bit ? 0 : 1)))}>Invert</button>
            <button type="button" onClick={() => apply(new Array(BIT_COUNT).fill(0))}>Clear</button>
          </div>
        </section>

        <section className="panel">
          <div className="panel__head">
            <h2>Pattern lab</h2>
            <span>Elementary cellular automata, {PATTERN_WIDTH} cells wide</span>
          </div>

          <div className="rules">
            {RULES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`rule ${rule === item.id ? 'is-active' : ''}`}
                onClick={() => setRule(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="grid" style={{ gridTemplateColumns: `repeat(${PATTERN_WIDTH}, 1fr)` }}>
            {grid.flatMap((row, rowIndex) =>
              row.map((cell, cellIndex) => (
                <span key={`${rowIndex}-${cellIndex}`} className={cell ? 'cell is-on' : 'cell'} />
              )),
            )}
          </div>

          <p className="patternNote">
            <strong>{activeRule.name}:</strong> {activeRule.note} Each row is one step, and each cell looks at the
            three cells above it.
          </p>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer__inner">
          <span>Binary Lab — a React playground for bit patterns. No libraries beyond React.</span>
          <a href="https://github.com/abdo-alhadad/binary-systems-pattern-simulator">Source on GitHub</a>
        </div>
      </footer>
    </div>
  );
}
