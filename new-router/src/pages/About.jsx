import React from 'react'
import Header from '../Header/Header'
import { array } from '../data/list'
function About() {
  return (
    <div>
   <Header/>
      About
      <div>
        {
          array.map((item)=>(
            <div kay={item.id}>
              <img className="image" src={item.image}alt="" />
           {item.title} 
           {item.price}
            </div>
          ))
        }
      </div>
    </div>
  )
      }


export default About
