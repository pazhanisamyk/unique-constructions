import { Fragment, useRef } from 'react';
import { useRouter } from 'next/router';
import useSticky from 'hooks/useSticky';
import Image from 'next/image.js';
import NextLink from 'components/NextLink';
import SocialLinks from 'components/SocialLinks';
import ThemeToggle from 'components/ThemeToggle';

/**
 * Navbar component with sticky behavior, offcanvas menu, and responsive layout.
 *
 * @param {Object} props
 * @param {string} [props.navClassName] - Default navbar class names.
 * @param {string} [props.navOtherClass] - Class names for the offcanvas hamburger container.
 * @param {boolean} [props.fancy] - If true, wraps navbar content in a fancier container.
 * @param {boolean} [props.stickyBox] - If true, adds padding top equal to navbar height when sticky.
 */
const Navbar = ({
  navClassName = 'navbar navbar-expand-lg center-nav transparent navbar-light',
  navOtherClass = 'navbar-other d-flex d-lg-none',
  fancy = false,
  stickyBox = true
}) => {
  // Track if navbar should be sticky based on scroll position
  const sticky = useSticky(350);

  // Ref to navbar DOM element, used to get height for sticky padding
  const navbarRef = useRef(null);

  // Next.js router (not used here but available if needed)
  const router = useRouter();

  // Class name for fixed sticky navbar version
  const fixedClassName =
    'navbar navbar-expand-lg center-nav transparent navbar-light navbar-clone fixed';

  const handleNavLinkClick = (e, targetId) => {
    if (typeof window === 'undefined') return;
    e.preventDefault();

    const closeButton = document.querySelector('#offcanvas-nav .btn-close');
    const isMobile = closeButton && window.getComputedStyle(closeButton).display !== 'none';

    const performScroll = () => {
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
        document.body.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    if (isMobile) {
      closeButton.click();
      setTimeout(performScroll, 350); // Wait for offcanvas sidebar close transition to finish
    } else {
      performScroll();
    }
  };

  // Logo Component for Brand
  const Logo = () => (
    <div className="d-flex align-items-center" style={{ gap: '8px', textDecoration: 'none' }}>
      <div style={{ position: 'relative', width: '26px', height: '26px', minWidth: '26px' }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="#eba10e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      </div>
      <div className="d-flex flex-column text-start">
        <span className="fw-bolder oswald text-uppercase brand-title text-dark-override" style={{ lineHeight: 1.1 }}>
          Unique <span style={{ color: '#eba10e' }}>Constructions</span>
        </span>
        <span className="roboto text-muted text-uppercase fw-semibold d-none d-sm-block" style={{ fontSize: '0.55rem', letterSpacing: '0.2px' }}>
          Modern House Planning & Elevation Design
        </span>
      </div>
    </div>
  );

  // Navbar main content: logo, offcanvas menu, hamburger button
  const headerContent = (
    <Fragment>
      {/* Navbar brand/logo */}
      <div className="navbar-brand w-auto">
        <NextLink
          href="/"
          title={<Logo />}
        />
      </div>

      {/* Offcanvas navigation menu */}
      <div
        id="offcanvas-nav"
        data-bs-scroll="true"
        className="navbar-collapse offcanvas offcanvas-nav offcanvas-start"
      >
        {/* Offcanvas header with close button and logo, visible on small screens */}
        <div className="offcanvas-header d-lg-none offcavas-bg">
          <NextLink
            href="/"
            title={<Logo />}
          />
          <button
            type="button"
            aria-label="Close"
            data-bs-dismiss="offcanvas"
            className="btn-close btn-close-dark ms-2"
          />
        </div>

        {/* Offcanvas body containing navigation links and contact info */}
        <div className="offcanvas-body ms-lg-auto d-flex flex-column h-100 offcavas-bg">
          {/* Navigation links */}
          <ul className="navbar-nav align-items-lg-center">
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={(e) => handleNavLinkClick(e, 'home')}>Home</a>
            </li>
            <li className="nav-item">
              <a href="#services" className="nav-link" onClick={(e) => handleNavLinkClick(e, 'services')}>Services</a>
            </li>
            <li className="nav-item">
              <a href="#portfolio" className="nav-link" onClick={(e) => handleNavLinkClick(e, 'portfolio')}>Portfolio</a>
            </li>
            <li className="nav-item">
              <a href="#packages" className="nav-link" onClick={(e) => handleNavLinkClick(e, 'packages')}>Packages</a>
            </li>
            <li className="nav-item">
              <a href="#testimonials" className="nav-link" onClick={(e) => handleNavLinkClick(e, 'testimonials')}>Reviews</a>
            </li>
            <li className="nav-item">
              <a href="#faq" className="nav-link" onClick={(e) => handleNavLinkClick(e, 'faq')}>FAQ</a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link" onClick={(e) => handleNavLinkClick(e, 'contact')}>Contact Us</a>
            </li>
          </ul>

          {/* Offcanvas footer with contact info and social links (mobile only) */}
          <div className="offcanvas-footer d-lg-none">
            <div>
              <div className="d-flex align-items-center mb-5">
                <i className="uil uil-envelope fs-32 text-main bg-white rounded-circle me-2" />
                <p className="fs-16 text-center m-0">
                  <a href="mailto:pazhanioffice@gmail.com">pazhanioffice@gmail.com</a>
                </p>
              </div>
              <div className="d-flex mb-5">
                <i className="uil uil-phone-volume fs-32 text-main bg-white rounded-circle me-2" />
                <p className="fs-18 text-center m-0 d-flex flex-column">
                  <a href="tel:+919361740635">+91 93617 40635</a>
                  <a href="tel:+917094361413">+91 70943 61413</a>
                </p>
              </div>
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>

      {/* Theme Toggle and Hamburger menu button */}
      <div className="navbar-other d-flex align-items-center gap-2 ms-lg-4">
        <ThemeToggle />
        <button
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvas-nav"
          className="hamburger offcanvas-nav-btn d-lg-none"
          aria-label="Toggle navigation"
        >
          <span />
        </button>
      </div>
    </Fragment>
  );

  return (
    <Fragment>
      {/* Spacer div to prevent layout jump when navbar becomes sticky */}
      {stickyBox && (
        <div
          style={{
            paddingTop: sticky ? navbarRef.current?.clientHeight : 0
          }}
        />
      )}

      {/* Main navbar element with sticky or normal className */}
      <nav ref={navbarRef} className={sticky ? fixedClassName : navClassName}>
        {fancy ? (
          // Fancy container with background and layout tweaks
          <div className="container">
            <div className="navbar-collapse-wrapper bg-white d-flex flex-row flex-nowrap w-100 justify-content-between align-items-end">
              {headerContent}
            </div>
          </div>
        ) : (
          // Default container for navbar content
          <div className="container flex-lg-row flex-nowrap align-items-center py-2">
            {headerContent}
          </div>
        )}
      </nav>
    </Fragment>
  );
};

export default Navbar;
