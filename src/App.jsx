import { useState } from "react";
import Gallery from "./components/Gallery/Gallery"
import CartAvatar from "./components/Header/CartAvatar/CartAvatar"
import HeaderNavigation from "./components/Header/HeaderNavigation/HeaderNavigation"
import ProductDetails from "./components/ProductDetails/ProductDetails"
import Footer from "./components/Footer/Footer";

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <>
      <div className="main-container">
        <header className="header">
          <HeaderNavigation/>
          <CartAvatar cartCount={cartCount} setCartCount={setCartCount} />
        </header>
          
        <section className="content">
          <Gallery />
          <ProductDetails setCartCount={setCartCount} />
        </section>
      </div>
      <Footer />
    </>
  )
}

export default App
