import { useState } from 'react'

export default function App() {
  const [msg] = useState("React + Vite Frontend")
  return (
    <div>
      <h1>{msg}</h1>
      <p>CI/CD Demo Frontend</p>
    </div>
  )
}
