import { useState } from 'react';
import { faqList } from 'data.js';

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="wrapper py-14 py-md-16 bg-light border-top">
      <div className="container">
        <div className="text-center mb-10">
          <span
            className="oswald text-uppercase fw-bold px-3 py-1 rounded-pill"
            style={{ backgroundColor: '#fff8eb', color: '#eba10e', fontSize: '0.8rem', letterSpacing: '1.2px' }}
          >
            FAQ
          </span>
          <h2 className="display-4 oswald mt-3 text-uppercase fw-bold" style={{ color: '#1e293b' }}>
            Frequently Asked <span style={{ color: '#eba10e' }}>Questions</span>
          </h2>
          <p className="roboto text-muted max-w-600 mx-auto fs-16 mt-2">
            Have questions about planning, vastu compliance, structural strength, or building approvals? Find answers below.
          </p>
        </div>

        {/* Accordion Layout */}
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="d-flex flex-column gap-3">
              {faqList.map(({ id, question, answer }) => {
                const isOpen = openId === id;
                return (
                  <div
                    key={id}
                    className="border-0 shadow-sm"
                    style={{
                      borderRadius: '12px',
                      backgroundColor: '#ffffff',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {/* Header/Question Trigger */}
                    <button
                      onClick={() => toggleFAQ(id)}
                      className="w-100 border-0 p-4 text-start d-flex justify-content-between align-items-center bg-white faq-btn"
                      style={{ outline: 'none' }}
                    >
                      <span className="oswald text-uppercase fw-bold text-dark fs-16 pe-4 faq-question" style={{ letterSpacing: '0.3px', lineHeight: '1.4' }}>
                        {question}
                      </span>
                      <span
                        className="rounded-circle d-flex align-items-center justify-content-center text-white"
                        style={{
                          width: '28px',
                          height: '28px',
                          backgroundColor: isOpen ? '#eba10e' : '#1e293b',
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'all 0.3s ease',
                          flexShrink: 0
                        }}
                      >
                        <i className="uil uil-angle-down fs-18" />
                      </span>
                    </button>

                    {/* Accordion Collapse/Content */}
                    <div
                      style={{
                        maxHeight: isOpen ? '250px' : '0px',
                        opacity: isOpen ? 1 : 0,
                        transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                        overflow: 'hidden'
                      }}
                    >
                      <div className="p-4 pt-0 border-top text-start faq-answer">
                        <p className="roboto text-muted fs-14 m-0 text-justify" style={{ lineHeight: '1.6' }}>
                          {answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
