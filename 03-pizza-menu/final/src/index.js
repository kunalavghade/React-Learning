import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'

const pizzaData = [
    {
      name: "Focaccia",
      ingredients: "Bread with italian olive oil and rosemary",
      price: 6,
      photoName: "pizzas/focaccia.jpg",
      soldOut: false,
    },
    {
      name: "Pizza Margherita",
      ingredients: "Tomato and mozarella",
      price: 10,
      photoName: "pizzas/margherita.jpg",
      soldOut: false,
    },
    {
      name: "Pizza Spinaci",
      ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
      price: 12,
      photoName: "pizzas/spinaci.jpg",
      soldOut: false,
    },
    {
      name: "Pizza Funghi",
      ingredients: "Tomato, mozarella, mushrooms, and onion",
      price: 12,
      photoName: "pizzas/funghi.jpg",
      soldOut: false,
    },
    {
      name: "Pizza Salamino",
      ingredients: "Tomato, mozarella, and pepperoni",
      price: 15,
      photoName: "pizzas/salamino.jpg",
      soldOut: true,
    },
    {
      name: "Pizza Prosciutto",
      ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
      price: 18,
      photoName: "pizzas/prosciutto.jpg",
      soldOut: false,
    },
  ];
  
function App() {
    return <div className="container">
        <Header/>
        <Menu />
        <Footer />
    </div>
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
)


function Header (){
    return <header className='header'>
        <h1> Fast React Pizza Co.</h1>
    </header> 
}

function Menu () {
    //  const pizzas = [];
    const pizzas = pizzaData;

    return <main className="menu">
        <h2>Our Menu</h2>

    

        {pizzas.length > 0 ? (

            <React.Fragment key="anykey"> \
            {/* use <></> if no key required it avoids root and direct works as children  */}
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                
                <ul className='pizzas'>
                {pizzas.map(p=>(
                    <Pizza pizzaObj={p} key={p.name}/>
                ))}
                </ul>
            </React.Fragment >
        ): <p>We're still working on our menu come back later</p>}

        {/* <Pizza name="Pizza Spinaci" ingradients="Tomato, Mozerella, spinach, ricotta chese"
        photoName="pizzas/spinaci.jpg"
        price = {10} />

        <Pizza name="Pizza Spinaci" ingradients="Tomato, Mozerella, spinach, ricotta chese"
        photoName="pizzas/funghi.jpg"
        price = {12} /> */}

    </main>
}

// Props
function Pizza({pizzaObj}) {
    return (
        <li className={pizzaObj.soldOut ? "pizza sold-out" : "pizza"}>
            <img src={ pizzaObj.photoName } alt='pizza spinaci'></img>
            <div>
                <h3> { pizzaObj.name }</h3>
                <p>{ pizzaObj.ingredients }</p>
                <span>{pizzaObj.soldOut ?  pizzaObj.price + 0 : "SOLD OUT"}</span>
            </div>
        </li>
    )
} 

function Footer() {

    const hour = new Date().getHours();
    const openHour = 12;
    const closeHour = 22;
    const isOpen = hour >= openHour && hour <= closeHour
    // if(isOpen) 
    //     alert("We're currently Open !!")
    // else 
    //     alert("Sorry !! We're closed");

    return <footer className="footer">
        {isOpen ? (
            <div className='order'>
                <p>We're Open unitl {closeHour}:00. Come visit us or order online 
                </p>
                <button className='btn'>Order</button>
            </div>        
        ): <p> We're Open from {openHour}:00 to {closeHour}:00</p>}
    </footer>;
}

