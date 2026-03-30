import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/header";
import Footer from "../components/footer";

// Google Fonts import for sophisticated typography
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap';
fontLink.rel = 'stylesheet';
if (!document.head.querySelector(`link[href="${fontLink.href}"]`)) {
  document.head.appendChild(fontLink);
}

const AnnouncementsPage = () => {
  const [activeContent, setActiveContent] = useState("content1");

  // Animation variants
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

  const tabVariants = {
    hidden: { 
      opacity: 0, 
      x: -50
    },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      x: 8,
      scale: 1.02,
      backgroundColor: '#f8f9fa',
      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    active: {
      backgroundColor: '#ffffff',
      boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
      borderLeft: '4px solid #495057',
      x: 8,
      scale: 1.02
    }
  };

  const contentVariants = {
    hidden: { 
      opacity: 0, 
      x: 50, 
      scale: 0.95 
    },
    visible: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      x: -30, 
      scale: 0.98,
      transition: {
        duration: 0.3
      }
    }
  };

  const relatedButtonVariants = {
    rest: { x: 0 },
    hover: {
      x: 8,
      backgroundColor: '#f8f9fa',
      boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const tabs = [
    {
      id: "content1",
      label: "2025 İlk Yarı Finansal Sonuçları Açıklandı",
      content: "KGY Holding'in 2025 yılı ilk 6 ayına ait konsolide finansal verileri yayınlanmıştır. Detaylı raporlar intranet sistemimize yüklenmiştir. Beklentilerin üzerinde gerçekleşen performans tüm ekiplerimize teşekkür ederiz.",
      date: "15 Mayıs 2025"
    },
    {
      id: "content2",
      label: "Sosyal Sorumluluk Projemiz Başladı",
      content: "KGY ile Geleceğe Umut projemiz kapsamında köy okullarına destek sağlanacaktır. Gönüllü olmak isteyen çalışanlarımız 20 Mayıs tarihine kadar SSP@kgyholding.com adresine başvurabilirler.",
      date: "10 Mayıs 2025"
    },
    {
      id: "content3",
      label: "Bayi ve İş Ortakları Buluşması",
      content: "2025 yılı bayi ve iş ortakları buluşmamız 6 Temmuz'da Antalya'da gerçekleştirilecektir. Katılımcı listesi ve program detayları kurumsal portalda yayınlanmıştır.",
      date: "5 Mayıs 2025"
    },
    {
      id: "content4",
      label: "Yeni Dönem Strateji Toplantısı",
      content: "2025 yılına yönelik hedeflerimizi ve stratejik yol haritamızı belirlemek üzere düzenlenecek toplantımız, 12 Haziran Çarşamba günü saat 10.00'da genel merkez konferans salonunda gerçekleştirilecektir. Tüm birim yöneticilerimizin katılımı zorunludur.",
      date: "1 Mayıs 2025"
    },
  ];

  return (
    <div>
      <Header />
      
      <div style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        backgroundColor: '#fafbfc',
        minHeight: '100vh'
      }}>
        {/* Hero Section */}
      <motion.div 
        className="position-relative bg-whykgy"
        initial="hidden"
        animate="visible"
        variants={headerVariants}
      >
        <div className="p-5 text-center bg-body-tertiary bg-white bg-opacity-75" style={{ paddingTop: '200px' }}>
          <div className="container py-5">
            <motion.h6 
              className="text-body-emphasis mb-3"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontSize: '0.875rem'
              }}
              variants={textVariants}
            >
              Yatırımcı İlişkileri
            </motion.h6>
            <motion.h1 
              className="text-body-emphasis display-3 fw-bold"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                fontSize: '3.5rem',
                lineHeight: '1.2',
                marginBottom: '1rem'
              }}
              variants={textVariants}
            >
              Duyuru ve Yayınlar
            </motion.h1>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container py-5">
        {/* Section Title */}
        <motion.div 
          className="mb-5 text-center"
          initial="hidden"
          animate="visible"
          variants={textVariants}
        >
          <h2 style={{
            fontSize: '2.5rem',
            fontFamily: "'Playfair Display', serif",
            fontWeight: 500,
            color: '#1f2937',
            marginBottom: '1rem'
          }}>
            Son Duyurular
          </h2>
          <motion.div 
            style={{
              width: '80px',
              height: '4px',
              backgroundColor: '#e3aba3',
              borderRadius: '2px',
              margin: '0 auto'
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          />
        </motion.div>

        <motion.div 
          className="row g-4"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Tabs Column */}
          <div className="col-lg-4">
            <div className="sticky-top" style={{ top: '2rem' }}>
              <h4 className="mb-4" style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                color: '#1f2937',
                fontSize: '1.25rem'
              }}>
                Duyuru Listesi
              </h4>
              <div className="d-flex flex-column gap-3">
                {tabs.map((tab, index) => (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveContent(tab.id)}
                    className="text-start border-0 p-0"
                    style={{
                      background: 'transparent'
                    }}
                    variants={tabVariants}
                    initial="hidden"
                    animate={activeContent === tab.id ? "active" : "visible"}
                    whileHover="hover"
                    transition={{ 
                      duration: 0.4, 
                      delay: index * 0.1 
                    }}
                  >
                    <div
                      style={{
                        padding: '1.5rem',
                        backgroundColor: activeContent === tab.id ? '#ffffff' : '#f8f9fa',
                        borderRadius: '16px',
                        border: activeContent === tab.id ? '2px solid #e3aba3' : '1px solid #e9ecef',
                        boxShadow: activeContent === tab.id ? '0 12px 40px rgba(227, 171, 163, 0.15)' : '0 4px 12px rgba(0,0,0,0.05)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <span style={{
                          fontSize: '0.75rem',
                          color: '#6b7280',
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 500,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em'
                        }}>
                          {tab.date}
                        </span>
                        <motion.div
                          style={{
                            width: '8px',
                            height: '8px',
                            backgroundColor: activeContent === tab.id ? '#e3aba3' : '#dee2e6',
                            borderRadius: '50%'
                          }}
                          animate={{
                            scale: activeContent === tab.id ? 1.5 : 1,
                            backgroundColor: activeContent === tab.id ? '#e3aba3' : '#dee2e6'
                          }}
                        />
                      </div>
                      <h6 style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 600,
                        color: activeContent === tab.id ? '#1f2937' : '#374151',
                        fontSize: '1rem',
                        lineHeight: '1.4',
                        margin: 0
                      }}>
                        {tab.label}
                      </h6>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="col-lg-8">
            <AnimatePresence mode="wait">
              {tabs.map(
                (tab) =>
                  activeContent === tab.id && (
                    <motion.div 
                      key={tab.id}
                      variants={contentVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '24px',
                        padding: '3rem',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
                        border: '1px solid rgba(0,0,0,0.05)'
                      }}
                    >
                      <motion.div
                        className="mb-3"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                        <span style={{
                          fontSize: '0.875rem',
                          color: '#e3aba3',
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em'
                        }}>
                          {tab.date}
                        </span>
                      </motion.div>
                      
                      <motion.h3
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontWeight: 600,
                          color: '#1f2937',
                          fontSize: '2rem',
                          lineHeight: '1.3',
                          marginBottom: '1.5rem'
                        }}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                      >
                        {tab.label}
                      </motion.h3>
                      
                      <motion.div 
                        style={{
                          width: '60px',
                          height: '3px',
                          backgroundColor: '#e3aba3',
                          borderRadius: '2px',
                          marginBottom: '2rem'
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: '60px' }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                      />
                      
                      <motion.p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 400,
                          color: '#4b5563',
                          fontSize: '1.125rem',
                          lineHeight: '1.7',
                          margin: 0
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                      >
                        {tab.content}
                      </motion.p>
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Related Section */}
      <motion.section 
        className="py-5"
        style={{
          backgroundColor: '#f8f9fa',
          marginTop: '5rem'
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <div className="container">
          <motion.div 
            className="mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 500,
              fontSize: '1.75rem',
              color: '#1f2937'
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            İlgili Sayfalar
          </motion.div>
          
          <motion.div 
            className="d-flex flex-wrap gap-3"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {[
              { href: "/hakkinda/biz-kimiz", text: "Biz Kimiz" },
              { href: "/yatirimci-iliskileri/kurumsal-yonetim", text: "Kurumsal Yönetim" },
              { href: "/surdurulebilirlik", text: "Sürdürülebilirlik" },
              { href: "/yatirimci-iliskileri/yatirimci-seti", text: "Yatırımcı Seti" },
              { href: "/yatirimci-iliskileri/iletisim", text: "İletişim" }
            ].map((item, index) => (
              <motion.a 
                key={index}
                className="text-decoration-none d-inline-flex align-items-center"
                href={item.href}
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#ffffff',
                  borderRadius: '25px',
                  color: '#1f2937',
                  fontWeight: '500',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  border: '1px solid rgba(0,0,0,0.05)',
                  fontFamily: "'Inter', sans-serif"
                }}
                variants={relatedButtonVariants}
                initial="rest"
                whileHover="hover"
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
            ))}
          </motion.div>
        </div>
      </motion.section>
      
      </div>
      <Footer />
    </div>
  );
};

export default AnnouncementsPage;