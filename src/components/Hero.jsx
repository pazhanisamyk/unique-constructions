import NextLink from './NextLink';

/**
 * Hero component - displays a fullscreen hero section with background image,
 * headline, subheadline, and a call-to-action button.
 */
const Hero = () => {
  return (
    <section>
      {/* Hero container with background image and styling */}
      <div
        className="swiper-container hero"
        style={{
          backgroundImage: `url(/img/hero-bg.png)`,
          backgroundPosition: 'center center',
          backgroundSize: 'cover',
          height: '85vh',
          minHeight: '600px',
        }}
      >
        {/* Overlay for darkening the background image */}
        <div className="overlay"></div>

        {/* Centered container for text content, vertically and horizontally aligned */}
        <div className="container h-100 d-flex justify-content-center align-items-center position-relative z-2">
          <div className="row d-flex justify-content-center align-items-center w-100">
            <div className="col-lg-8 text-center text-white">
              {/* Consultation Badge */}
              <div className="mb-4 animate__animated animate__fadeInDown">
                <span 
                  className="oswald text-uppercase fw-bold px-3 py-2 rounded" 
                  style={{ 
                    backgroundColor: '#eba10e', 
                    color: '#000', 
                    fontSize: '0.9rem',
                    letterSpacing: '1.5px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    boxShadow: '0 4px 15px rgba(235, 161, 14, 0.4)'
                  }}
                >
                  <span style={{ color: '#000' }}>★★★★★</span> Free Consultation Available
                </span>
              </div>

              {/* Main headline with animation */}
              <h1 className="fs-56 ls-xl text-white mb-3 animate__animated animate__zoomIn animate__delay-1s oswald text-uppercase" style={{ lineHeight: 1.2 }}>
                We Design Your <br/>
                <span style={{ color: '#eba10e' }}>Unique Construction</span>
              </h1>

              {/* Subheadline with animation */}
              <p className="fs-26 text-white mb-5 animate__animated animate__zoomIn animate__delay-2s roboto italic fw-light">
                We Plan Your Future
              </p>

              {/* Call-to-action button with slide-in animation */}
              <div className="d-flex justify-content-center gap-2 animate__animated animate__slideInUp animate__delay-3s position-relative z-2">
                <a
                  href="#services"
                  className="btn text-white rounded-pill hero-btn"
                  style={{ backgroundColor: '#eba10e', border: '2px solid #eba10e', transition: 'all 0.3s ease' }}
                >
                  Our Services
                </a>
                <a
                  href="https://wa.me/919361740635?text=Hi%20Unique%20Constructions,%20I%20would%20like%20to%20get%20an%20instant%20plan%20quote."
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-light rounded-pill hero-btn d-flex align-items-center gap-2"
                  style={{ transition: 'all 0.3s ease' }}
                >
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.451 4.821 1.452 5.544 0 10.051-4.512 10.055-10.061.002-2.689-1.042-5.215-2.94-7.119C16.686 1.521 14.16 1.477 11.47 1.477 5.927 1.477 1.42 5.99 1.417 11.538c-.001 1.662.439 3.284 1.272 4.72l-.997 3.639 3.731-.979c1.474.804 3.018 1.236 4.632 1.236zm10.743-7.531c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.011c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  </svg>
                  Get Free Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
