import './ThumbnailsModal.scss';

export default function ThumbnailsModal( { setImgIndexModal } ) {

  const thumbnailsModal = [1, 2, 3, 4];
  
  return (
    <div className="modal-gallery__thumbnails">
      {thumbnailsModal.map((num) => (
        <img
          key={num}
          className="modal-gallery__thumbnail"
          src={`./images/image-product-${num}-thumbnail.jpg`}
          alt={`thumbnail ${num}`}
          onClick={() => setImgIndexModal(num)}
        />
      ))}
    </div>
  );
}