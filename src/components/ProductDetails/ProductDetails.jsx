import { useState } from "react";
import './ProductDetails.scss'

export default function ProductDetails({ setCartCount }) {

  const [inputNumber, setInputNumber] = useState(0);

  const handleMinus = () => {
    setInputNumber((prev) => (prev > 0 ? prev - 1 : 0)); 
  };

  const handlePlus = () => {
    setInputNumber((prev) => prev + 1);
  };

  const handleAddToCart = () => {
    setCartCount(prev => prev + inputNumber); 
    setInputNumber(0); 
  }

  return(
    <article className="details">
      <h2 className="details__company">Sneaker Company</h2>
      <h2 className="details__title">Fall Limited Edition Sneakers</h2>
      <p className="details__description">These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they’ll withstand everything the weather can offer.</p>

      <div className="details__prices">
        <div className="details__prices-now">$125.00 <span className="details__prices-discount">50%</span></div>
        <div className="details__prices-before">$250.00</div>
      </div>

      <div className="details__product-quantity">
        <div className="input">
          <img 
            className="input__minus" 
            src="./images/icon-minus.svg" 
            alt="minus" 
            onClick={handleMinus}
          />
          <input 
            className="input__number" 
            type="text" 
            value={inputNumber}
            readOnly
          />
          <img 
            className="input__plus" 
            src="./images/icon-plus.svg" 
            alt="plus"
            onClick={handlePlus}
          />
        </div>
        <button className="details__button" onClick={handleAddToCart}>
          <img 
            src="./images/icon-cart-white.svg" 
            alt="cart icon" 
          />
            Add to cart
        </button>
      </div>
    </article>
  )
}