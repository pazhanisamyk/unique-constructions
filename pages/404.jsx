import Link from 'next/link';

export default function Custom404() {
  return (
    <section
      style={{
        backgroundImage: `url(/img/404-bg.png)`,
        backgroundPosition: 'center center',
        backgroundSize: 'cover',
        height: '90vh',
        minHeight: '700px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Inject custom CSS directly to force formatting and override any global styling rules */}
      <style>{`
        .huge-404-text {
          font-size: clamp(4rem, 15vw, 6rem) !important;
          line-height: 0.95 !important;
          opacity: 0.85 !important;
          text-shadow: 0 10px 30px rgba(0, 0, 0, 0.6) !important;
          letter-spacing: 2px !important;
        }
        .subtitle-404-text {
          font-size: clamp(0.7rem, 1.4vw, 1rem) !important;
          letter-spacing: 2px !important;
          color: #ffffff !important;
          font-weight: bold !important;
        }
        .desc-404-text {
          max-width: 600px !important;
          font-size: clamp(0.7rem, 1.4vw, 0.8rem) !important;
          line-height: 1.6 !important;
          color: rgba(255, 255, 255, 0.7) !important;
        }
        .cta-404-btn {
          background-color: #eba10e !important;
          color: #000000 !important;
          font-size: 0.80rem !important;
          letter-spacing: 1.5px !important;
          border: none !important;
          border-radius: 10px !important;
          box-shadow: 0 4px 15px rgba(235, 161, 14, 0.4) !important;
          text-decoration: none !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 8px !important;
          padding: 15px 40px !important;
          font-family: 'Oswald', sans-serif !important;
          font-weight: bold !important;
          transition: all 0.3s ease !important;
        }
        .cta-404-btn:hover {
          background-color: #d8930c !important;
          color: #000000 !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 6px 20px rgba(235, 161, 14, 0.5) !important;
        }
      `}</style>

      {/* Dark overlay to ensure readability */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.65)',
          zIndex: 1
        }}
      />

      <div className="container position-relative z-2 text-center text-white">
        <div className="row justify-content-center">
          <div className="col-lg-8">

            {/* Huge 404 Title */}
            <h1 className="oswald text-uppercase text-white fw-bold mb-0 huge-404-text">
              404
            </h1>

            {/* Subtitle */}
            <h2 className="oswald text-uppercase fw-bold text-white mb-4 subtitle-404-text">
              SORRY, PAGE NOT FOUND !
            </h2>

            {/* Description */}
            <p className="roboto fw-light mx-auto mb-5 desc-404-text">
              The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Let's get you back on track to build your dream home.
            </p>

            {/* Yellow Back to Home CTA Button */}
            <Link href="/" passHref legacyBehavior>
              <a className="cta-404-btn rounded-0 text-uppercase">
                BACK TO HOME →
              </a>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
