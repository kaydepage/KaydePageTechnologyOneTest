import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import './App.css'

function App() {
  const [number, setNumber] = useState('')
  const [words, setWords] = useState('')

  const fetchWords = async (number) => {
    const response = await axios.get(`http://localhost:5000/NumConverter?number=${number}`)
    setWords(response.data)
    return response.data
  }

  const {
    refetch,
    isError,
    error,
  } = useQuery({
    queryKey: ['convertNumber', number],
    queryFn: () => fetchWords(number),
    enabled: false,
  })

  const handleChange = (event) => {
    setNumber(event.target.value)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (number !== '') {
      refetch()
    }
  }
  return (
    <>
       
      <div className="converter-container">
        <h1>Number to Words Converter</h1>

        <form onSubmit={handleSubmit}>
          <label htmlFor="amount">Enter Amount</label>
          <input
            id="amount"
            type="number"
            step="0.01"
            value={number}
            onChange={handleChange}
            placeholder="e.g. 123.45"
          />
          <button type="submit">Convert</button>
        </form>

        <div className="result">
          {isError && <p style={{ color: 'red' }}>Error: {error.message}</p>}
          {!isError && words && <p>{words}</p>}
        </div>
      </div>

      

    </>
  )
}

export default App
