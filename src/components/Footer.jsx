import NextLink from 'components/NextLink';
import SocialLinks from 'components/SocialLinks';
import Image from 'next/image';
import { usefulLinks } from '../data.js';

/**
 * Widget component renders a titled list of links
 * @param {Array} list - Array of link objects { id, url, title }
 * @param {string} title - Widget title
 */
const Widget = ({ list, title }) => (
  <div className="widget">
    <h4 className="widget-title fs-18 mb-3 text-uppercase oswald">{title}</h4>
    <ul className="list-unstyled text-reset mb-0">
      {list.map(({ id, title, href }) => (
        <li key={id} className='roboto'>
          <NextLink href={href} title={title} />
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const Logo = () => (
    <div className="d-flex align-items-center" style={{ gap: '10px', textDecoration: 'none' }}>
      <div style={{ position: 'relative', width: '38px', height: '38px', minWidth: '38px' }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="#eba10e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      </div>
      <div className="d-flex flex-column text-start">
        <span className="fw-bolder oswald text-uppercase text-dark" style={{ fontSize: '1.3rem', letterSpacing: '0.8px', lineHeight: 1.1 }}>
          Unique <span style={{ color: '#eba10e' }}>Constructions</span>
        </span>
        <span className="roboto text-muted text-uppercase fw-semibold" style={{ fontSize: '0.55rem', letterSpacing: '0.2px' }}>
          Modern House Planning & Elevation Design
        </span>
      </div>
    </div>
  );

  return (
    <footer id="contact" className="border-top footer-bg overflow-hidden">
      <div className="container pt-10 pt-md-12 pb-7">
        <div className="row gx-10 justify-content-around">

          {/* Logo and Company Description */}
          <div className="col-xl-3">
            <div className="widget d-flex flex-column align-items-center">
              <div className="mb-5 d-flex justify-content-md-center justify-content-xxl-start w-100">
                <Logo />
              </div>
              <p className="lead mb-2 text-md-center text-xl-start fs-18 roboto">
                Unique Constructions is a trusted residential house planning and elevation design company, delivering high-quality, Vastu-compliant architectural drawings.
              </p>
            </div>

            {/* Social Media Links */}
            <div className="d-flex align-items-xl-start align-items-md-center flex-column">
              <SocialLinks className="nav social text-md-end" />
            </div>
          </div>

          {/* Quick Links Widget */}
          <div className="col-md-6 col-xl-3 mt-md-5 mt-xl-0 mt-10 justify-content-md-center d-flex">
            <Widget list={usefulLinks} title="Quick Links" />
          </div>

          {/* Contact Information Widget */}
          <div className="col-md-6 col-xl-3 mt-md-5 mt-xl-0 mt-10 justify-content-md-center d-flex">
            <div className="widget">
              <h4 className="widget-title fs-18 mb-3 text-uppercase oswald">Contact Us</h4>

              {/* Address */}
              <div className="d-flex mb-3 align-items-start">
                <i className="uil uil-location-pin-alt fs-30 text-main" />
                <address className="ms-2 m-0 mt-1 roboto">
                  Neyveli, Tamil Nadu, India
                </address>
              </div>

              {/* Email */}
              <div className="d-flex mb-3 align-items-center">
                <i className="uil uil-envelope fs-26 text-main" />
                <a href="mailto:pazhanioffice@gmail.com" className="ms-2 roboto text-decoration-none text-main">
                  pazhanioffice@gmail.com
                </a>
              </div>

              {/* Phone Numbers */}
              <div className="d-flex">
                <i className="uil uil-phone-volume fs-26 text-main" />
                <p className="mt-1 ms-2 fs-18 d-flex flex-column roboto">
                  <a href="tel:+919361740635">+91 93617 40635</a>
                  <a href="tel:+917094361413">+91 70943 61413</a>
                </p>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="col-xl-3 mt-md-5 mt-xl-0 mt-10 justify-content-md-center d-flex">
            <div className="widget">
              <h4 className="widget-title fs-18 mb-3 text-uppercase oswald">Google Map</h4>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d35914.07606340771!2d79.55555170942155!3d11.614275763952657!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a54b180022cccbf%3A0x7a33a99096a3a63b!2sNeyveli%20Arch%20Gate%20Bus%20Stop!5e0!3m2!1sen!2sin!4v1784524034025!5m2!1sen!2sin"
                width="300"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map Location"
              />
            </div>
          </div>

          {/* Horizontal separator */}
          <hr className="mt-4 mt-md-4 mb-7" />

          {/* Footer copyright */}
          <div className="d-flex flex-column align-items-center justify-content-center">
            <p className="mb-1 text-center roboto">
              © {currentYear} Unique Constructions. All rights reserved.
            </p>
            <p className="mb-0 text-center roboto text-muted d-flex flex-wrap justify-content-center align-items-center gap-2" style={{ fontSize: '0.8rem' }}>
              <span>Designed and Developed by <a href="https://devpazhani.netlify.app" target="_blank" rel="noopener noreferrer" style={{ color: '#eba10e', textDecoration: 'none', fontWeight: 'bold' }}>Pazhanisamy K</a></span>
              <span className="text-muted opacity-50 d-none d-sm-inline">|</span>
              <a href="tel:+916374657369" style={{ color: '#eba10e', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="#25D366"
                >
                  <path d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24c1.12.37 2.33.57 3.59.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.85 21 3 13.15 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.2 2.47.57 3.59a1 1 0 0 1-.25 1.01l-2.2 2.19z" />
                </svg> +91 63746 57369
              </a>
              <span className="text-muted opacity-50 d-none d-sm-inline">|</span>
              <a href="https://wa.me/916374657369" target="_blank" rel="noopener noreferrer" style={{ color: '#eba10e', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="#25D366"
                >
                  <path d="M20.52 3.48A11.79 11.79 0 0 0 12.04 0C5.52 0 .2 5.31.2 11.84c0 2.08.54 4.11 1.57 5.9L0 24l6.45-1.69a11.8 11.8 0 0 0 5.59 1.43h.01c6.52 0 11.84-5.31 11.84-11.84 0-3.16-1.23-6.13-3.37-8.42zm-8.48 18.2a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-3.83 1 1.02-3.73-.23-.38a9.8 9.8 0 1 1 8.39 4.69zm5.37-7.34c-.29-.15-1.73-.85-2-.95-.27-.1-.47-.15-.67.15-.2.29-.77.95-.95 1.14-.17.2-.35.22-.64.08-.29-.15-1.23-.45-2.35-1.45-.87-.77-1.46-1.73-1.63-2.02-.17-.29-.02-.45.13-.6.13-.13.29-.35.44-.52.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.29-1.04 1.01-1.04 2.47s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.31 1.26.49 1.69.63.71.23 1.35.2 1.86.12.57-.08 1.73-.71 1.97-1.39.24-.68.24-1.27.17-1.39-.08-.12-.27-.2-.56-.34z" />
                </svg> WhatsApp
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
