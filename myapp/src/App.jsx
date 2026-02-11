import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import SignUp from './components/SignUp'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Data from './components/Data'
import Statebasics from './components/Statebasics'
import Counter from './components/Counter'
import Name from './components/Name'
import CardsGet from './components/CardsGet'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   
   <Routes>
    <Route path='/login' element={<Login />}/>
    <Route path='/signup' element={<SignUp/>}/>
    <Route path='/data' element={<Data/>}/>
    <Route path='/statebasics' element={<Statebasics/>}/>
    <Route path='/counter' element={<Counter/>}/>
    <Route path='/name' element={<Name/>}/>
    <Route path='/cardsget' element={<CardsGet/>}/>
   </Routes>
  
    <NavBar/>
   
  
   </>
  )
}

export default App
