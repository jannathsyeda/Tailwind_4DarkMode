import React from 'react'
import Header from './Header'
import Services from './Services'
import Footer from './Footer'
import { useContext } from 'react'
import { ThemeContext } from './ThemeContext'

export default function MainContent() {
 const { darkMode } =useContext(ThemeContext)
  return (
    <>
<div className={`h-full w-full ${darkMode ? "dark" : ""}`}>
    <Header/>
    <Services/>
    <Footer/>
</div>
    

  
     </>
  )
}
