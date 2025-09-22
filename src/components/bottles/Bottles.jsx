import React, { use, useEffect, useState } from "react";
import Bottle from "../bottle/Bottle";
import Cart from "../cart/Cart";
import { getCart, addToCart, deleteFromCart } from "../../data/localstorage.js";
import "./bottles.css";

const Bottles = ({ bottlesPromise }) => {
  const [cartBottle, setCartBottle] = useState([]);
  const bottles = use(bottlesPromise);

  useEffect(() => {
    const storedCarts = getCart();
    const storedCartBottoles = [];
    for (let id of storedCarts) {
      const bottle = bottles.find((bottle) => bottle.id === id);
      storedCartBottoles.push(bottle);
    }
    setCartBottle([...storedCartBottoles]);
  }, [bottles]);

  const handleAdd = (bottle) => {
    addToCart(bottle.id);
    setCartBottle([...cartBottle,bottle]);
  };
  const handleDelete = (index) => {
    deleteFromCart(index);
    cartBottle.splice(index,1);
    setCartBottle([...cartBottle]);
  };
  return (
    <div>
      <h1>Bottle Bazar</h1>
      <div className="main-container">
        <div className="bottles-container">
          {bottles && bottles.map((bottle) => <Bottle key={bottle.id} bottle={bottle} handleAdd={handleAdd}></Bottle>)}
        </div>
        <div className="carts-container">
          <div className="container-title">
            <h3>Your Cart </h3>
            <h3>{cartBottle.length}</h3>
          </div>
          <div className="carts">
            {cartBottle &&
              cartBottle.map((bottle, index) => (
                <Cart key={index} bottle={bottle} index={index} handleDelete={handleDelete}></Cart>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bottles;
