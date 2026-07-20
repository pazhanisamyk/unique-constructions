import { highlights } from '../data';

/**
 * WhyChoose component - displays a section highlighting reasons to choose the company,
 * including an image and a list of key points with their specific icons.
 *
 * @returns JSX.Element
 */
const WhyChoose = () => {
  return (
    <div className="row gx-lg-8 align-items-center">
      {/* Image Section - shown on larger screens second */}
      <div className="order-lg-2 col-lg-6">
        <div 
          className="card border-0 shadow-xl overflow-hidden" 
          style={{ borderRadius: '20px' }}
          onMouseEnter={(e) => {
            e.currentTarget.querySelector('.zoom-img').style.transform = 'scale(1.06)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.querySelector('.zoom-img').style.transform = 'scale(1)';
          }}
        >
          <div className="position-relative" style={{ height: '480px', width: '100%', overflow: 'hidden' }}>
            {/* Using a background-image styled div to cleanly fill the space with fallback */}
            <div 
              className="zoom-img"
              style={{
                backgroundImage: 'url(/img/welcome-to-constructions.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                width: '100%',
                height: '100%',
                transition: 'transform 0.5s ease'
              }}
            />
            {/* Absolute overlay badge matching Flyer 2 */}
            <div 
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                backdropFilter: 'blur(8px)',
                color: '#fff',
                padding: '18px 20px',
                borderRadius: '16px',
                border: '2px solid #eba10e',
                maxWidth: '230px',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                zIndex: 2
              }}
            >
              <span className="oswald text-uppercase fw-bold" style={{ fontSize: '0.75rem', color: '#eba10e', letterSpacing: '1.5px' }}>
                Standard Premium
              </span>
              <h4 className="oswald text-white fw-extrabold my-1" style={{ fontSize: '1.8rem' }}>
                ₹2,200
              </h4>
              <p className="roboto text-white-50 m-0" style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                / Sq.Ft Starts
              </p>
              <div className="mt-2 pt-2 border-top border-secondary">
                <span className="roboto fw-medium text-warning" style={{ fontSize: '0.8rem' }}>
                  சதுர அடிக்கு ₹2200 முதல்
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Text Content Section - shown first on larger screens */}
      <div className="order-lg-1 col-lg-6">
        {/* Section label */}
        <span 
          className="oswald text-uppercase fw-bold px-3 py-1 rounded-pill" 
          style={{ backgroundColor: '#fff8eb', color: '#eba10e', fontSize: '0.8rem', letterSpacing: '1px' }}
        >
          Why Choose Us ?
        </span>

        {/* Main headline */}
        <h2 className="mb-5 mt-3 oswald text-uppercase fw-bold" style={{ color: '#1e293b', fontSize: '2.2rem', lineHeight: 1.2 }}>
          We Build Your Dream <br/>
          <span style={{ color: '#eba10e' }}>Home With Us</span>
        </h2>
        
        <p className="roboto text-muted mb-6 fs-16" style={{ lineHeight: '1.7' }}>
          Unique Constructions stands for Quality, Trust, and Elegance (தரம், நம்பிக்கை, நேர்த்தி). We deliver top-notch architectural plans, structural engineering, and complete construction services tailored to your budget.
        </p>

        {/* List of reasons with icons */}
        <div>
          <ul className="list-unstyled mb-0">
            {highlights.map(({ id, title, icon, description }) => (
              <li 
                key={id} 
                className="mb-4 d-flex align-items-start"
                style={{ transition: 'transform 0.3s ease' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(6px)';
                  e.currentTarget.querySelector('.icon-wrap').style.boxShadow = '0 6px 14px rgba(235, 161, 14, 0.25)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.querySelector('.icon-wrap').style.boxShadow = 'none';
                }}
              >
                <div 
                  className="icon-wrap rounded-circle d-flex align-items-center justify-content-center me-3" 
                  style={{ 
                    width: '46px', 
                    height: '46px', 
                    backgroundColor: '#fff8eb', 
                    color: '#eba10e',
                    fontSize: '1.3rem',
                    flexShrink: 0,
                    transition: 'all 0.3s ease'
                  }}
                >
                  <i className={`uil ${icon}`} />
                </div>
                <div>
                  <h3 className="fw-bold fs-18 oswald mb-1" style={{ color: '#1e293b' }}>{title}</h3>
                  <p className="roboto text-muted fs-14 mb-0">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
