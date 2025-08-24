import { useState } from "react";
import './CartAvatar.scss';
import CartModal from "../CartModal/CartModal";

export default function CartAvatar({cartCount, setCartCount}) {

  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  return(
    <div className="header__cart-avatar">
      <div 
        className="header__cart"
        onClick={toggleCart}
      >
        {cartCount > 0 && (
          <div className="header__cart--notification">{cartCount}</div>
        )}
        <img src="./images/icon-cart.svg" alt="cart icon"/>
      </div>

      <img className="header__avatar" src="./images/image-avatar.png" alt="avatar image"/>

      {isCartOpen && <CartModal cartCount={cartCount} setCartCount={setCartCount} />}
    </div>
  )
}