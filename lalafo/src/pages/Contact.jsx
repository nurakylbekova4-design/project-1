
import React, { useState } from 'react';

function Contact() {

  const [product, setProduct] = useState({ 
    title: "Mango", 
    price: 0, 
    image: "https://i.pinimg.com/1200x/d6/41/7f/d6417ff1b09abd79078ff061b83a5f25.jpg" 
  });

  
  const [list, setList] = useState(["Aruuke", "Miraida", "Ayana", "Nurgiza", "Aldina"]);

  
  const [box, setBox] = useState([]);
  const [newItem, setNewItem] = useState({ title: "", price: 0, image: "", id: "" });

  function handleChange(field, value) {
    setProduct({ ...product, [field]: value });
  }

 
  function handleNewItemChange(field, value) {
    setNewItem({ ...newItem, [field]: value });
  }


  function addItem() {
    if (newItem.title && newItem.price && newItem.image && newItem.id) {
      setBox([...box, newItem]); 
      setNewItem({ title: "", price: 0, image: "", id: "" });
    } else {
      alert("Ичин толтур!");
    }
  }

  return (
    <div>
      ontact

      <h2>Product</h2>
      <input 
        type="text" 
        placeholder='Title'
        value={product.title}
        onChange={(e) => handleChange("title", e.target.value)} 
      /> <br /><br />
      <input 
        type="number"
        placeholder='Price'
        value={product.price}
        onChange={(e) => handleChange("price", e.target.value)} 
      /> <br /><br />
      <input 
        type="url"
        placeholder='Image'
        value={product.image}
        onChange={(e) => handleChange("image", e.target.value)} 
      /> <br /><br />

      <div className='img'>
        <h2>{product.title}</h2>
        <p>Price: {product.price}</p>
        <img className='mango' src={product.image} alt="" width={150} />
      </div>

     
      <h2> Names</h2>
      <div>
        {list.map((item, index) => (
          <div key={index}>{item}</div>
        ))}
      </div> <br />

      
      <input 
        type="text" 
        placeholder="Title" 
        value={newItem.title}
        onChange={(e) => handleNewItemChange("title", e.target.value)} 
      /> <br /><br />
      <input 
        type="number" 
        placeholder="Price" 
        value={newItem.price}
        onChange={(e) => handleNewItemChange("price", e.target.value)} 
      /> <br /><br />
      <input 
        type="url" 
        placeholder="Image" 
        value={newItem.image}
        onChange={(e) => handleNewItemChange("image", e.target.value)} 
      /> <br /><br />
      <input 
        type="number" 
        placeholder="ID" 
        value={newItem.id}
        onChange={(e) => handleNewItemChange("id", e.target.value)} 
      /> <br /><br />
      <button onClick={addItem}>Add Item</button>

      {/* --- Box массивиндеги элементтерди көрсөтүү --- */}
      <h2>Box Items</h2>
      {box.map((item, index) => (
        <div key={index}>
          <h3>{item.title}</h3>
          <p>Price: {item.price}</p>
          <p>ID: {item.id}</p>
          <img src={item.image} alt={item.title} width={100} />
          <hr />
        </div>
      ))}
    </div>
  )
}

export default Contact;