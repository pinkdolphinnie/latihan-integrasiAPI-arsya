import { useEffect, useState } from 'react'
import axios from "axios";
import List from "./List";
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [contacts, setContacts] = useState([])

  useEffect(() => {
  // Mengambil Data
  axios.get("http://localhost:3000/contacts").then((res) => {
    setContacts(res?.data ?? [])
  })
  }, [])

  return (
    <div className="App">
      <header className="App-header">
        <img src="./public/logo-react1.png" className="App-logo" alt="logo" />
        <h3>DAFTAR NAMA</h3>

        <List data={contacts}/>
      </header>
    </div>
  )
}

export default App
