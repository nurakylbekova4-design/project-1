import React,{useState, useEffect} from 'react'

const API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/advertisement"

function Image() {
 const[list,setList] = useState([])

    async function getProduct() {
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
    getProduct()
   }, [])
  return (
    <div>
      Image <br />
   {
    list.map((item)=>(
<div key={item.title}>
    
</div>
    ))
   }
      
    </div>
  )
}

export default Image