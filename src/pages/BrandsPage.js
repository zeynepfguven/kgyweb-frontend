import React from "react";
import { motion } from "framer-motion";
import "./Pages.css";
import Header from "../components/header";
import Footer from "../components/footer";

// Google Fonts import for sophisticated typography
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap';
fontLink.rel = 'stylesheet';
if (!document.head.querySelector(`link[href="${fontLink.href}"]`)) {
  document.head.appendChild(fontLink);
}

const BrandsPage = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardHoverVariants = {
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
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

  // Marka bilgileri
  const brands = [
    { name: "Zara Home", category: "Home & Decor", url: "https://www.zarahome.com/tr", img: "/kgypics/zara.png" },
    { name: "Mudo Concept", category: "Home & Decor", url: "https://www.mudo.com.tr/", img: "/kgypics/mudo.jpg" },
    { name: "Chakra", category: "Home & Decor", url: "https://www.chakra.com.tr", img: "/kgypics/chakra.jpeg" },
    { name: "The Body Shop", category: "Beauty & Wellness", url: "https://www.thebodyshop.com.tr", img: "/kgypics/bodyshop.jpg" },
    { name: "L'Occitane", category: "Beauty & Wellness", url: "https://tr.loccitane.com", img: "/kgypics/loccitane.png" },
    { name: "Yankee Candle", category: "Scents & Atmosphere", url: "https://www.yankeecandle.com", img: "/kgypics/yankee.png" },
    { name: "Jo Malone London", category: "Scents & Atmosphere", url: "https://www.jomalone.com.tr", img: "/kgypics/jomalone.png" },
    { name: "212 VC", category: "Investment & Innovation", url: "https://212.vc", img: "/kgypics/212.jpg" },
    { name: "Behance", category: "Design & Branding", url: "https://www.behance.net", img: "/kgypics/behance.png" }
  ];

  const BrandCard = ({ brand, index }) => (
    <motion.div className="col-md-4 mb-4" variants={itemVariants}>
      <motion.div 
        className="position-relative overflow-hidden h-100"
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
        }}
        variants={cardHoverVariants}
        whileHover="hover"
      >
        <div 
          className="d-flex align-items-center justify-content-center"
          style={{
            height: '140px',
            background: 'linear-gradient(135deg, rgba(235, 217, 215, 0.6) 0%, rgba(227, 171, 163, 0.6) 100%)',
            borderRadius: '20px 20px 0 0',
            position: 'relative'
          }}
        >
          <motion.img
            src={brand.img}
            alt={brand.name}
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
            style={{
              maxHeight: '90px',
              maxWidth: '120px',
              objectFit: 'contain',
              borderRadius: '12px',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
            }}
          />
        </div>
        <div className="p-4" style={{ minHeight: '120px' }}>
          <h3 className="fw-bold mb-2" style={{ 
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: '1.5rem',
            color: '#1f2937',
            marginBottom: '8px'
          }}>
            {brand.name}
          </h3>
          <p className="mb-3" style={{ 
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            color: '#6b7280',
            fontSize: '1rem',
            marginBottom: '12px'
          }}>{brand.category}</p>
          <motion.a 
            href={brand.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-decoration-none fw-medium d-inline-flex align-items-center"
            style={{ 
              color: '#495057', 
              fontSize: '0.9rem',
              fontFamily: "'Inter', sans-serif"
            }}
            variants={linkVariants}
            initial="rest"
            whileHover="hover"
          >
            {brand.url.replace('https://www.', '').replace('https://', '')}
            <span style={{ marginLeft: '8px' }}>↗</span>
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div style={{
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }}>
      <Header />
      
      {/* Hero Section */}
      <motion.div 
        className="bg-whykgy"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className="p-5 text-center bg-body-tertiary bg-white bg-opacity-75"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ marginTop: '80px' }} // Header ile çakışmaması için üst margin
        >
          <div className="container py-5">
            <motion.h6 
              className="text-body-emphasis"
              variants={textVariants}
              initial="hidden"
              animate="visible"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                fontSize: '0.875rem'
              }}
            >
              Faaliyet Alanları
            </motion.h6>
            <motion.h1 
              className="text-body-emphasis"
              variants={textVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                fontSize: '3.5rem',
                lineHeight: '1.2',
                marginTop: '0.5rem'
              }}
            >
              Markalar
            </motion.h1>
          </div>
        </motion.div>
      </motion.div>

      {/* Description Section */}
      <motion.div 
        className="px-4 py-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <motion.div 
          className="col-lg-8 mx-auto mt-4 py-4"
          variants={textVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.7 }}
        >
          <p className="lead text-center" style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            lineHeight: '1.7',
            fontSize: '1.125rem',
            color: '#6b7280'
          }}>
            KGY Holding markaları üstün hizmet ve servis anlayışıyla müşterileri
            için değer yaratıyor. Her marka, kendi uzmanlık alanında liderlik hedefiyle
            müşteri odaklı çözümler sunmaktadır.
          </p>
        </motion.div>
        <motion.div 
          className="my-4 line-vertical mx-auto"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        ></motion.div>
      </motion.div>

      {/* Title */}
      <motion.h3 
        className="text-center mt-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 500,
          fontSize: '2.5rem',
          color: '#1f2937'
        }}
      >
        Lider Markalar
      </motion.h3>

      {/* Brands Grid */}
      <div className="container py-5">
        {/* First Row */}
        <motion.div 
          className="row mb-5"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {brands.slice(0, 3).map((brand, index) => (
            <BrandCard key={index} brand={brand} index={index} />
          ))}
        </motion.div>

        {/* Second Row */}
        <motion.div 
          className="row mb-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {brands.slice(3, 6).map((brand, index) => (
            <BrandCard key={index + 3} brand={brand} index={index} />
          ))}
        </motion.div>

        {/* Third Row */}
        <motion.div 
          className="row mb-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {brands.slice(6, 9).map((brand, index) => (
            <BrandCard key={index + 6} brand={brand} index={index} />
          ))}
        </motion.div>
      </div>

      {/* Related Section */}
      <motion.section 
        className="related-section custom-bg"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container p-4">
          <motion.div 
            className="related-section-title mt-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 500,
              fontSize: '1.75rem',
              color: '#1f2937'
            }}
          >
            İlgili Sayfalar
          </motion.div>
          <motion.ul 
            className="related-btn-list"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.li 
              className="list-item"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a className="btn-addon-custom" href="/sectors/sectors">
                <span>Sektörler</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  className="bi bi-arrow-right"
                  viewBox="0 0 16 16"
                >
                  <path
                    fillRule="evenodd"
                    d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"
                  />
                </svg>
              </a>
            </motion.li>
            <motion.li 
              className="list-item"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a className="btn-addon-custom" href="/sectors/companies">
                <span>Şirketler</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  className="bi bi-arrow-right"
                  viewBox="0 0 16 16"
                >
                  <path
                    fillRule="evenodd"
                    d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"
                  />
                </svg>
              </a>
            </motion.li>
            <motion.li 
              className="list-item"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a className="btn-addon-custom" href="/sectors/partners">
                <span>Yabancı Ortaklar</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  className="bi bi-arrow-right"
                  viewBox="0 0 16 16"
                >
                  <path
                    fillRule="evenodd"
                    d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"
                  />
                </svg>
              </a>
            </motion.li>
          </motion.ul>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default BrandsPage;