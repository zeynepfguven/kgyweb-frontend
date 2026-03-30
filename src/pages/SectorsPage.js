import React, { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import "./Pages.css";
import Header from "../components/header";
import Footer from "../components/footer";
import { getData } from "../api/api";

// Google Fonts import for sophisticated typography
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap';
fontLink.rel = 'stylesheet';
if (!document.head.querySelector(`link[href="${fontLink.href}"]`)) {
  document.head.appendChild(fontLink);
}

const SectorsPage = () => {
 const [sectors, setSectors] = useState([]);
useEffect(() => {
  getData("sector") 
    .then(data => setSectors(data))
    .catch(err => console.error("Veri çekme hatası:", err));
}, []);

 
  // Animation variants - updated to match the first code style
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

  const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const circleImageVariants = {
    hidden: { opacity: 0, scale: 0.5, rotateY: 90 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotateY: 0,
      transition: { 
        duration: 0.7, 
        ease: "easeOut",
        type: "spring",
        stiffness: 100
      }
    },
    hover: {
      scale: 1.1,
      rotateY: 10,
      transition: { duration: 0.3 }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      transition: { duration: 0.2 }
    },
    tap: {
      scale: 0.95,
      transition: { duration: 0.1 }
    }
  };

  const sectorImageVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.3 }
    }
  };

  const redBlockVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, delay: 0.3 }
    }
  };

  const leftRedBlockVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, delay: 0.3 }
    }
  };

  return (
    <div style={{
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }}>
      <Header />
      
      {/* Hero Section */}
      <motion.div 
        className="bg-sector-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className="p-5 text-center bg-sector-header"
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
              Sektörler
            </motion.h1>
          </div>
        </motion.div>
      </motion.div>

      {/* Introduction Section */}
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
          <motion.h3 
            className="text-center"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 500,
              fontSize: '2rem',
              color: '#1f2937',
              marginBottom: '1.5rem'
            }}
          >
            SEKTÖRLER
          </motion.h3>
          <motion.p 
            className="lead text-center"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              lineHeight: '1.7',
              fontSize: '1.125rem',
              color: '#6b7280'
            }}
          >
            KGY Holding Company, farklı ihtiyaçlara odaklanan ve birbirini
            tamamlayan sektörlerde faaliyet göstermektedir. Yaşam alanlarından
            kişisel bakıma, tasarımdan girişim yatırımına kadar genişleyen bu
            yapı; yaratıcı vizyonu, sürdürülebilir yaklaşımı ve kullanıcı odaklı
            hizmet anlayışı ile sektörel çeşitliliği stratejik bir güce
            dönüştürmektedir.
          </motion.p>
        </motion.div>
        <motion.div 
          className="my-4 line-vertical mx-auto"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        />
      </motion.div>

      {/* Sector Icons */}
      <motion.div 
        className="px-4 py-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={containerVariants}
      >
        <div className="row mx-4 justify-content-center gap-4">
          {[
            "/kgypics/sectordesign.png",
            "/kgypics/sectoressence.png",
            "/kgypics/sectorcare.png",
            "/kgypics/sectorbranding.png",
            "/kgypics/sectorventure.png"
          ].map((src, index) => (
            <motion.div 
              key={index}
              className="col-lg-2 p-2 sectors-items-center"
              variants={circleImageVariants}
              whileHover="hover"
            >
              <img
                src={src}
                alt="Placeholder"
                className="rounded-circle"
                width="220"
                height="220"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Sector Details */}
<div className="py-5">
  {sectors.map((sector, index) => (
    <motion.div 
      key={index}
      className="m-4 mx-auto"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      <div className="sector-section row align-items-center">
        {/* Tek index: Image left, text right */}
        {index % 2 === 1 ? (
          <>
            <motion.div 
              className="sector-image col-md-4 pl-0 position-relative"
              variants={fadeInLeft}
            >
              <motion.img
                src={
                  index === 1 ? "/kgypics/perfume.jpeg" :
                  index === 3 ? "/kgypics/danışmanlık.jpeg" :
                  "/kgypics/default.jpeg"
                }
                alt="sector sektörü"
                className="img-fluid sector-img"
                variants={sectorImageVariants}
                whileHover="hover"
              />
              <motion.div 
                className="left-red-block"
                variants={leftRedBlockVariants}
              />
            </motion.div>

            <motion.div
              className="sector-text col-md-8"
              style={{ paddingLeft: "15%" }}
              variants={fadeInRight}
            >
              <motion.h1 
                className="fw-bold mb-3"
                variants={itemVariants}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 600,
                  fontSize: '2.5rem',
                  color: '#1f2937'
                }}
              >
                {sector.name}
              </motion.h1>

              <motion.h3 
                className="fw-bold mb-3"
                variants={itemVariants}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: '1.25rem',
                  color: '#374151'
                }}
              >
                {sector.subtitle}
              </motion.h3>

              <motion.p 
                className="mb-4"
                variants={itemVariants}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1.2rem',
                  fontWeight: 400,
                  lineHeight: '1.6',
                  color: '#6b7280'
                }}
              >
                {(sector.description || "").split("\n\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    <br />
                  </span>
                ))}
              </motion.p>

              <motion.button 
                className="btn btn-sector px-4 py-2 shadow"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500
                }}
              >
                Detaylı bilgi
              </motion.button>
            </motion.div>
          </>
        ) : (
         
          <>
            <motion.div
              className="sector-text col-md-8"
              style={{ paddingLeft: "15%" }}
              variants={fadeInLeft}
            >
              <motion.h1 
                className="fw-bold mb-3"
                variants={itemVariants}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 600,
                  fontSize: '2.5rem',
                  color: '#1f2937'
                }}
              >
                {sector.name}
              </motion.h1>

              <motion.h3 
                className="fw-bold mb-3"
                variants={itemVariants}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: '1.25rem',
                  color: '#374151'
                }}
              >
                {sector.subtitle}
              </motion.h3>

              <motion.p 
                className="mb-4"
                variants={itemVariants}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1.2rem',
                  fontWeight: 400,
                  lineHeight: '1.6',
                  color: '#6b7280'
                }}
              >
                {(sector.description || "").split("\n\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    <br />
                  </span>
                ))}
              </motion.p>

              <motion.button 
                className="btn btn-sector px-4 py-2 shadow"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500
                }}
              >
                Detaylı bilgi
              </motion.button>
            </motion.div>

            <motion.div 
              className="sector-image col-md-4 pl-0 position-relative"
              variants={fadeInRight}
            >
              <motion.img
                src={
                  index === 0 ? "/kgypics/design.jpeg" :
                  index === 2 ? "/kgypics/kozmetik.jpeg" :
                  index === 4 ? "/kgypics/yatırım.jpeg" :
                  "/kgypics/default.jpeg"
                }
                alt="sector sektörü"
                className="img-fluid sector-img"
                variants={sectorImageVariants}
                whileHover="hover"
              />
              <motion.div 
                className="sector-red-block"
                variants={redBlockVariants}
              />
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  ))}
</div>
      {/* Related Pages Section */}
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
            {[
              { href: "/sectors/brands", text: "Markalar" },
              { href: "/sectors/companies", text: "Şirketler" },
              { href: "/sectors/partners", text: "Yabancı Ortaklar" }
            ].map((item, index) => (
              <motion.li 
                key={index}
                className="list-item"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a className="btn-addon-custom" href={item.href}>
                  <span style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500
                  }}>{item.text}</span>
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
            ))}
          </motion.ul>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default SectorsPage;
