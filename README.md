# Solución al Desafío "E-commerce product page"

Esta es una solución para el desafío [E-commerce product page](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6). Los desafíos de Frontend Mentor te ayudan a mejorar tus habilidades de desarrollo web mediante proyectos realistas.

## Tabla de Contenidos
- [Descripción General](#descripción-general)
  - [Enlaces](#enlaces)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Características](#características)
- [Aprendizajes](#aprendizajes)
- [Autor](#autor)
- [¿Cómo Ejecutar Localmente?](#como-ejecutar-localmente)

---

## Descripción General
Proyecto desarrollado con React y Sass, siguiendo la metodología BEM y el enfoque Mobile First.

### Enlaces
- **URL del Sitio en Vivo**: [Ver sitio aquí](https://19-ecommerce-product-page.netlify.app/)

---

## Tecnologías Utilizadas
- React (con Vite)
- SCSS (con variables globales y modularización)
- Arquitectura de componentes reutilizables
- Flujo de trabajo basado en **Mobile First**
- Hooks de React: `useState` y `useEffect`
- Deploy con Netlify

---

## Características
- Diseño completamente responsive para dispositivos móviles y escritorio.
- Componentes React modulares (Header, CartAvatar, CartModal, HeaderNavigation, NavBar, NavBarModal, ProductDetails, Thumbnails, ThumbnailsModal, Gallery, ModalGallery, Footer).
- Estilos organizados con preprocesador **Sass/SCSS**, facilitando la reutilización y mantenimiento del código.
- Galería de imágenes con botones para navegar entre ellas.
- Carrito de compras con contador dinámico de productos.
- Notificación de cantidad que aparece al agregar productos.

---

## Aprendizajes
En este proyecto, reforcé los siguientes conceptos:
- **Componentización en React**: Separar la interfaz en componentes reutilizables Header, CartAvatar, CartModal, HeaderNavigation, NavBar, NavBarModal, ProductDetails, Thumbnails, ThumbnailsModal, Gallery, ModalGallery y Footer.

- **Gestión de estado con useState**: Uso de useState para manejar el estado del carrito.

- **Props para comunicación entre componentes**

- **Sass/SCSS para estilos**: Aplicar estilos modulares y reutilizables con variables globales y estructura mantenible.

- **Convención BEM en clases CSS**: Nombrar las clases de forma clara, siguiendo una convención que facilita la lectura y el mantenimiento del código.

- **Buenas prácticas con Git**: Usar ramas (dev, main) para organizar el desarrollo y realizar commits descriptivos y organizados.

### Ejemplo de Código
Aquí tienes un ejemplo de cómo modularicé un componente en React:

```jsx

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
  
```

# Autor
- **Perfil en Frontend Mentor**: [Lenta, Maximiliano Carlos](https://www.frontendmentor.io/profile/Lenta-Maximiliano)
- **Perfil en GitHub**: [Lenta-Maximiliano](https://github.com/Lenta-Maximiliano)
- **LinkedIn**: [Lenta, Maximiliano Carlos](https://linkedin.com/in/Lenta-Maximiliano)

## Como Ejecutar Localmente

1. **Clona este repositorio:**
   ```bash
   git clone https://github.com/Lenta-Maximiliano/19-Ecommerce.Product-Page-Challenge.git

2. **Navega a la carpeta del proyecto:**
    ```bash
    cd 19-Ecommerce.Product-Page-Challenge

3. **Instala las dependencias:**
    ```bash
    npm install

4. **Inicia el servidor de desarrollo:**
    ```bash
    npm run dev