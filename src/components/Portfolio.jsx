import { useState } from 'react';
import { portfolioItems } from 'data.js';

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { key: 'all', label: 'All Projects' },
    { key: 'plans', label: '2D Plans' },
    { key: 'elevations', label: '3D Elevations' },
    { key: 'site-photos', label: 'Site Progress' }
  ];

  const filteredItems = activeCategory === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="wrapper py-14 py-md-16 bg-light border-top">
      <div className="container">
        <div className="text-center mb-10">
          <span
            className="oswald text-uppercase fw-bold px-3 py-1 rounded-pill"
            style={{ backgroundColor: '#fff8eb', color: '#eba10e', fontSize: '0.8rem', letterSpacing: '1.2px' }}
          >
            Our Work
          </span>
          <h2 className="display-4 oswald mt-3 text-uppercase fw-bold" style={{ color: '#1e293b' }}>
            Portfolio & <span style={{ color: '#eba10e' }}>Gallery</span>
          </h2>
          <p className="roboto text-muted max-w-600 mx-auto fs-16 mt-2">
            Explore our curated catalog of Vastu-compliant blueprints, modern exterior elevations, and ongoing projects.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="portfolio-tabs-container mb-10">
          <div className="portfolio-tabs-scroll d-flex gap-2">
            {categories.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`btn rounded-pill px-4 py-2 oswald text-uppercase transition-all fs-14 portfolio-tab-btn ${activeCategory === key ? 'active' : ''}`}
                style={{
                  fontWeight: '600',
                  letterSpacing: '0.5px',
                  whiteSpace: 'nowrap'
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Items */}
        <div className="row g-4">
          {filteredItems.map(({ id, title, image, desc }) => (
            <div key={id} className="col-md-6 col-lg-4 animate__animated animate__fadeIn">
              <div
                className="card border-0 shadow-sm overflow-hidden h-100"
                style={{
                  borderRadius: '16px',
                  backgroundColor: '#ffffff',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.06)';
                  e.currentTarget.querySelector('.zoom-img').style.transform = 'scale(1.06)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.02)';
                  e.currentTarget.querySelector('.zoom-img').style.transform = 'scale(1)';
                }}
              >
                {/* Image Wrap */}
                <div style={{ height: '240px', overflow: 'hidden', position: 'relative' }}>
                  <div
                    className="zoom-img"
                    style={{
                      backgroundImage: `url(${image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      width: '100%',
                      height: '100%',
                      transition: 'transform 0.4s ease-in-out'
                    }}
                  />
                </div>

                {/* Body details */}
                <div className="card-body p-4 text-start">
                  <h5 className="oswald text-uppercase fw-bold text-dark mb-2" style={{ fontSize: '1.15rem' }}>
                    {title}
                  </h5>
                  <p className="roboto text-muted fs-13 mb-0">{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
