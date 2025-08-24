import { useState, useEffect } from "react";
import './Gallery.scss';
import Thumbnails from "./Thumbnails/Thumbnails";
import ModalGallery from "./ModalGallery/ModalGallery"

export default function Gallery (){
  const [imgIndex, setImgIndex] = useState(1); 
  const [isModalOpen, setIsModalOpen] = useState(false); 
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1115);
  const totalImages = 4; 

  //Abre el modal solo en version desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1115px)");

    // set inicial
    setIsDesktop(mediaQuery.matches);

    // escucha cambios
    const handler = (e) => setIsDesktop(e.matches);
    mediaQuery.addEventListener("change", handler);

    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  function changePreviousImage() {
    setImgIndex((prevImgIndex) => {
      if (prevImgIndex === 1) {
        return totalImages; 
      }
      return prevImgIndex - 1;
    });
  }
  
  function changeNextImage() {
    setImgIndex((prevImgIndex) => {
      if (prevImgIndex === totalImages) {
        return 1; 
      }
      return prevImgIndex + 1; 
    });
  }

  return(
    <article className="gallery">
      <div 
        className="gallery__image-container"
        style={{
          backgroundImage: `url('./images/image-product-${imgIndex}.jpg')`,
        }}
        onClick={() => {
          if (isDesktop) {
            setIsModalOpen(true);
          }
        }} // 👈 abre el modal al clickear solo si esta en version desktop
      >

        <img 
          className="gallery__previous" 
          src="./images/icon-previous.svg" 
          alt="previous"
          onClick={changePreviousImage}
        />
        <img 
          className="gallery__next" 
          src="./images/icon-next.svg" 
          alt="next"
          onClick={changeNextImage}
        />
      </div>
      <Thumbnails setImgIndex={setImgIndex} />

       {/* 👇 Modal */}
      {isModalOpen && (
        <ModalGallery 
          closeModal={() => setIsModalOpen(false)}  
        />
      )}
    </article>
  )
}