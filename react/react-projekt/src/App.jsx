import { useState } from 'react'
import './App.css'

function App() {
  let imie = "Jan";
  let rok = new Date().getFullYear();
  


  return (
    <div>ddd
      <h1>Aplikacja</h1>
      <p>Cześć, {imie}</p>
      <p>Mamy rok {rok}</p>
      <p>2 + 2 = {2+2}</p>
    </div>
      
  )
}

export default App
