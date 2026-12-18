import React from 'react'
import NavbarCom from './components/NavbarCom'
import Home from './components/Home'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import './bootstrap.min.css'
import './App.css';

function App() {
  return (
    <>
      <NavbarCom />

      <Home/>

      <Skills />

      <Projects />

      <Contact />


    </>
  )
}

export default App