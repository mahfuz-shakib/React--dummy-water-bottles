import "./bottle.css";
const Bottle = ({ bottle, handleAdd }) => {
  const { img, name, price, stock } = bottle;
  return (
    <div className="card">
      <img className="bottle-img" src={img} alt="" />
      <h3 className="name">{name}</h3>
      <div className="utility">
        <p>${price}</p>
        <p>Stock: {stock}</p>
      </div>
      <div className="btn-container">
        <button className="btn">See Details</button>
        <button onClick={()=>handleAdd(bottle)} className="btn">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default Bottle;
