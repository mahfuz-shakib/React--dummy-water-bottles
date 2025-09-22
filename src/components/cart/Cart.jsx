import "./cart.css";
const Cart = ({ bottle, index, handleDelete }) => {
  const { img, name } = bottle;
  return (
    <>
      <div className="cart">
        <img className="cart-img" src={img} alt="" />
        <p>{name}</p>
        <button onClick={() => handleDelete(index)} className="cart-delete">
          X
        </button>
      </div>
    </>
  );
};

export default Cart;
