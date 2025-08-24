import './Thumbnails.scss';

export default function Thumbnails( { setImgIndex } ) {

  const thumbnails = [1, 2, 3, 4];
  
  return (
    <div className="gallery__thumbnails">
      {thumbnails.map((num) => (
        <img
          key={num}
          className="gallery__thumbnail"
          src={`./images/image-product-${num}-thumbnail.jpg`}
          alt={`thumbnail ${num}`}
          onClick={() => setImgIndex(num)}
        />
      ))}
    </div>
  );
}