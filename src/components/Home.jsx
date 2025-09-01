import React, { useState, useEffect } from 'react';

function Home() {
  const images = [
    '/images/pic2.jpg',
    '/images/pic3.jpg',
    '/images/pic4.jpg',
    '/images/pic5.jpg',
    '/images/pic6.jpg',
    '/images/pic7.jpg',
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000); // Change image every 2 seconds

    return () => clearInterval(intervalId); // Clean up the interval on component unmount
  }, [images.length]);

  return (
    <section id="home" className="relative bg-gradient-to-r from-primary to-secondary text-white overflow-hidden min-h-screen flex items-center">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center section-padding py-24 gap-12">

        {/* Left Side: Image Carousel */}
        <div className="relative z-10 image-carousel">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Hero ${index + 1}`}
              className={`absolute top-0 left-0 w-full h-full object-cover ${index === currentImageIndex ? 'active' : ''}`}
            />
          ))}
          {/* Optional: Add brush SVG here if needed */}
        </div>

        {/* Right Side: Text */}
        <div className="z-10 text-center md:text-left mt-8 md:mt-0 md:ml-12">
          <h1 className="text-3xl md:text-5xl leading-tight text-white">
            Building Hope, Transforming Lives
          </h1>
          <p className="mt-4 text-base md:text-xl text-white">
            Empowering refugees through sustainable solutions<br/> and community support
          </p>
          {/* Optional: Add a smaller text line here if needed */}

          {/* Buttons */}
          <div className="mt-6 flex flex-col md:flex-row gap-4 justify-center md:justify-start">
            <a href="#contact" className="btn-primary font-small-caps">
              Get Involved
            </a>
            <a
              href="#who-we-are"
              className="bg-white text-primary hover:bg-gray-200 px-6 py-3 rounded-md font-semibold font-small-caps"
            >
              Learn More
            </a>

          </div>
        </div>
      </div>

      {/* Animated Parallax Images - Removed */}

      {/* Scroll down arrow - keep if desired, adjust positioning */}
      {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <a
          href="#who-we-are"
          className="animate-bounce flex items-center justify-center w-12 h-12 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 transition-all duration-300"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div> */}
    </section>
  );
}

export default Home;