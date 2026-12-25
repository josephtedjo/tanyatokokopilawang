import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AdminLoginPage from './pages/AdminLoginPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <AdminLoginPage />
    </>
  )
}

export default App
