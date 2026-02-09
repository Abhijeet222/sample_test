import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './component/navbar'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
   <h1 className="text-3xl font-bold text-blue-600">
  This is Working
</h1>
    </>
  )
}

export default App
