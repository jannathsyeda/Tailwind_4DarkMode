import { useState } from 'react'

import './App.css'
import Header from './Header'
import Footer from './Footer'
import Services from './Services'
import MainContent from './MainContent'
import { ThemeContext } from './ThemeContext'

function App() {
 const [darkMode, setDarkMode]=useState(true)

  return (
       <ThemeContext.Provider value={{darkMode, setDarkMode}}>

    <MainContent/>
      </ThemeContext.Provider>

 
  )
}

export default App
