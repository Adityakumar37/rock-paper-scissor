import { useState } from 'react'


function App() {
  const [userMove, setMove] = useState("")
  const [computerMove, setComputer] = useState("")
  const [result, setResult] = useState("")
  const [history, setHistory] = useState([])

  const[Uscore, setUscore] = useState(0)
  const[cscore, setcscore] = useState(0)

  let _history = []

  function HandleClick(_Usermove) {
    let _computerMove = ""
    const cmove = Math.random()

    if  (cmove < 0.3) {
      _computerMove = "ROCK"
    }
    else if  (cmove < 0.6){
       _computerMove = "PAPER"
    }
    else {
      _computerMove = "SCISSOR"
    }





    let _result = ""
    if (_Usermove === _computerMove) {
      _result = "DRAW"
    } else if (
      (_Usermove === "ROCK"    && _computerMove === "SCISSOR") ||
      (_Usermove === "PAPER"   && _computerMove === "ROCK")    ||
      (_Usermove === "SCISSOR" && _computerMove === "PAPER")
    ) {
      setUscore(Uscore+1)
      _result = "WIN"
    } else {
      setcscore(cscore+1)

      _result = "LOSE"

    }
    const newEntry = `You: ${_Usermove} | PC: ${_computerMove} | ${_result}`

    setHistory(x=>[...history, newEntry])


    


    setComputer(_computerMove)
    setMove(_Usermove)
    setResult(_result)
  }
  function res(){
    setComputer(0)
    setMove(0)
    setResult(0)
    setcscore(0)
    setUscore(0)
    setHistory(x=>[])
  }

return (
    <div style={{ maxWidth: "450px", margin: "40px auto", fontFamily: "sans-serif", padding: "0 16px" }}>
      
      <h1 style={{ textAlign: "center" }}>Rock Paper Scissor</h1>

      <div style={{ background: "#f5f5f5", borderRadius: "10px", padding: "16px", textAlign: "center", marginBottom: "16px" }}>
        <p>💻 Computer: <b>{computerMove || "?"}</b> |  You: <b>{userMove || "?"}</b></p>
        <h2 style={{ color: result === "WIN" ? "green" : result === "LOSE" ? "red" : "orange", margin: "8px 0" }}>
          {result || "Make a move!"}
        </h2>
      </div>

      <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginBottom: "16px" }}>
        <button onClick={() => HandleClick("ROCK")}    style={btn}>🪨 Rock</button>
        <button onClick={() => HandleClick("PAPER")}   style={btn}>📄 Paper</button>
        <button onClick={() => HandleClick("SCISSOR")} style={btn}>✂️ Scissor</button>
      </div>

      <div style={{ background: "#fff3cd", borderRadius: "10px", padding: "12px", textAlign: "center", marginBottom: "16px" }}>
        <b>Your Score: {Uscore}</b> &nbsp;|&nbsp; <b>Computer Score: {cscore}</b>
        <br/>
        <button onClick={() => res()} style={{ marginTop: "10px", padding: "6px 16px", cursor: "pointer" }}>🔄 Reset</button>
      </div>

      <hr/>
      <h3>History</h3>
      {history.map((x, i) => (
        <p key={i} style={{ background: "#f0f0f0", borderRadius: "6px", padding: "8px", marginBottom: "6px" }}>
          Round {i+1}: {x}
        </p>
      ))}
    </div>
  )
}

const btn = {
  padding: "10px 16px",
  fontSize: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  cursor: "pointer",
  background: "white"
}

export default App
