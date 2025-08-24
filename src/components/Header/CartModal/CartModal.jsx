import './CartModal.scss';

export default function CartModal({ cartCount, setCartCount }) {

  const eliminarProducto = () =>{
    setCartCount(0);
  }

  return (
    <div className="cart-modal">
      <p className="cart-modal__title">Cart</p>
      <div className="cart-modal__checkout-container">
        {cartCount === 0 ? (
          <p className="cart-modal__empty">Your cart is empty</p>
        ) : (
          <>
            <div className="cart-modal__details-container">
              <img
                className="cart-modal__image"
                src="./images/image-product-1-thumbnail.jpg"
                alt="thumbnail image"
              />
              <div>
                <p className="cart-modal__product">Autumn Limited Edition...</p>
                <p className="cart-modal__price">
                  $125 x {cartCount} <span>${125 * cartCount}.00</span>
                </p>
              </div>
              <img
                className="cart-modal__delete"
                src="./images/icon-delete.svg"
                alt="delete icon"
                onClick={eliminarProducto}
              />
            </div>
            <button className="cart-modal__checkout">Checkout</button>
          </>
        )}
      </div>
    </div>
  );
}