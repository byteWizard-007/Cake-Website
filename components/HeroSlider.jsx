import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const slides = [
  {
    id: 1,
    title: "Best Custom Cakes Bakery",
    subtitle: "Handcrafted with Love",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: 2,
    title: "Premium Wedding Cakes",
    subtitle: "Make Your Special Day Sweeter",
    image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: 3,
    title: "Delicious Birthday Treats",
    subtitle: "Joy in Every Slice",
    image: "https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&q=80&w=1200"
  }
];

const HeroSlider = () => {
  const sliderRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image fade animation
      gsap.from(".slide-img", {
        opacity: 0,
        scale: 1.1,
        duration: 2,
        ease: "power3.out",
        stagger: {
          each: 4,
          repeat: -1,
          repeatDelay: 0
        }
      });

      // Text animation
      gsap.from(".hero-text", {
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        stagger: {
          each: 4,
          repeat: -1,
          repeatDelay: 0.5
        }
      });
    }, sliderRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sliderRef} className="relative h-screen w-full overflow-hidden bg-primary-light flex items-center justify-center">
      {slides.map((slide, index) => (
        <div key={slide.id} className="absolute inset-0 w-full h-full">
          {/* We'll use CSS animations for the simple fade carousel to complement GSAP text, or GSAP for all. Leveraging GSAP timeline would be best, but a continuous CSS fade with GSAP text works too. Let's make the images absolute and animate opacity */}
          <div 
            className="slide-img absolute inset-0 bg-cover bg-center"
            style={{ 
              backgroundImage: `url(${slide.image})`,
              zIndex: slides.length - index 
            }}
          >
            <div className="absolute inset-0 bg-black/40" /> {/* Dim overlay */}
          </div>
        </div>
      ))}

      <div ref={textRef} className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="hero-text text-5xl md:text-7xl font-display font-bold text-white mb-6 drop-shadow-lg">
          Best Custom Cakes Bakery
        </h1>
        <p className="hero-text text-xl md:text-3xl text-secondary-light font-medium drop-shadow-md mb-8">
          Premium Pastel & Cinematic Designs
        </p>
        <button className="hero-text px-8 py-4 bg-primary text-white rounded-full font-semibold text-lg hover:bg-primary-dark hover:scale-105 transition-all shadow-xl glass">
          Order Now
        </button>
      </div>
    </div>
  );
};

export default HeroSlider;
