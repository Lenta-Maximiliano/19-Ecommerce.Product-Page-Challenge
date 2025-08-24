import './ModalGallery.scss';
import { useState } from "react";
import ThumbnailsModal from './ThumbnailsModal/ThumbnailsModal';

export default function ModalGallery( { closeModal } ){

  const [imgIndexModal, setImgIndexModal] = useState(1); // empieza en la primera imagen
  const totalImagesModal = 4; // cantidad de imágenes que tenés

  function changePreviousImageModal() {
    setImgIndexModal((prevImgIndexModal) => {
      if (prevImgIndexModal === 1) {
        return totalImagesModal; // vuelve a la ultima
      }
      return prevImgIndexModal - 1; // pasa a la siguiente
    });
  }
  
  function changeNextImageModal() {
    setImgIndexModal((prevImgIndexModal) => {
      if (prevImgIndexModal === totalImagesModal) {
        return 1; // vuelve a la primera
      }
      return prevImgIndexModal + 1; // pasa a la siguiente
    });
  }

  return(
    <div className="modal-gallery__background">
      <article className="modal-gallery">
        <div className="modal-gallery__close-container">
          <img 
            className="modal-gallery__close" 
            src="./images/icon-close.svg" 
            alt="close icon"
            onClick={closeModal} 
          />
        </div>

        <div 
          className="modal-gallery__image-container"
          style={{
            backgroundImage: `url('./images/image-product-${imgIndexModal}.jpg')`,
          }}
        >
          <img 
            className="modal-gallery__previous" 
            src="./images/icon-previous.svg" 
            alt="previous"
            onClick={changePreviousImageModal} 
          />
          <img 
            className="modal-gallery__next" 
            src="./images/icon-next.svg" 
            alt="next"
            onClick={changeNextImageModal} 
          />
        </div>

        <ThumbnailsModal setImgIndexModal={setImgIndexModal} />
      </article>
    </div>
  )
}