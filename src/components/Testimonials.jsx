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
            <div className="position-relative p-2 p-sm-4" style={{ minHeight: '220px' }}>
              {testimonialsList.map(({ id, name, location, text, rating }, index) => {
                const isActive = index === activeIndex;
                if (!isActive) return null;
                return (
                  <div
                    key={id}
                    className="w-100 text-center animate__animated animate__fadeIn"
                    style={{ transition: 'all 0.3s ease-in-out' }}
                  >
                    {/* Star Rating */}
                    <div className="text-warning mb-3" style={{ fontSize: '22px' }}>
                      {Array.from({ length: rating }).map((_, i) => (
                        <span key={i} className="mx-0.5">★</span>
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="roboto text-dark fs-16 fs-md-18 mb-4 italic fw-medium px-2 px-md-8" style={{ lineHeight: '1.7' }}>
                      "{text}"
                    </p>

                    {/* Reviewer Details */}
                    <div className="mt-3">
                      <h5 className="oswald text-uppercase fw-bold m-0 fs-16 fs-md-18" style={{ color: '#1e293b' }}>{name}</h5>
                      <span className="roboto text-muted fs-13 fw-semibold">{location}, Tamil Nadu</span>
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
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                </svg>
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
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
