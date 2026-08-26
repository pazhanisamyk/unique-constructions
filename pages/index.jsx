import { Fragment, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import dynamic from 'next/dynamic';

// Components
import PageProgress from 'components/PageProgress';
import Hero from 'components/Hero';
import WhyChoose from 'components/WhyChoose';
import Portfolio from 'components/Portfolio';
import Testimonials from 'components/Testimonials';
import FAQ from 'components/FAQ';

// Dynamic import for 3D Showcase to avoid SSR issues
const ThreeDShowcase = dynamic(() => import('../src/components/ThreeDShowcase'), {
  ssr: false,
  loading: () => (
    <div className="py-5 text-center text-white" style={{ backgroundColor: '#111319' }}>
      <div className="spinner-border text-warning" role="status">
        <span className="visually-hidden">Loading 3D Visualizer...</span>
      </div>
      <p className="mt-2 oswald text-uppercase">Loading 3D Design Studio...</p>
    </div>
  )
});

// Data
import { servicesList, pricingPackages, tamilHighlights } from 'data.js';

const Home = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', size: '', message: '' });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const getWhatsAppLink = () => {
    const text = `Hi Unique Constructions, I am interested in getting a quote.
Name: ${formData.name.trim()}
Phone: ${formData.phone.trim()}
Floor/Plot Size: ${formData.size.trim()}
Message: ${formData.message.trim()}`;
    return `https://wa.me/919361740635?text=${encodeURIComponent(text)}`;
  };

  const handleSendQuote = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Name check: min 3 chars
    if (!formData.name.trim()) {
      newErrors.name = 'Your Name is required.';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Your Name must be at least 3 characters.';
    }

    // Phone check: starts only 6789 and 10 digits
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone Number is required.';
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = 'Phone Number must be exactly 10 digits and start with 6, 7, 8, or 9.';
    }

    // Plot/Floor Size check: min 3 chars
    if (!formData.size.trim()) {
      newErrors.size = 'Plot / Floor Size is required.';
    } else if (formData.size.trim().length < 3) {
      newErrors.size = 'Please enter a valid plot size description.';
    }

    // Message check: min 10 chars
    if (!formData.message.trim()) {
      newErrors.message = 'Requirement Details are required.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please provide details with at least 10 characters.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    window.open(getWhatsAppLink(), '_blank');
  };

  return (
    <Fragment>
      {/* Page loading progress bar */}
      <PageProgress />

      {/* Meta Information */}
      <Head>
        <title>Unique Constructions – Modern House Planning & Elevation Design</title>
        <meta name="description" content="Unique Constructions offers premium 2D House Plans, 3D Elevation Designs, Approval Drawings, Structural Design & MEP Planning in Tamil Nadu." />
        <meta name="keywords" content="2D House Plans, 3D Elevation Design, Approval Drawings, Structural Design, House Construction, Tamil Nadu, Vastu Compliant" />
      </Head>

      <main className="content-wrapper overflow-hidden bg-light">
        {/* Hero Section */}
        <Hero />

        {/* Tamil Highlights / Trust Badges (Flyer 2) */}
        <section className="wrapper py-10" style={{ backgroundColor: '#f8fafc' }}>
          <div className="container">
            <div className="row g-4 justify-content-center">
              {tamilHighlights.map(({ id, title, subtitle, icon }) => (
                <div key={id} className="col-6 col-md-4 col-lg-2 text-center">
                  <div
                    className="p-4 rounded-3 h-100 d-flex flex-column align-items-center bg-white"
                    style={{
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.02)',
                      border: '1px solid rgba(0,0,0,0.05)',
                      borderRadius: '16px',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 15px 30px rgba(235, 161, 14, 0.08)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.02)';
                    }}
                  >
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center mb-3"
                      style={{
                        width: '54px',
                        height: '54px',
                        backgroundColor: '#fff8eb',
                        color: '#eba10e',
                        boxShadow: '0 4px 10px rgba(235, 161, 14, 0.15)'
                      }}
                    >
                      <i className={`uil ${icon} fs-26`} />
                    </div>
                    <h5 className="oswald fs-14 mb-1 text-dark text-uppercase fw-bold" style={{ letterSpacing: '0.5px' }}>{title}</h5>
                    <p className="roboto text-muted fs-11 m-0 fw-medium">{subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3D Design Customizer Section */}
        <ThreeDShowcase />

        {/* Welcome & Services Section */}
        <section id="services" className="wrapper py-14 py-md-16">
          <div className="container">
            <div className="text-center mb-10">
              <span
                className="oswald text-uppercase fw-bold px-3 py-1 rounded-pill"
                style={{ backgroundColor: '#fff8eb', color: '#eba10e', fontSize: '0.8rem', letterSpacing: '1.2px' }}
              >
                Our Services
              </span>
              <h2 className="display-4 oswald mt-3 text-uppercase fw-bold" style={{ color: '#1e293b' }}>
                Modern House Planning & <span style={{ color: '#eba10e' }}>Elevation Design</span>
              </h2>
              <p className="roboto text-muted max-w-600 mx-auto fs-16 mt-2">
                We plan your future with custom design services engineered for style, strength, and approval.
              </p>
            </div>

            <div className="row g-4 justify-content-center">
              {servicesList.map(({ id, title, subtitle, description, icon }) => (
                <div key={id} className="col-md-6 col-lg-4">
                  <div
                    className="card h-100 border-0 p-5 position-relative"
                    style={{
                      borderRadius: '16px',
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.03)',
                      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                      background: '#ffffff',
                      borderTop: '4px solid transparent'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-6px)';
                      e.currentTarget.style.boxShadow = '0 20px 40px rgba(235, 161, 14, 0.08)';
                      e.currentTarget.style.borderTopColor = '#eba10e';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.03)';
                      e.currentTarget.style.borderTopColor = 'transparent';
                    }}
                  >
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <div
                        className="rounded d-flex align-items-center justify-content-center"
                        style={{
                          width: '50px',
                          height: '50px',
                          backgroundColor: '#fff8eb',
                          color: '#eba10e',
                          boxShadow: '0 4px 10px rgba(235, 161, 14, 0.12)'
                        }}
                      >
                        <i className={`uil ${icon} fs-24`} />
                      </div>
                      <div>
                        <h4 className="oswald mb-0 text-dark fw-bold" style={{ fontSize: '1.25rem' }}>{title}</h4>
                        <span className="roboto text-warning fw-semibold fs-12">{subtitle}</span>
                      </div>
                    </div>
                    <p className="roboto text-muted fs-14 mb-0 text-justify" style={{ lineHeight: '1.6' }}>
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio / Gallery Section */}
        <Portfolio />

        {/* Before / After Concept Section (Flyer 2) */}
        <section className="wrapper py-16 position-relative overflow-hidden" style={{ backgroundColor: '#faf9f6' }}>
          <div className="container">
            <div className="row gx-lg-12 align-items-center">
              <div className="col-lg-6">
                <span
                  className="oswald text-uppercase fw-bold px-3 py-1 rounded-pill"
                  style={{ backgroundColor: '#fff8eb', color: '#eba10e', fontSize: '0.8rem', letterSpacing: '1px' }}
                >
                  Our Vision
                </span>
                <h2 className="display-4 oswald mt-3 mb-5 text-uppercase fw-bold" style={{ color: '#1e293b', lineHeight: 1.2 }}>
                  சாதாரண நிலம் முதல் <br />
                  <span style={{ color: '#eba10e' }}>அழகான வீடு வரை!</span>
                </h2>
                <p className="roboto text-muted fs-16 mb-5" style={{ lineHeight: '1.7' }}>
                  From ordinary empty land to a beautiful, fully realized luxury home. We guide you through planning, structural safety, municipal permits, and high-quality construction support.
                </p>
                <div
                  className="p-4 rounded-3 border-start border-4 mb-6 shadow-sm d-flex gap-3 align-items-center"
                  style={{ backgroundColor: '#fff', borderColor: '#eba10e' }}
                >
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: '40px', height: '40px', backgroundColor: '#fff8eb', color: '#eba10e', flexShrink: 0 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#eba10e" viewBox="0 0 24 24">
                      <path d="M12 2a7 7 0 100 14 7 7 0 000-14zm0 16l-4 4v-5.5A8.9 8.9 0 0012 17a8.9 8.9 0 004-.5V22l-4-4z" />
                    </svg>
                  </div>
                  <div>
                    <p className="roboto fw-bold text-dark m-0 fs-16">
                      "தரம் • நம்பிக்கை • நேர்த்தி"
                    </p>
                    <p className="roboto text-muted m-0 fs-13">
                      Quality, Trust, and Elegance in every square foot built.
                    </p>
                  </div>
                </div>
                <a
                  href="#quote"
                  className="btn text-white rounded-pill px-5 py-3 oswald text-uppercase transition-all"
                  style={{ backgroundColor: '#eba10e', boxShadow: '0 6px 18px -4px rgba(235, 161, 14, 0.4)' }}
                >
                  Get Instant Quote
                </a>
              </div>

              <div className="col-lg-6 mt-10 mt-lg-0">
                <div className="row g-3">
                  {/* Before card */}
                  <div className="col-md-6">
                    <div
                      className="card border-0 shadow-lg overflow-hidden h-100"
                      style={{ borderRadius: '16px' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.querySelector('.zoom-img').style.transform = 'scale(1.08)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.querySelector('.zoom-img').style.transform = 'scale(1)';
                      }}
                    >
                      <div className="position-relative" style={{ height: '230px', overflow: 'hidden' }}>
                        <div
                          className="zoom-img"
                          style={{
                            backgroundImage: 'url(/img/transforming-residential-construction-in-gambias.png)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            width: '100%',
                            height: '100%',
                            transition: 'transform 0.5s ease'
                          }}
                        />
                        <span className="position-absolute top-3 start-3 badge bg-danger text-uppercase p-2 oswald" style={{ letterSpacing: '0.5px' }}>
                          Before
                        </span>
                      </div>
                      <div className="card-body p-4 bg-dark text-center text-white">
                        <h5 className="oswald mb-1 text-white fw-bold">சாதாரண நிலம்</h5>
                        <p className="roboto text-muted fs-12 mb-0" style={{ color: '#94a3b8' }}>Empty Raw Plot</p>
                      </div>
                    </div>
                  </div>

                  {/* After card */}
                  <div className="col-md-6">
                    <div
                      className="card border-0 shadow-lg overflow-hidden h-100"
                      style={{ borderRadius: '16px' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.querySelector('.zoom-img').style.transform = 'scale(1.08)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.querySelector('.zoom-img').style.transform = 'scale(1)';
                      }}
                    >
                      <div className="position-relative" style={{ height: '230px', overflow: 'hidden' }}>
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
                        <span className="position-absolute top-3 start-3 badge bg-success text-uppercase p-2 oswald" style={{ letterSpacing: '0.5px' }}>
                          After
                        </span>
                      </div>
                      <div className="card-body p-4 bg-dark text-white text-center">
                        <h5 className="oswald mb-1 text-white fw-bold">அழகான வீடு</h5>
                        <p className="roboto text-muted fs-12 mb-0" style={{ color: '#94a3b8' }}>Premium Dream Home</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Client Testimonials Section */}
        <Testimonials />

        {/* Why Choose Us Section */}
        <section id="pricing" className="wrapper whychoose-bg py-14 py-md-16">
          <div className="container">
            <WhyChoose />
          </div>
        </section>

        {/* Packages Starting From (Flyer 1) */}
        <section id="packages" className="wrapper py-14 py-md-16 bg-white border-top border-bottom">
          <div className="container">
            <div className="text-center mb-10">
              <span
                className="oswald text-uppercase fw-bold px-3 py-1 rounded-pill"
                style={{ backgroundColor: '#fff8eb', color: '#eba10e', fontSize: '0.8rem', letterSpacing: '1.2px' }}
              >
                Our Packages
              </span>
              <h2 className="display-4 oswald mt-3 text-uppercase fw-bold" style={{ color: '#1e293b' }}>
                Packages <span style={{ color: '#eba10e' }}>Starting From</span>
              </h2>
              <p className="roboto text-muted max-w-600 mx-auto fs-16">
                Premium architectural and layout planning services starting at transparent, fixed prices.
              </p>
            </div>

            <div className="row g-4 justify-content-center">
              {pricingPackages.map(({ id, name, price, type, description, details, image }) => (
                <div key={id} className="col-md-6 col-lg-4">
                  <div className="card h-100 shadow-lg border-0 overflow-hidden text-center" style={{ borderRadius: '15px' }}>
                    {/* Card Image Header */}
                    <div className="position-relative" style={{ height: '200px', overflow: 'hidden' }}>
                      <img
                        src={image}
                        alt={name}
                        className="w-100 h-100"
                        style={{ objectFit: 'cover' }}
                      />
                      <div
                        className="position-absolute top-0 start-0 w-100 h-100"
                        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.7))' }}
                      />
                      <div className="position-absolute bottom-0 start-0 w-100 pb-4 px-3">
                        <h4 className="oswald text-uppercase text-white tracking-wide m-0" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}>
                          {name}
                        </h4>
                      </div>
                    </div>

                    {/* Price Block */}
                    <div className="py-5 bg-light border-bottom">
                      <div className="d-flex justify-content-center align-items-baseline text-dark">
                        <span className="fs-24 oswald fw-bold">₹</span>
                        <span className="display-5 oswald fw-extrabold mx-1">{price}</span>
                        <span className="text-muted fw-bold roboto fs-14">/{type}</span>
                      </div>
                      <p className="roboto text-muted fs-13 mt-2 px-3 mb-0">{description}</p>
                    </div>

                    {/* Features List */}
                    <div className="card-body p-5">
                      <ul className="list-unstyled mb-6">
                        {details.map((detail, idx) => (
                          <li key={idx} className="mb-3 d-flex align-items-center justify-content-center gap-2 roboto text-dark fs-14">
                            <i className="uil uil-check-circle text-success fs-18" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={`https://wa.me/919361740635?text=Hi%20Unique%20Constructions,%20I%20am%20interested%20in%20the%20${name}%20Package%20for%20₹${price}.`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-dark w-100 rounded-pill py-2 oswald text-uppercase text-white"
                        style={{ letterSpacing: '0.5px' }}
                      >
                        Book Package
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions Section */}
        <FAQ />

        {/* Get Instant Plan Quote (WhatsApp Integrated Contact Form) */}
        <section id="quote" className="wrapper py-16 position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}>
          {/* Decorative glowing circles in background */}
          <div className="position-absolute rounded-circle" style={{ width: '300px', height: '300px', background: 'rgba(235, 161, 14, 0.15)', filter: 'blur(80px)', top: '-50px', left: '-50px' }} />
          <div className="position-absolute rounded-circle" style={{ width: '400px', height: '400px', background: 'rgba(25, 135, 84, 0.1)', filter: 'blur(100px)', bottom: '-100px', right: '-100px' }} />

          <div className="container position-relative" style={{ zIndex: 1 }}>
            <div className="row justify-content-center">
              <div className="col-lg-8 col-xl-7">
                <div
                  className="card shadow-lg border-0 p-6 p-md-8"
                  style={{
                    borderRadius: '24px',
                    background: 'rgba(30, 41, 59, 0.7)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                  }}
                >
                  <div className="text-center mb-6">
                    <span
                      className="oswald text-uppercase fw-bold px-3 py-1 rounded-pill"
                      style={{ backgroundColor: 'rgba(235, 161, 14, 0.15)', color: '#eba10e', fontSize: '0.85rem', letterSpacing: '1.5px' }}
                    >
                      Instant Quote
                    </span>
                    <h3 className="oswald fw-bold text-white display-6 mt-3 mb-2" style={{ letterSpacing: '1px' }}>GET INSTANT PLAN QUOTE</h3>
                    <p className="roboto" style={{ color: '#94a3b8' }}>
                      Fill out your floor/plot dimensions below to send details directly to our engineers.
                    </p>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label roboto fw-medium text-white-50">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="form-control text-white"
                        style={{
                          padding: '14px',
                          background: 'rgba(15, 23, 42, 0.6)',
                          border: errors.name ? '1px solid #f87171' : '1px solid rgba(255, 255, 255, 0.15)',
                          borderRadius: '10px'
                        }}
                      />
                      {errors.name && (
                        <div className="text-start mt-1" style={{ color: '#f87171', fontSize: '0.8rem', fontWeight: '500' }}>
                          {errors.name}
                        </div>
                      )}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label roboto fw-medium text-white-50">Phone Number</label>
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. 9876543210"
                        className="form-control text-white"
                        style={{
                          padding: '14px',
                          background: 'rgba(15, 23, 42, 0.6)',
                          border: errors.phone ? '1px solid #f87171' : '1px solid rgba(255, 255, 255, 0.15)',
                          borderRadius: '10px'
                        }}
                      />
                      {errors.phone && (
                        <div className="text-start mt-1" style={{ color: '#f87171', fontSize: '0.8rem', fontWeight: '500' }}>
                          {errors.phone}
                        </div>
                      )}
                    </div>
                    <div className="col-12">
                      <label className="form-label roboto fw-medium text-white-50">Plot / Floor Size (Sq.Ft or Dimensions)</label>
                      <input
                        type="text"
                        name="size"
                        value={formData.size}
                        onChange={handleInputChange}
                        placeholder="e.g. 30x40 or 1200 Sq.Ft"
                        className="form-control text-white"
                        style={{
                          padding: '14px',
                          background: 'rgba(15, 23, 42, 0.6)',
                          border: errors.size ? '1px solid #f87171' : '1px solid rgba(255, 255, 255, 0.15)',
                          borderRadius: '10px'
                        }}
                      />
                      {errors.size && (
                        <div className="text-start mt-1" style={{ color: '#f87171', fontSize: '0.8rem', fontWeight: '500' }}>
                          {errors.size}
                        </div>
                      )}
                    </div>
                    <div className="col-12">
                      <label className="form-label roboto fw-medium text-white-50">Requirement Details</label>
                      <textarea
                        rows="3"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="e.g. 2 BHK ground floor plan with vastu compliant layout..."
                        className="form-control text-white"
                        style={{
                          padding: '14px',
                          background: 'rgba(15, 23, 42, 0.6)',
                          border: errors.message ? '1px solid #f87171' : '1px solid rgba(255, 255, 255, 0.15)',
                          borderRadius: '10px'
                        }}
                      ></textarea>
                      {errors.message && (
                        <div className="text-start mt-1" style={{ color: '#f87171', fontSize: '0.8rem', fontWeight: '500' }}>
                          {errors.message}
                        </div>
                      )}
                    </div>

                    <div className="col-12 mt-6">
                      <button
                        onClick={handleSendQuote}
                        className="btn w-100 rounded-pill d-flex align-items-center justify-content-center gap-2 text-white oswald text-uppercase form-submit-btn"
                        style={{
                          background: 'linear-gradient(135deg, #198754 0%, #157347 100%)',
                          border: 'none',
                          boxShadow: '0 8px 20px -6px rgba(25, 135, 84, 0.5)'
                        }}
                      >
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.451 4.821 1.452 5.544 0 10.051-4.512 10.055-10.061.002-2.689-1.042-5.215-2.94-7.119C16.686 1.521 14.16 1.477 11.47 1.477 5.927 1.477 1.42 5.99 1.417 11.538c-.001 1.662.439 3.284 1.272 4.72l-.997 3.639 3.731-.979c1.474.804 3.018 1.236 4.632 1.236zm10.743-7.531c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.011c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                        </svg>
                        Send Floor Size on WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Fixed Floating WhatsApp Button at bottom right */}
        {/* <a 
          href="https://wa.me/919361740635?text=Hi%20Unique%20Constructions,%20I%20would%20like%20to%20know%20more%20about%20your%20services." 
          target="_blank"
          rel="noreferrer"
          className="d-flex align-items-center justify-content-center shadow-lg"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            width: '50px',
            height: '50px',
            backgroundColor: '#25D366',
            color: '#fff',
            borderRadius: '50%',
            zIndex: '9999',
            boxShadow: '0 8px 30px rgba(37, 211, 102, 0.4)'
          }}
          aria-label="Contact on WhatsApp"
        >
          <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.451 4.821 1.452 5.544 0 10.051-4.512 10.055-10.061.002-2.689-1.042-5.215-2.94-7.119C16.686 1.521 14.16 1.477 11.47 1.477 5.927 1.477 1.42 5.99 1.417 11.538c-.001 1.662.439 3.284 1.272 4.72l-.997 3.639 3.731-.979c1.474.804 3.018 1.236 4.632 1.236zm10.743-7.531c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.011c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          </svg>
        </a> */}

        <a
          href="https://wa.me/919361740635?text=Hi%20Unique%20Constructions,%20I%20would%20like%20to%20know%20more%20about%20your%20services."
          target="_blank"
          rel="noreferrer"
          className="d-flex align-items-center justify-content-center"
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            width: "56px",
            height: "56px",
            backgroundColor: "#ffffff",
            color: "#25D366",
            borderRadius: "50%",
            border: "1px solid #e5e5e5",
            zIndex: 9999,
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
            transition: "all 0.3s ease",
          }}
          aria-label="Contact on WhatsApp"
        >
          <svg width="30" height="30" fill="currentColor" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.451 4.821 1.452 5.544 0 10.051-4.512 10.055-10.061.002-2.689-1.042-5.215-2.94-7.119C16.686 1.521 14.16 1.477 11.47 1.477 5.927 1.477 1.42 5.99 1.417 11.538c-.001 1.662.439 3.284 1.272 4.72l-.997 3.639 3.731-.979c1.474.804 3.018 1.236 4.632 1.236zm10.743-7.531c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.011c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          </svg>
        </a>
      </main>
    </Fragment>
  );
};

export default Home;
