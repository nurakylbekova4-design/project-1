import React from 'react'
import Card from './Card.jsx'

function Contact() {

    const birds = [
        {
            name: "chocolate",
            price: 280,
            image: "https://i.pinimg.com/736x/b4/cd/4a/b4cd4a6f5038bd7294d01103eda2587e.jpg",
            id: 1
        },

        {
            name: "dark chocolate",
            price: 500,
              image:"https://i.pinimg.com/736x/9f/0a/17/9f0a17897f01b2b1a302d9b2c6203724.jpg",
            id: 2
        },

        {
            name: "Milk chocolate",
            price:800,
            image: "https://i.pinimg.com/736x/e3/83/a0/e383a0290e7922d342083b7f698ea7c1.jpg",
            id: 3
        },

        {
            name: "dubai chocolate",
            price: 4000,
            image: "https://i.pinimg.com/1200x/da/14/5b/da145bf7413ef93dc6ffcb561fd23de6.jpg",
            id: 4
        },

        {
            name: "Cake",
            price: 180,
            image: "https://i.pinimg.com/1200x/6d/d3/f4/6dd3f426534070096400f54cd7a8f731.jpg",
            id: 5
        },

        {
            name: "Designs",
            price: 500,
            image: "https://i.pinimg.com/1200x/f8/60/fd/f860fd21c0e685810642fc166c73be10.jpg",
            id: 6
        },

        {
            name: "Sweet chocolate",
            price: 340,
            image: "https://i.pinimg.com/736x/37/34/28/3734280980fef22a0ec36513cff96d79.jpg",
            id: 7
        },

        {
            name: "Ice cream",
            price: 4000,
            image: "https://i.pinimg.com/1200x/8e/50/35/8e50355728399b78c1919debc5a6fd1d.jpg",
            id: 8
        },

        {
            name: "Fruit passtilles",
            price:2000 ,
            image: "https://i.pinimg.com/1200x/4c/7d/a2/4c7da2c7e48df3ef5e1ba455e47b0312.jpg",
            id: 9
        },
        {
            name: "Baklava",
            price:3200 ,
            image: "https://i.pinimg.com/1200x/32/ef/ab/32efab3860d2a43a8eb40a9c0ac9fa90.jpg",
            id: 10
        },

        {
            name: "Wafers",
            price:200 ,
            image: "https://i.pinimg.com/1200x/2f/7e/35/2f7e35225a61a67f6e9be0e43c472846.jpg",
            id: 11
        },

        {
            name: "Marshmallow",
            price: 4500,
            image: "https://i.pinimg.com/1200x/63/8b/0e/638b0ee0807415adfc0721660a818070.jpg",
            id: 12
        },

        {
            name: "candy",
            price: 5000,
            image: "https://i.pinimg.com/736x/3c/ef/82/3cef82f194d314c31ea2ddcf4b50e33b.jpg",
            id: 13
        },

        {
            name: "Muffins",
            price:1200 ,
            image: "https://i.pinimg.com/1200x/34/94/c2/3494c2b1572fe41c357aa5672609574e.jpg",
            id: 14
        },

        {
            name: "Halva",
            price: 450,
            image: "https://i.pinimg.com/1200x/99/ca/93/99ca935417d412bf16fe436fb6bb75cf.jpg",
            id: 15
        },

        {
            name: "Caremel",
            price: 580,
            image: "https://i.pinimg.com/1200x/a0/33/8a/a0338adfce0a5d51f9f91199ca1afc06.jpg",
            id: 16
        },
    ];

    return (
        <>
            <h1 className="title">The World of Chocolate</h1>

            <div className="container">
                {birds.map((item) => (
                    <Card
                        key={item.id}
                        name={item.name}
                        price={item.price}
                        image={item.image}
                    />
                ))}
            </div>
        </>
    )
}

export default Contact
