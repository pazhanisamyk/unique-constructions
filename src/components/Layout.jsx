import React from 'react';
import Header from './Header';
import Footer from './Footer';

/**
 * Layout component wraps the page content with
 * a consistent Header and Footer on every page.
 * 
 * @param {React.ReactNode} children - The page content to render between header and footer.
 */
const Layout = ({ children }) => {
  return (
    <React.Fragment>
      {/* Site header */}
      <Header />

      {/* Main page content */}
      {children}

      {/* Site footer */}
      <Footer />
    </React.Fragment>
  );
};

export default Layout;



/* this is a comment 

Portfolio / Gallery Section: 
Since this is a house planning and elevation design business, we could add a tabbed gallery showcasing previous 2D floor plans, 3D modern front elevation designs, and completed site photos.

Client Testimonials / Reviews:
 A smooth-sliding testimonial carousel to display positive feedback from happy home owners, boosting brand trust.

Frequently Asked Questions (FAQ) Section:
An accordion-based FAQ section answering common questions (e.g., How long does municipal approval take?, What is Vastu compliance in your plans?, What is the revision policy?).

Social Media Links Update:
The current social links in SocialLinks.jsx point to generic URLs (https://facebook.com/, https://linkedin.com/). We can update these to point directly to your business profiles if you have them.

*/