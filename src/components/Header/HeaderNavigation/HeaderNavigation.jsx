import { useState } from "react";
import NavBar from '../NavBar/NavBar';
import NavBarModal from "../NavBarModal/NavBarModal";
import './HeaderNavigation.scss';

export default function HeaderNavigation(){
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleMenuClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="header__navigation">
      <img 
        className="header__menu" 
        src="./images/icon-menu.svg" 
        alt="menu icon"
        onClick={handleMenuClick}
      />
      <img className="header__logo" src="./images/logo.svg" alt="logo"/>

      {isModalOpen && <NavBarModal onClose={handleCloseModal} />}
      <NavBar />
    </div>
  )
}