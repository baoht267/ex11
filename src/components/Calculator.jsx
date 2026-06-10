import { useState } from 'react'
import '../styles/Calculator.css'

function Calculator() {
  const [firstNumber, setFirstNumber] = useState('')
  const [secondNumber, setSecondNumber] = useState('')
  const [operator, setOperator] = useState('+')
  const [result, setResult] = useState(null)

  function calculate(event) {
    event.preventDefault()

    const a = Number(firstNumber)
    const b = Number(secondNumber)

    if (Number.isNaN(a) || Number.isNaN(b)) {
      setResult('Please enter valid numbers')
      return
    }

    if (operator === '/' && b === 0) {
      setResult('Cannot divide by zero')
      return
    }

    const operations = {
      '+': a + b,
      '-': a - b,
      '*': a * b,
      '/': a / b,
    }

    setResult(operations[operator])
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <span className="eyebrow">Exercise 2</span>
        <h2>Calculator</h2>
      </div>

      <form className="calculator" onSubmit={calculate}>
        <label>
          First number
          <input
            type="number"
            value={firstNumber}
            onChange={(event) => setFirstNumber(event.target.value)}
            placeholder="0"
          />
        </label>

        <label>
          Operator
          <select
            value={operator}
            onChange={(event) => setOperator(event.target.value)}
          >
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
          </select>
        </label>

        <label>
          Second number
          <input
            type="number"
            value={secondNumber}
            onChange={(event) => setSecondNumber(event.target.value)}
            placeholder="0"
          />
        </label>

        <button type="submit">Calculate</button>
      </form>

      <div className="result" aria-live="polite">
        Result: <strong>{result ?? '-'}</strong>
      </div>
    </section>
  )
}

export default Calculator
