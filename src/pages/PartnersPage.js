import React from "react";
import "./Pages.css";
import Header from "../components/header";
import Footer from "../components/footer";
import { motion } from "framer-motion";

// Google Fonts import for sophisticated typography
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap';
fontLink.rel = 'stylesheet';
if (!document.head.querySelector(`link[href="${fontLink.href}"]`)) {
  document.head.appendChild(fontLink);
}

const PartnersPage = () => {
  // Container animasyon varyantları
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

  // Kart animasyon varyantları
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      y: -15,
      scale: 1.03,
      boxShadow: "0 20px 40px rgba(227,171,163,0.15)",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.3
      }
    }
  };

  const linkVariants = {
    rest: { scale: 1, color: "#495057" },
    hover: {
      scale: 1.05,
      color: "#212529",
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const relatedButtonVariants = {
    rest: { x: 0 },
    hover: {
      x: 5,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  // Ortak bilgileri
  const partners = [
    { name: "L'Oréal Group", country: "Fransa", url: "https://www.loreal.com", img: "/kgypics/loreal.jpg" },
    { name: "Estée Lauder", country: "ABD", url: "https://www.esteelauder.com", img: "/kgypics/este.jpg" },
    { name: "Unilever", country: "İngiltere/Hollanda", url: "https://www.unilever.com", img: "/kgypics/unilever.png" },
    { name: "Herman Miller Group", country: "ABD", url: "https://www.hermanmiller.com", img: "/kgypics/herman.png" },
    { name: "Coty Inc.", country: "ABD", url: "https://www.coty.com", img: "/kgypics/coty.jpg" },
    { name: "SoftBank Group", country: "Japonya", url: "https://group.softbank", img: "/kgypics/softbank.png" }
  ];

  const PartnerCard = ({ partner, index }) => (
    <motion.div className="col-md-4 mb-4" variants={cardVariants}>
      <motion.div 
        className="position-relative overflow-hidden h-100"
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 8px 32px rgba(227,171,163,0.08)',
          border: '1px solid rgba(235,217,215,0.3)',
          minHeight: '320px'
        }}
        whileHover="hover"
        variants={cardVariants}
      >
        <div 
          className="d-flex align-items-center justify-content-center"
          style={{
            height: '140px',
            background: 'linear-gradient(135deg, rgba(235,217,215,0.3) 0%, rgba(227,171,163,0.3) 100%)',
            borderRadius: '24px 24px 0 0',
            position: 'relative'
          }}
        >
          <img
            src={partner.img}
            alt={partner.name}
            style={{
              maxHeight: '90px',
              maxWidth: '120px',
              objectFit: 'contain',
              borderRadius: '12px',
              filter: 'drop-shadow(0 4px 8px rgba(227,171,163,0.2))'
            }}
          />
        </div>
        <div className="p-4 d-flex flex-column justify-content-between" style={{ minHeight: '180px' }}>
          <div>
            <h3 className="fw-bold mb-2" style={{ 
              fontSize: '1.5rem', 
              color: '#1f2937',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              letterSpacing: '-0.025em',
              lineHeight: '1.3',
              marginBottom: '8px'
            }}>
              {partner.name}
            </h3>
            <p className="mb-3" style={{ 
              color: '#6b7280', 
              fontSize: '1rem',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              marginBottom: '12px'
            }}>{partner.country}</p>
          </div>
          <motion.a 
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-decoration-none fw-medium d-inline-flex align-items-center"
            style={{ 
              color: '#495057', 
              fontSize: '0.9rem',
              padding: '10px 18px',
              background: 'linear-gradient(135deg, rgba(235,217,215,0.2) 0%, rgba(227,171,163,0.2) 100%)',
              borderRadius: '25px',
              border: '1px solid rgba(235,217,215,0.3)',
              transition: 'all 0.3s ease',
              fontFamily: "'Inter', sans-serif",
              fontWeight: '400',
              alignSelf: 'flex-start',
              textDecoration: 'none'
            }}
            variants={linkVariants}
            initial="rest"
            whileHover="hover"
          >
            {partner.url.replace('https://www.', '').replace('https://', '')}
            <span style={{ marginLeft: '8px' }}>↗</span>
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div style={{
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      backgroundColor: '#fafbfc', 
      minHeight: '100vh'
    }}>
      <Header />
      
      {/* Hero Section */}
      <motion.div 
        className="position-relative bg-whykgy"
        initial="hidden"
        animate="visible"
        variants={headerVariants}
        style={{ marginTop: '80px' }}
      >
        <div className="p-5 text-center bg-body-tertiary bg-white bg-opacity-75">
          <div className="container py-5">
            <motion.h6 
              className="text-body-emphasis mb-2"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                fontSize: '0.875rem'
              }}
              variants={textVariants}
            >
              Faaliyet Alanları
            </motion.h6>
            <motion.h1 
              className="text-body-emphasis"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                fontSize: '3.5rem',
                lineHeight: '1.2',
                marginTop: '0.5rem'
              }}
              variants={textVariants}
            >
              Yabancı Ortaklar
            </motion.h1>
          </div>
        </div>
      </motion.div>
      
      {/* Description Section */}
      <motion.div 
        className="py-5"
        style={{ backgroundColor: '#ffffff' }}
        initial="hidden"
        animate="visible"
        variants={textVariants}
      >
        <div className="container">
          <div className="col-lg-8 mx-auto text-center py-4">
            <h3 className="mb-4" style={{ 
              color: '#1f2937', 
              fontSize: '2.5rem',
              fontFamily: "'Playfair Display', serif",
              fontWeight: 500,
              letterSpacing: '-0.02em'
            }}>
              Yabancı Ortaklarımız
            </h3>
            <p className="lead mb-4" style={{ 
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              lineHeight: '1.7',
              fontSize: '1.125rem',
              color: '#6b7280'
            }}>
              KGY Holding olarak uluslararası pazarlarda büyüme stratejimizin bir parçası olarak, farklı ülkelerde faaliyet gösteren markalarla stratejik iş birlikleri kuruyoruz. Bu ortaklıklar, hem global deneyim kazandırmakta hem de ürün ve hizmet portföyümüzü zenginleştirmektedir.
            </p>
            <motion.div 
              className="my-4 line-vertical mx-auto"
              style={{
                width: '80px',
                height: '4px',
                background: 'linear-gradient(90deg, rgba(235,217,215,0.4) 0%, rgba(227,171,163,0.4) 100%)',
                borderRadius: '2px',
                margin: '0 auto'
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            ></motion.div>
          </div>
        </div>
      </motion.div>

      {/* Partners Grid */}
      <div className="container py-5">
        {/* First Row */}
        <motion.div 
          className="row mb-5"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {partners.slice(0, 3).map((partner, index) => (
            <PartnerCard key={index} partner={partner} index={index} />
          ))}
        </motion.div>

        {/* Second Row */}
        <motion.div 
          className="row mb-5"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {partners.slice(3, 6).map((partner, index) => (
            <PartnerCard key={index + 3} partner={partner} index={index} />
          ))}
        </motion.div>
      </div>
      
      {/* Related Section */}
      <motion.section 
        className="py-5 related-section custom-bg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <div className="container">
          <motion.div 
            className="related-section-title mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 500,
              fontSize: '1.75rem',
              color: '#1f2937'
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            İlgili Sayfalar
          </motion.div>
          <motion.ul 
            className="related-btn-list list-unstyled d-flex flex-wrap gap-3"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {[
              { text: "Markalar", href: "/sectors/brands" },
              { text: "Şirketler", href: "/sectors/companies" },
              { text: "Sektörler", href: "/sectors/sectors" }
            ].map((item, index) => (
              <motion.li key={index} className="list-item" variants={cardVariants}>
                <motion.a 
                  className="btn-addon-custom text-decoration-none d-inline-flex align-items-center"
                  href={item.href}
                  style={{
                    padding: '12px 24px',
                    backgroundColor: '#ffffff',
                    borderRadius: '25px',
                    color: '#1f2937',
                    fontWeight: '500',
                    boxShadow: '0 4px 12px rgba(227,171,163,0.15)',
                    border: '1px solid rgba(235,217,215,0.3)',
                    fontFamily: "'Inter', sans-serif"
                  }}
                  variants={relatedButtonVariants}
                  initial="rest"
                  whileHover={{
                    ...relatedButtonVariants.hover,
                    background: 'linear-gradient(135deg, rgba(235,217,215,0.3) 0%, rgba(227,171,163,0.3) 100%)',
                    boxShadow: '0 8px 20px rgba(227,171,163,0.2)'
                  }}
                >
                  <span>{item.text}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="ms-2"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fillRule="evenodd"
                      d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"
                    />
                  </svg>
                </motion.a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default PartnersPage;