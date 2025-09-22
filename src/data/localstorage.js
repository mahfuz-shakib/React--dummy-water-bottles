const getCartFromLocalStorage = () => {
  const carts = localStorage.getItem("carts");
  if (carts) {
    return JSON.parse(carts);
  }
  return [];
};
const addItemToCart = (id) => {
  const carts = getCartFromLocalStorage();
  carts.push(id);
  saveCartToLocalStorage(carts);
};
const saveCartToLocalStorage = (carts) => {
  const cartsJSON = JSON.stringify(carts);
  localStorage.setItem("carts", cartsJSON);
};
const deleteItemLocalStorageCart = (index) => {
  const carts = getCartFromLocalStorage();
  carts.splice(index, 1);
  saveCartToLocalStorage(carts);
};
export { 
  getCartFromLocalStorage as getCart, 
  addItemToCart as addToCart, 
  deleteItemLocalStorageCart as deleteFromCart 
};
