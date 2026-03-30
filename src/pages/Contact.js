import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/header';
import Footer from '../components/footer';

// Google Fonts import for sophisticated typography
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap';
fontLink.rel = 'stylesheet';
if (!document.head.querySelector(`link[href="${fontLink.href}"]`)) {
  document.head.appendChild(fontLink);
}

function Contact() {
  const [formData, setFormData] = useState({
    FullName: '',
    Email: '',
    Subject: '',
    Message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resultMessage, setResultMessage] = useState(null);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setResultMessage(null);
    try {
      const response = await fetch('https://localhost:7086/api/ContactMessage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        const data = await response.json();
        setResultMessage({ type: 'success', text: data.message || 'Mesajınız başarıyla gönderildi.' });
        setFormData({
          FullName: '',
          Email: '',
          Subject: '',
          Message: ''
        });
      } else {
        setResultMessage({ type: 'error', text: `Gönderirken hata oluştu: ${response.status}` });
      }
    } catch (error) {
      setResultMessage({ type: 'error', text: `Bir hata oluştu: ${error.message}` });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Animasyon varyantları burada...

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
    hover: { y: -15, scale: 1.03, boxShadow: "0 20px 40px rgba(0,0,0,0.15)", transition: { duration: 0.3, ease: "easeInOut" } }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const buttonVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.1)", transition: { duration: 0.2, ease: "easeInOut" } },
    tap: { scale: 0.98 }
  };

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <Header />

      {/* Hero Section */}
      <motion.div className="bg-whykgy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
        <motion.div
          className="p-5 text-center bg-body-tertiary bg-white bg-opacity-75"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ marginTop: '80px' }}
        >
          <div className="container py-5">
            <motion.h6 className="text-body-emphasis" variants={textVariants} initial="hidden" animate="visible" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '0.875rem' }}>
              Bizimle İletişime Geçin
            </motion.h6>
            <motion.h1 className="text-body-emphasis" variants={textVariants} initial="hidden" animate="visible" transition={{ delay: 0.2 }} style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: '3.5rem', lineHeight: '1.2', marginTop: '0.5rem' }}>
              İletişim
            </motion.h1>
          </div>
        </motion.div>
      </motion.div>

      <div style={{ backgroundColor: '#fafbfc', minHeight: '100vh' }}>
        <div className="container py-5">
          {/* Contact Cards */}
          <motion.div className="row mb-5" initial="hidden" animate="visible" variants={containerVariants}>
            {/* Contact Info Card */}
            <div className="col-md-6 mb-4">
              <motion.div
                className="position-relative overflow-hidden h-100"
                style={{ backgroundColor: '#ffffff', borderRadius: '24px', boxShadow: '0 8px 32px rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.05)', minHeight: '400px' }}
                variants={cardVariants}
                whileHover="hover"
              >
                <div className="p-4 d-flex flex-column justify-content-between h-100">
                  <div>
                    <h3 className="fw-bold mb-3" style={{ fontSize: '1.75rem', color: '#1f2937', fontFamily: "'Playfair Display', serif", fontWeight: 500, letterSpacing: '-0.025em', lineHeight: '1.3' }}>
                      İletişim Bilgileri
                    </h3>
                    <motion.div
                      style={{ width: '60px', height: '4px', backgroundColor: '#dee2e6', borderRadius: '2px', marginBottom: '2rem' }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                    />
                    <div className="space-y-4">
                      {[
                        { title: "Adres:", content: "KGY Holding Genel Merkez, İstanbul, Türkiye" },
                        { title: "Telefon:", content: "+90 212 XXX XX XX" },
                        { title: "E-posta:", content: "info@kgyholding.com" },
                        { title: "Çalışma Saatleri:", content: "Hafta içi 09:00 - 18:00" }
                      ].map((item, index) => (
                        <div key={index} className="d-flex align-items-start mb-4">
                          <div style={{ width: '8px', height: '8px', backgroundColor: '#dee2e6', borderRadius: '50%', marginTop: '8px', marginRight: '16px', flexShrink: 0 }} />
                          <div>
                            <p className="fw-medium mb-1" style={{ color: '#1f2937', fontSize: '1rem', fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                              {item.title}
                            </p>
                            <p className="mb-0" style={{ color: '#6b7280', fontSize: '1rem', fontFamily: "'Inter', sans-serif", fontWeight: 400, lineHeight: '1.5' }}>
                              {item.content}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form Card */}
            <div className="col-md-6 mb-4">
              <motion.div
                className="position-relative overflow-hidden h-100"
                style={{ backgroundColor: '#ffffff', borderRadius: '24px', boxShadow: '0 8px 32px rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.05)', minHeight: '400px' }}
                variants={cardVariants}
                whileHover="hover"
              >
                <div className="p-4 d-flex flex-column justify-content-between h-100">
                  <div>
                    <h3 className="fw-bold mb-3" style={{ fontSize: '1.75rem', color: '#1f2937', fontFamily: "'Playfair Display', serif", fontWeight: 500, letterSpacing: '-0.025em', lineHeight: '1.3' }}>
                      Bize Ulaşın
                    </h3>
                    <motion.div
                      style={{ width: '60px', height: '4px', backgroundColor: '#dee2e6', borderRadius: '2px', marginBottom: '2rem' }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                    />
                    <div className="space-y-4">
                      {[
                        { id: "FullName", label: "Ad Soyad", type: "text", placeholder: "Adınız Soyadınız" },
                        { id: "Email", label: "E-posta", type: "email", placeholder: "E-posta adresiniz" },
                        { id: "Subject", label: "Konu", type: "text", placeholder: "Konu" }
                      ].map((field, index) => (
                        <div key={index} className="mb-3">
                          <label htmlFor={field.id} className="form-label" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '0.95rem', color: '#1f2937', marginBottom: '8px' }}>
                            {field.label}
                          </label>
                          <input
                            type={field.type}
                            id={field.id}
                            className="form-control"
                            placeholder={field.placeholder}
                            style={{ borderRadius: '12px', border: '1px solid #e9ecef', padding: '12px 16px', fontSize: '0.95rem', fontFamily: "'Inter', sans-serif", transition: 'all 0.2s ease', backgroundColor: '#ffffff' }}
                            onFocus={(e) => {
                              e.target.style.borderColor = '#dee2e6';
                              e.target.style.boxShadow = '0 0 0 3px rgba(222, 226, 230, 0.1)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = '#e9ecef';
                              e.target.style.boxShadow = 'none';
                            }}
                            value={formData[field.id]}
                            onChange={handleChange}
                            disabled={isSubmitting}
                          />
                        </div>
                      ))}
                      <div className="mb-4">
                        <label htmlFor="Message" className="form-label" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '0.95rem', color: '#1f2937', marginBottom: '8px' }}>
                          Mesaj
                        </label>
                        <textarea
                          id="Message"
                          rows="3"
                          className="form-control"
                          placeholder="Mesajınız..."
                          style={{ borderRadius: '12px', border: '1px solid #e9ecef', padding: '12px 16px', fontSize: '0.95rem', fontFamily: "'Inter', sans-serif", resize: 'none', transition: 'all 0.2s ease', backgroundColor: '#ffffff' }}
                          onFocus={(e) => {
                            e.target.style.borderColor = '#dee2e6';
                            e.target.style.boxShadow = '0 0 0 3px rgba(222, 226, 230, 0.1)';
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = '#e9ecef';
                            e.target.style.boxShadow = 'none';
                          }}
                          value={formData.Message}
                          onChange={handleChange}
                          disabled={isSubmitting}
                        />
                      </div>
                      <motion.button
                        type="button"
                        className="btn w-100"
                        style={{ backgroundColor: '#1f2937', color: '#ffffff', border: 'none', borderRadius: '25px', padding: '12px 24px', fontSize: '1rem', fontWeight: '500', fontFamily: "'Inter', sans-serif", boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                        variants={buttonVariants}
                        initial="rest"
                        whileHover="hover"
                        whileTap="tap"
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Gönderiliyor...' : 'Gönder'}
                      </motion.button>

                      {resultMessage && (
                        <p style={{ marginTop: '1rem', color: resultMessage.type === 'success' ? 'green' : 'red' }}>
                          {resultMessage.text}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Map Section */}
          <motion.div className="row justify-content-center" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
            <div className="col-md-8">
              <motion.div
                className="position-relative overflow-hidden"
                style={{ backgroundColor: '#ffffff', borderRadius: '24px', boxShadow: '0 8px 32px rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.05)' }}
                variants={cardVariants}
                whileHover="hover"
              >
                <div className="p-4">
                  <h3 className="fw-bold mb-3 text-center" style={{ fontSize: '1.75rem', color: '#1f2937', fontFamily: "'Playfair Display', serif", fontWeight: 500, letterSpacing: '-0.025em' }}>
                    Konum
                  </h3>
                  <motion.div
                    className="mx-auto"
                    style={{ width: '60px', height: '4px', backgroundColor: '#dee2e6', borderRadius: '2px', marginBottom: '2rem' }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  />
                  <div className="d-flex align-items-center justify-content-center" style={{ width: '100%', aspectRatio: '2/1', backgroundColor: '#f8f9fa', borderRadius: '16px', border: '1px solid #e9ecef' }}>
                    <iframe
                    title="Google Maps"
                    src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d7166.109633035488!2d29.07753561840798!3d40.960061863204075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1str!2str!4v1750592140633!5m2!1str!2str"
                   width="100%"
                   height="100%"
                   style={{ border: 0, borderRadius: '16px' }}
                   allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                   />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Contact;
