import React from 'react'
import Header from '../Header/Header'
import { text } from '../data/list'

function Home() {
  return (
    <div>
       <Header/>
      Home
      <h1>{text}</h1>
    </div>
  )
}

export default Home
