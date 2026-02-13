import { useState } from "react"
import "./styles.css"

export default function App() {
   const [num, setNum]=useState("")
   const [result, setResult]= useState("")
   const check=()=>{
     if(!num.trim()) return
     if(isNaN(num)) setResult("Not a valid number!")
     else if(num%2===0) setResult(`The number ${num} is even!`)
     else setResult(`Oops, ${num} is odd!`)
   }

  return (
    <div className="outerdiv">
         <h2>Even or Odd Checker</h2>
          <input type="text" name="number" placeholder="Enter a number" onChange={e=>setNum(e.target.value)} />
          <br />
          <br />
          <button onClick={check}>Check</button>
           <div className="result">{result}</div>
          
    </div>
  )
}