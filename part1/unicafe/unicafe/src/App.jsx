import { useState } from 'react'

const StatisticLine =({ text, value }) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{value}</td>
    </tr>
  )
}

const Statistics = ({ good, neutral, bad}) => {
  if (good === 0 && bad === 0 && neutral === 0) {
    return (
      <>
        <h3>No feedback given</h3>
      </>
    )  
  }
  return (
    <table>
      <tbody>
        <StatisticLine text="good" value={good} />
        <StatisticLine text="neutral" value={neutral} />
        <StatisticLine text="bad" value={bad} />
        <StatisticLine text="all" value={good + bad + neutral} />
        <StatisticLine text="average" value={(good - bad) / (good + neutral + bad)} />
        <StatisticLine text="positive" value={String(good / (good + neutral + bad) * 100) + " %"} />
      </tbody>
    </table>
  )
}

const Button = ({ text, value, fn}) => {
  return (
    <button onClick={() => {fn(value + 1)}}>{text}</button>
  )
}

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
      <Button text="good" value={good} fn={setGood} />
      <Button text="neutral" value={neutral} fn={setNeutral} />
      <Button text="bad" value={bad} fn={setBad} />
      <h1>{STATISTICS}</h1>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </>
  )
}

export default App
