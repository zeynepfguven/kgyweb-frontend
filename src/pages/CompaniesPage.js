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

const CompaniesPage = () => {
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

  return (
    <div style={{
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }}>
      <Header />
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
              Şirketler
            </motion.h1>
          </div>
        </motion.div>
      </motion.div>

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
            KGY Holding Company çatısı altında faaliyet gösteren şirketler,
            farklı uzmanlık alanlarına odaklanarak holdingin genel vizyonunu
            sahaya taşıyan yapılardır. Her şirket, kendi alanında bağımsız bir
            dinamizme sahip olmakla birlikte; merkezi strateji ve kalite
            standartlarıyla uyumlu şekilde yönetilmektedir. Bu yapı sayesinde,
            operasyonel verimlilik, marka uyumu ve inovasyon kapasitesi yüksek
            bir organizasyon modeli oluşturulmuştur. Tüm şirketlerimiz, etik
            değerlere bağlı, sürdürülebilir ve çevik yönetim anlayışıyla
            faaliyet göstermektedir.
          </p>
        </motion.div>
        <motion.div 
          className="my-4 line-vertical mx-auto"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        ></motion.div>
      </motion.div>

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
        Bünyemizdeki Şirketler
      </motion.h3>

      <div className="p-4 m-4">
        {/* Üst sıra - 3 kart */}
        <motion.div 
          className="row p-4 my-4 justify-content-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="col-lg-4 col-md-6 col-sm-12 mb-4" variants={itemVariants}>
            <motion.div 
              className="comp-card-bg d-flex align-items-center"
              variants={cardHoverVariants}
              whileHover="hover"
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                height: '220px',
                padding: '30px'
              }}
            >
              <motion.img
                src="/kgypics/sectordesign.png"
                alt="KGY Design"
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                style={{
                  width: '120px',
                  height: '120px',
                  marginRight: '25px',
                  flexShrink: 0,
                  objectFit: 'contain'
                }}
              />
              <div className="flex-grow-1">
                <h3 className="fw-bold mb-2" style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: '1.5rem',
                  color: '#1f2937',
                  marginBottom: '8px'
                }}>
                  KGY Design
                </h3>
                <p className="mb-2" style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  color: '#6b7280',
                  fontSize: '1rem',
                  marginBottom: '12px'
                }}>Ev & Dekorasyon</p>
                <a href="#" className="text-dark" style={{ fontSize: '0.9rem', textDecoration: 'none' }}>
                  kgydesign.com
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="col-lg-4 col-md-6 col-sm-12 mb-4" variants={itemVariants}>
            <motion.div 
              className="comp-card-bg d-flex align-items-center"
              variants={cardHoverVariants}
              whileHover="hover"
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                height: '220px',
                padding: '30px'
              }}
            >
              <motion.img
                src="/kgypics/sectoressence.png"
                alt="KGY Essence"
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                style={{
                  width: '120px',
                  height: '120px',
                  marginRight: '25px',
                  flexShrink: 0,
                  objectFit: 'contain'
                }}
              />
              <div className="flex-grow-1">
                <h3 className="fw-bold mb-2" style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: '1.5rem',
                  color: '#1f2937',
                  marginBottom: '8px'
                }}>
                  KGY Essence
                </h3>
                <p className="mb-2" style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  color: '#6b7280',
                  fontSize: '1rem',
                  marginBottom: '12px'
                }}>Koku & Ambiyans</p>
                <a href="#" className="text-dark" style={{ fontSize: '0.9rem', textDecoration: 'none' }}>
                  kgyessence.com
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="col-lg-4 col-md-6 col-sm-12 mb-4" variants={itemVariants}>
            <motion.div 
              className="comp-card-bg d-flex align-items-center"
              variants={cardHoverVariants}
              whileHover="hover"
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                height: '220px',
                padding: '30px'
              }}
            >
              <motion.img
                src="/kgypics/sectorcare.png"
                alt="KGY Care"
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                style={{
                  width: '120px',
                  height: '120px',
                  marginRight: '25px',
                  flexShrink: 0,
                  objectFit: 'contain'
                }}
              />
              <div className="flex-grow-1">
                <h3 className="fw-bold mb-2" style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: '1.5rem',
                  color: '#1f2937',
                  marginBottom: '8px'
                }}>
                  KGY Care
                </h3>
                <p className="mb-2" style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  color: '#6b7280',
                  fontSize: '1rem',
                  marginBottom: '12px'
                }}>Kozmetik & Kişisel Bakım</p>
                <a href="#" className="text-dark" style={{ fontSize: '0.9rem', textDecoration: 'none' }}>
                  kgycare.com
                </a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Alt sıra - 2 kart ortalanmış */}
        <motion.div 
          className="row p-4 my-4 justify-content-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="col-lg-5 col-md-6 col-sm-12 mb-4" variants={itemVariants}>
            <motion.div 
              className="comp-card-bg d-flex align-items-center"
              variants={cardHoverVariants}
              whileHover="hover"
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                height: '220px',
                padding: '30px'
              }}
            >
              <motion.img
                src="/kgypics/sectorbranding.png"
                alt="KGY Studio"
                initial={{ scale: 0, rotate: -10 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                style={{
                  width: '120px',
                  height: '120px',
                  marginRight: '25px',
                  flexShrink: 0,
                  objectFit: 'contain'
                }}
              />
              <div className="flex-grow-1">
                <h3 className="fw-bold mb-2" style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: '1.5rem',
                  color: '#1f2937',
                  marginBottom: '8px'
                }}>
                  KGY Studio
                </h3>
                <p className="mb-2" style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  color: '#6b7280',
                  fontSize: '1rem',
                  marginBottom: '12px'
                }}>Tasarım & Marka Danışmanlığı</p>
                <a href="#" className="text-dark" style={{ fontSize: '0.9rem', textDecoration: 'none' }}>
                  kgystudio.com
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="col-lg-5 col-md-6 col-sm-12 mb-4" variants={itemVariants}>
            <motion.div 
              className="comp-card-bg d-flex align-items-center"
              variants={cardHoverVariants}
              whileHover="hover"
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                height: '220px',
                padding: '30px'
              }}
            >
              <motion.img
                src="/kgypics/sectorventure.png"
                alt="KGY Venture"
                initial={{ scale: 0, rotate: -10 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                style={{
                  width: '120px',
                  height: '120px',
                  marginRight: '25px',
                  flexShrink: 0,
                  objectFit: 'contain'
                }}
              />
              <div className="flex-grow-1">
                <h3 className="fw-bold mb-2" style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: '1.5rem',
                  color: '#1f2937',
                  marginBottom: '8px'
                }}>
                  KGY Venture
                </h3>
                <p className="mb-2" style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  color: '#6b7280',
                  fontSize: '1rem',
                  marginBottom: '12px'
                }}>Girişimcilik & Yatırım</p>
                <a href="#" className="text-dark" style={{ fontSize: '0.9rem', textDecoration: 'none' }}>
                  kgyventure.com
                </a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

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
              <a className="btn-addon-custom" href="/sectors/brands">
                <span>Markalar</span>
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

export default CompaniesPage;