import React, {useState, useEffect}  from 'react'

const API = "https://jsonplaceholder.typicode.com/posts"

function Profile() {
 const[list,setList] = useState([])
    async function getPosts() {
        try {
            const res = await fetch(API)
            const data = await res.json()
            console.log(data);
            setList(data)
        } catch (error) {
            console.log(error);
        }
    }
   
    
   useEffect(() => {
    getPosts()
   }, [])
  return (
    <div>
      Profile <br />
      
      <button onClick={()=>setTimer(timer + 1)} className='myBtn'>Click</button>
      <div>
        {
            user.map((item)=>(
                <div>
                    <h3>{item.body}</h3>
                    <p>{item.title}</p>
                </div>
            ))
                
            
        }
      </div>
    </div>
  )
}

export default Profile
