import React from 'react'
import Card from '../components/Card/Card'

function Home() {
  return (
    <div>
      Home
      <div className='list'>
        <Card title="Banan" image="https://i.pinimg.com/1200x/fa/7e/b5/fa7eb51938758c0fbb50286016f74842.jpg"/>
        <Card title="Juzum" image="https://i.pinimg.com/1200x/a2/0b/03/a20b032e914a778d03f7f85073ca3e38.jpg"/>
        <Card  title="Almurut" image="https://i.pinimg.com/736x/73/f6/33/73f633bc59bdec91879dc5078f86d584.jpg"/>
        <Card title="Кулпунай"image="https://i.pinimg.com/736x/c6/44/1c/c6441c7da00b9fac6f794b791dbe176d.jpg"/>
        <Card title="Алма" image="https://i.pinimg.com/1200x/9e/d9/af/9ed9af2df619228c8d3c35d19caec9a0.jpg"/>
      </div>

    </div>
  )
}

export default Home
