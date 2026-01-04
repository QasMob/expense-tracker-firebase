import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router'
import {Auth} from './pages/auth/index'
import {ExpenseTracker} from './pages/expense-tracker/index'

function App() {

  return (
    <Router>
      <Routes>
        <Route path='/' exact element={<Auth/>}  />
        <Route path='/expense-tracker' element={<ExpenseTracker/>} />
      </Routes>
    </Router>
  )
}

export default App
