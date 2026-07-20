import { useState, useEffect } from 'react';
import { testimonialsList } from 'data.js';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonialsList.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonialsList.length) % testimonialsList.length);
  };

  // Auto-play every 6 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="wrapper py-14 py-md-16 bg-white border-top">
      <div className="container">
        <div className="text-center mb-10">
          <span
            className="oswald text-uppercase fw-bold px-3 py-1 rounded-pill"
            style={{ backgroundColor: '#fff8eb', color: '#eba10e', fontSize: '0.8rem', letterSpacing: '1.2px' }}
          >
            Reviews
          </span>
          <h2 className="display-4 oswald mt-3 text-uppercase fw-bold" style={{ color: '#1e293b' }}>
            What Our <span style={{ color: '#eba10e' }}>Clients Say</span>
          </h2>
          <p className="roboto text-muted max-w-600 mx-auto fs-16 mt-2">
            Read authentic reviews from homeowners who planned their dream spaces with us.
          </p>
        </div>

        {/* Testimonials Slider Area */}
        <div className="row justify-content-center">
          <div className="col-lg-8 position-relative">
            {/* Carousel Outer Wrapper */}
            <div className="overflow-hidden position-relative p-4" style={{ minHeight: '260px' }}>
              {testimonialsList.map(({ id, name, location, text, rating }, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={id}
                    className="w-100 transition-all text-center position-absolute top-0 start-0 p-4"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? 'translateX(0)' : 'translateX(100px)',
                      pointerEvents: isActive ? 'auto' : 'none',
                      transition: 'all 0.5s ease-in-out',
                      visibility: isActive ? 'visible' : 'hidden'
                    }}
                  >
                    {/* Star Rating */}
                    <div className="text-warning mb-3" style={{ fontSize: '22px' }}>
                      {Array.from({ length: rating }).map((_, i) => (
                        <span key={i} className="mx-0.5">★</span>
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="roboto text-dark fs-18 mb-4 italic fw-medium px-md-8" style={{ lineHeight: '1.7' }}>
                      "{text}"
                    </p>

                    {/* Reviewer Details */}
                    <div>
                      <h5 className="oswald text-uppercase fw-bold m-0" style={{ color: '#1e293b' }}>{name}</h5>
                      <span className="roboto text-muted fs-12 fw-semibold">{location}, Tamil Nadu</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Slider Controls */}
            <div className="d-flex justify-content-center align-items-center gap-3 mt-8">
              <button
                onClick={prevSlide}
                className="btn btn-outline-dark rounded-circle d-flex align-items-center justify-content-center p-0"
                style={{ width: '42px', height: '42px', transition: 'all 0.3s ease' }}
                aria-label="Previous Review"
              >
                <i className="uil uil-angle-left fs-24" />
              </button>

              {/* Dots Indicators */}
              <div className="d-flex gap-2">
                {testimonialsList.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className="rounded-circle border-0 p-0"
                    style={{
                      width: activeIndex === index ? '24px' : '8px',
                      height: '8px',
                      borderRadius: '4px',
                      backgroundColor: activeIndex === index ? '#eba10e' : '#cbd5e1',
                      transition: 'all 0.3s ease'
                    }}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="btn btn-outline-dark rounded-circle d-flex align-items-center justify-content-center p-0"
                style={{ width: '42px', height: '42px', transition: 'all 0.3s ease' }}
                aria-label="Next Review"
              >
                <i className="uil uil-angle-right fs-24" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
