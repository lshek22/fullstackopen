import { useState } from 'react'

const App = () => {
  const TITLE = 'give feedback'
  const STATISTICS = 'statistics'

  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <>
      <h1>{TITLE}</h1>
      <button onClick={() => {setGood(good + 1)}}>good</button>
      <button onClick={() => {setNeutral(neutral + 1)}}>neutral</button>
      <button onClick={() => {setBad(bad + 1)}}>bad</button>
      <h1>{STATISTICS}</h1>
      <p>good {good}</p>
      <p>neutral {neutral}</p>
      <p>bad {bad}</p>
      <p>all {good + bad + neutral}</p>
      <p>average {(good - bad) / (good + neutral + bad)}</p>
      <p>positive {good / (good + neutral + bad) * 100} %</p>
    </>
  )
}

export default App
