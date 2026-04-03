import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
 
  const name= "Haripriya";
  const course= "Backend Developer";
  const age=22;
  return (
    <>
      <h1>Hello {name}</h1>
      <h2>I am a {course}</h2>
      <h4>I am {age} years old</h4>
      <p>Year 2026</p>
      <Profile />
    </>
  )
}

export default App
