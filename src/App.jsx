import { useState } from 'react'

function App() {
  const [waitlist, setWaitlist] = useState("")
  const [waitlists, setWaitlists] = useState([])


 function handleWaitlistChange(e) {
    setWaitlist(e.target.value)
  } 

  function add() {
    setWaitlists([...waitlists, waitlist])
    setWaitlist("")
  }

  return (
    <div>
      <h1>Tonight's Waitlist</h1>
      <hr/>
      {waitlists.length >= 6 ? (
      <h2>Waitlist Full</h2>
        ) : <>
      <input value={waitlist} onChange={handleWaitlistChange} placeholder='Your name' type="text" />
      <button onClick={add}>Join</button>
      <ul >
        {waitlists.map((w, i) => (
          <li key={i}>{w}</li>
        ))}
      </ul>
      </>}
    </div>
  )
}

export default App
