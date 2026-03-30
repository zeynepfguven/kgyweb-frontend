import React, { useState } from "react";
import { motion } from "framer-motion";
import "./announcements.css";
import Header from "../components/header";
import Footer from "../components/footer";

// Google Fonts import for sophisticated typography
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap';
fontLink.rel = 'stylesheet';
if (!document.head.querySelector(`link[href="${fontLink.href}"]`)) {
  document.head.appendChild(fontLink);
}

const CorporateManagement = () => {
  const [activeContent, setActiveContent] = useState(null);

  const tabs = [
    {
      id: "content1",
      label: "Item 1",
      content: "Item 1'e ait içerik buraya gelir...",
    },
    {
      id: "content2",
      label: "Item 2",
      content: "Item 2'ye ait içerik buraya gelir...",
    },
    {
      id: "content3",
      label: "Item 3",
      content: "Item 3'e ait içerik buraya gelir...",
    },
    {
      id: "content4",
      label: "Item 4",
      content: "Item 4'e ait içerik buraya gelir...",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div style={{
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      backgroundColor: '#fafbfc', 
      minHeight: '100vh'
    }}>
      <Header />

      <motion.div 
        className="bg-whykgy"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{ marginTop: '120px' }} // Header çakışmasını önlemek için artırıldı
      >
        <motion.div 
          className="p-5 text-center bg-body-tertiary bg-white bg-opacity-75"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="container py-5">
            <motion.h6 
              className="text-body-emphasis mb-2"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                fontSize: '0.875rem',
                color: '#6b7280'
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Yatırımcı İlişkileri
            </motion.h6>
            <motion.h1 
              className="text-body-emphasis"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                fontSize: '3.5rem',
                lineHeight: '1.2',
                marginTop: '0.5rem',
                color: '#1f2937'
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Kurumsal Yönetim
            </motion.h1>
          </div>
        </motion.div>
      </motion.div>

      <div className="container-fluid px-4">
        <motion.div 
          className="py-5"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="row align-items-center g-5">
            <motion.div 
              className="col-lg-6 order-lg-2"
              variants={itemVariants}
            >
              <motion.h2 
                className="fw-bold mb-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                style={{ fontSize: '2.5rem', color: '#1f2937' }}
              >
                Kurumsal Bilgiler
              </motion.h2>

              <motion.div
                className="bg-white p-4 rounded-3 shadow-sm mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                style={{ border: '1px solid #e5e7eb' }}
              >
                <h6 className="text-dark fw-semibold mb-3" style={{ color: '#374151' }}>TİCARET SİCİL BİLGİLERİ</h6>
                <h5 className="fw-bold mb-3" style={{ color: '#1f2937' }}>KGY Holding A.Ş.</h5>
                <div className="row">
                  <div className="col-md-6">
                    <p className="mb-1 fw-medium" style={{ color: '#6b7280' }}>Ticaret Sicil Bilgileri</p>
                    <p className="mb-3" style={{ color: '#1f2937' }}>İstanbul, 29800/85714</p>
                  </div>
                  <div className="col-md-6">
                    <p className="mb-1 fw-medium" style={{ color: '#6b7280' }}>Mersis No:</p>
                    <p className="mb-3" style={{ color: '#1f2937' }}>0570002057500012</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="bg-white p-4 rounded-3 shadow-sm mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                style={{ border: '1px solid #e5e7eb' }}
              >
                <h6 className="text-dark fw-semibold mb-3" style={{ color: '#374151' }}>BAĞIMSIZ DENETÇİ</h6>
                <h5 className="fw-bold mb-3" style={{ color: '#1f2937' }}>Güney Bağımsız Denetim ve SMMM A.Ş.</h5>
                <p style={{ color: '#6b7280', marginBottom: 0 }}>
                 Suadiye, Bağdat Cad. No:432, 34740 Kadıköy/İstanbul
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <a
                  href="#"
                  className="btn btn-dark d-flex align-items-center gap-2 px-4 py-3 rounded-3"
                  style={{ 
                    backgroundColor: 'rgba(245, 200, 193, 0.3)',
                    border: 'none',
                    fontSize: '1rem',
                    fontWeight: 500
                  }}
                >
                  <i className="bi bi-file-earmark-pdf-fill"></i> Ana Sözleşme{" "}
                  <span className="ms-auto">→</span>
                </a>
              </motion.div>
            </motion.div>

            <motion.div 
              className="col-lg-6 order-lg-1"
              variants={imageVariants}
            >
              <div className="text-center">
                <img
                  src="/kgypics/kurumsal.png"
                  alt="Kurumsal yönetim görseli"
                  className="img-fluid rounded-3 shadow-sm"
                  style={{ 
                    maxWidth: "100%", 
                    height: "auto",
                    objectFit: "cover"
                  }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div 
          className="py-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="row align-items-center g-5">
            <motion.div 
              className="col-lg-6 order-lg-1"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="bg-white rounded-4 shadow-lg p-5" style={{ border: '1px solid #e5e7eb' }}>
                <motion.h2 
                  className="text-3xl font-bold mb-4"
                  style={{ 
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    color: '#1f2937',
                    marginBottom: '1.5rem'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  Politikalar
                </motion.h2>
                <motion.p 
                  className="mb-4"
                  style={{ 
                    color: '#6b7280',
                    fontSize: '1rem',
                    lineHeight: '1.6',
                    marginBottom: '2rem'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 }}
                >
                 KGY Holding A.Ş., şeffaflık, hesap verebilirlik ve sürdürülebilirlik ilkelerine bağlı kalarak aktif bir bilgilendirme politikası yürütür. Kamuyu aydınlatma süreçlerinde Sermaye Piyasası Kurulu (SPK) ve Borsa İstanbul A.Ş. (BİST) düzenlemelerine tam uyum sağlar.
                </motion.p>

                <motion.ul 
                  className="list-unstyled"
                  style={{ margin: 0, padding: 0 }}
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {[
                    {
                      label: "İçsel Bilgilerin Gizliliğinin Korunması ve Bilgi Suistimalinin Önlenmesi Politikası",
                      icon: "bi-shield-lock-fill",
                      href: "/politikalar/icsel-bilgilerin-gizliligi",
                    },
                    {
                      label: "Bilgilendirme Politikası",
                      icon: "bi-megaphone-fill",
                      href: "/politikalar/bilgilendirme",
                    },
                    {
                      label: "Kar Dağıtım Politikası",
                      icon: "bi-currency-dollar",
                      href: "/politikalar/kar-dagitim",
                    },
                    {
                      label: "Ücret Politikası",
                      icon: "bi-credit-card-2-front-fill",
                      href: "/politikalar/ucret",
                    },
                    {
                      label: "Yönetim Kurulu Çeşitlilik Politikası",
                      icon: "bi-diagram-3-fill",
                      href: "/politikalar/cesitlilik",
                    },
                    {
                      label: "Bağış ve Sponsorluk Politikası",
                      icon: "bi-briefcase-fill",
                      href: "/politikalar/bagis-sponsorluk",
                    },
                    {
                      label: "Diğer Politikalar",
                      icon: "bi-caret-right-fill",
                      href: "/politikalar/diger",
                    },
                  ].map((item, index) => (
                    <motion.li 
                      key={index} 
                      className="d-flex align-items-center justify-content-between py-3 border-bottom"
                      style={{ 
                        borderBottom: index === 6 ? 'none' : '1px solid #f3f4f6',
                        paddingBottom: '1rem',
                        paddingTop: '1rem'
                      }}
                      variants={listItemVariants}
                      whileHover={{ x: 5, transition: { duration: 0.2 } }}
                    >
                      <a
                        href={item.href}
                        className="d-flex align-items-center gap-3 text-decoration-none"
                        style={{ color: '#1f2937' }}
                      >
                        <i className={`bi ${item.icon}`} style={{ color: '#6b7280', fontSize: '1.25rem' }}></i>
                        <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>{item.label}</span>
                      </a>
                      <motion.a 
                        href={item.href} 
                        className="text-decoration-none"
                        style={{ color: '#2a6f97', fontSize: '1.25rem' }}
                        whileHover={{ x: 3, transition: { duration: 0.2 } }}
                      >
                        →
                      </motion.a>
                    </motion.li>
                  ))}
                </motion.ul>

                <motion.div 
                  className="mt-4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <a
                    href="#"
                    className="btn btn-dark d-flex align-items-center gap-2 px-4 py-3 rounded-3 w-100"
                    style={{ 
                      backgroundColor: 'rgba(245, 200, 193, 0.3)',
                      border: 'none',
                      fontSize: '1rem',
                      fontWeight: 500,
                      marginTop: '1.5rem'
                    }}
                  >
                    <i className="bi bi-file-earmark-pdf-fill"></i> Tüm Politikaları Görüntüle{" "}
                    <span className="ms-auto">→</span>
                  </a>
                </motion.div>
              </div>
            </motion.div>

            <motion.div 
              className="col-lg-6 order-lg-2"
              variants={imageVariants}
              initial="hidden"
              animate="visible"
            >
              <div className="text-center">
                <img
                  src="/kgypics/politics.png"
                  alt="Politikalar görseli"
                  className="img-fluid rounded-3 shadow-sm"
                  style={{ 
                    maxWidth: "100%", 
                    height: "auto",
                    objectFit: "cover"
                  }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default CorporateManagement;