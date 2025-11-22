import React, { useState, useEffect } from 'react'

const buttons = [
  ['7', '8', '9', '/'],
  ['4', '5', '6', '*'],
  ['1', '2', '3', '-'],
  ['0', '.', '=', '+'],
]

export default function App() {
  const [display, setDisplay] = useState('0')
  const [overwrite, setOverwrite] = useState(false)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const k = e.key
      if ((/^[0-9.]$/).test(k)) inputDigit(k)
      else if (k === 'Enter' || k === '=') calculate()
      else if (k === 'Backspace') backspace()
      else if (['+', '-', '*', '/'].includes(k)) inputOperator(k)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [display, overwrite])

  const inputDigit = (digit: string) => {
    if (overwrite || display === '0') {
      setDisplay(digit === '.' ? '0.' : digit)
      setOverwrite(false)
    } else {
      if (digit === '.' && display.includes('.')) return
      setDisplay(display + digit)
    }
  }

  const inputOperator = (op: string) => {
    const last = display[display.length - 1]
    if (['+', '-', '*', '/'].includes(last)) {
      setDisplay(display.slice(0, -1) + op)
    } else {
      setDisplay(display + op)
    }
    setOverwrite(false)
  }

  const clear = () => { setDisplay('0'); setOverwrite(false) }
  const backspace = () => {
    if (display.length === 1) setDisplay('0')
    else setDisplay(display.slice(0, -1))
  }

  const calculate = () => {
    try {
      // safe evaluate: replace accidental leading operators
      const expr = display.replace(/[^0-9.+\-*/()]/g, '')
      // eslint-disable-next-line no-eval
      const result = Function('"use strict";return (' + expr + ')')()
      setDisplay(String(result))
      setOverwrite(true)
    } catch {
      setDisplay('Error')
      setOverwrite(true)
    }
  }

  return (
    <div className="app">
      <div className="stars">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="star"></div>
        ))}
      </div>
      <div className="calculator">
        <div className="display" role="display" aria-live="polite">{display}</div>
        <div className="pad">
          <div className="row actions">
            <button className="btn wide action" onClick={clear}>C</button>
            <button className="btn action" onClick={backspace}>⌫</button>
          </div>
          {buttons.map((row, i) => (
            <div className="row" key={i}>
              {row.map((b) => (
                <button
                  key={b}
                  className={`btn ${b === '=' ? 'equals' : ''} ${['+', '-', '*', '/'].includes(b) ? 'operator' : ''}`}
                  onClick={() => {
                    if (b === '=') calculate()
                    else if (['+', '-', '*', '/'].includes(b)) inputOperator(b)
                    else inputDigit(b)
                  }}
                >
                  {b}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
