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
                <a href="mailto:pazhanioffice@gmail.com" className="link-body ms-2 roboto">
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
          <div className="d-md-flex align-items-center justify-content-center">
            <p className="mb-2 mb-lg-0 text-center roboto">
              © {currentYear} Unique Constructions. All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
