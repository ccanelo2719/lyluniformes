
import React, { useState } from 'react';
import images from '../data/images'; 
import '../css/ImageCarousel.css'; 

const ImageCarousel = () => {
  // Estado para el índice de la imagen actual. Empezamos en la primera (índice 0).
  const [currentIndex, setCurrentIndex] = useState(0);

  // Cantidad total de imágenes
  const totalImages = images.length;

  // Función para ir a la imagen anterior
  const goToPrevious = () => {
    // Si estamos en la primera imagen (0), vamos a la última (totalImages - 1).
    // De lo contrario, restamos 1 al índice.
    const newIndex = currentIndex === 0 ? totalImages - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  // Función para ir a la imagen siguiente
  const goToNext = () => {
   
    const newIndex = currentIndex === totalImages - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  // Obtener la imagen actual
  const currentImage = images[currentIndex];

  return (
    <div className="carousel-container">
      <div className="carousel-image-wrapper">
        <img
          src={currentImage.url}
          alt={currentImage.alt}
          className="carousel-image"
        />
        {/* Opcional: Mostrar el índice actual */}
        <div className="carousel-caption">
          {currentIndex + 1} / {totalImages}
        </div>
      </div>
      <div className="carousel-controls">
        <button onClick={goToPrevious} className="carousel-button prev">
          &lt; Anterior
        </button>
        <button onClick={goToNext} className="carousel-button next">
          Siguiente &gt;
        </button>
      </div>
    </div>
  );
};

export default ImageCarousel;