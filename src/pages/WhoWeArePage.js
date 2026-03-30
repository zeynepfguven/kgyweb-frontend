import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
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

const WhoWeArePage = () => {
  const [aboutData, setAboutData] = useState([]);

  useEffect(() => {
    getData("AboutUs")
      .then(setAboutData)
      .catch(err => console.error("API Hatası:", err));
  }, []);

  const bizKimiz = aboutData.find(x => x.title === "Biz Kimiz?") || {};
  const sirketHakkinda = aboutData.find(x => x.title === "Şirketimiz Hakkında") || {};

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
      y: -10,
      scale: 1.02,
      boxShadow: "0 16px 40px rgba(213, 171, 178, 0.2)",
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

  const BrandCard = ({ brand, index }) => (
    <motion.div 
      className="col-md-4 mb-4" 
      variants={cardVariants}
      style={{ padding: '12px' }}
    >
      <motion.div 
        className="position-relative overflow-hidden h-100"
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 4px 24px rgba(213, 171, 178, 0.12)',
          border: '1px solid rgba(213, 171, 178, 0.2)',
          minHeight: '320px',
          cursor: 'pointer'
        }}
        whileHover="hover"
        variants={cardVariants}
      >
        {/* Gradient Header */}
        <div 
          style={{
            height: '120px',
            background: `linear-gradient(135deg, ${brand.gradient.from}, ${brand.gradient.to})`,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {/* Icon */}
          <motion.div 
            style={{
              width: '64px',
              height: '64px',
              backgroundColor: 'rgba(255, 255, 255, 0.25)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.3)'
            }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span style={{ 
              fontSize: '24px', 
              color: 'white',
              fontWeight: 'bold'
            }}>
              {brand.icon}
            </span>
          </motion.div>
          
          {/* Decorative Pattern */}
          <div 
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '80px',
              height: '80px',
              background: 'radial-gradient(circle, rgba(255,255,255,0.1) 2px, transparent 2px)',
              backgroundSize: '12px 12px',
              opacity: 0.7
            }}
          ></div>
        </div>

        {/* Content */}
        <div className="p-4" style={{ minHeight: '200px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1 }}>
            <h3 className="fw-bold mb-3" style={{ 
              fontSize: '1.5rem', 
              color: '#1f2937',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              letterSpacing: '-0.025em',
              lineHeight: '1.3'
            }}>
              {brand.name}
            </h3>
            <p className="mb-3" style={{ 
              color: '#6b7280', 
              fontSize: '1rem',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              lineHeight: '1.6'
            }}>
              {brand.description}
            </p>
            <p style={{ 
              color: '#9ca3af', 
              fontSize: '0.875rem',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              lineHeight: '1.5',
              fontStyle: 'italic'
            }}>
              {brand.detail}
            </p>
          </div>
          
          {/* Bottom Action Area */}
          <div className="d-flex align-items-center justify-content-between mt-3">
            <motion.div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#D5ABB2',
                fontSize: '0.875rem',
                fontWeight: 500
              }}
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <span>Keşfet</span>
              <motion.span 
                style={{ fontSize: '16px' }}
                animate={{ x: [0, 3, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                →
              </motion.span>
            </motion.div>
            
            <div 
              style={{
                width: '40px',
                height: '3px',
                background: `linear-gradient(135deg, ${brand.gradient.from}, ${brand.gradient.to})`,
                borderRadius: '50px'
              }}
            ></div>
          </div>
        </div>

        {/* Hover Overlay */}
        <motion.div 
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(135deg, ${brand.gradient.from}15, ${brand.gradient.to}15)`,
            opacity: 0,
            borderRadius: '24px'
          }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        ></motion.div>
      </motion.div>
    </motion.div>
  );

  const brands = [
    {
      name: "KGY Design",
      description: "Home & Decor",
      detail: "Modern yaşam alanları için estetik çözümler",
      icon: "🏠",
      gradient: { from: "#D5ABB2", to: "#B8939D" }
    },
    {
      name: "KGY Living",
      description: "Interiors & Furniture",
      detail: "Fonksiyonel ve şık mobilya koleksiyonları",
      icon: "🛋️",
      gradient: { from: "#B8939D", to: "#9A7B85" }
    },
    {
      name: "KGY Care",
      description: "Beauty & Wellness",
      detail: "Kişisel bakım ve sağlık ürünleri",
      icon: "✨",
      gradient: { from: "#C8A8AF", to: "#D5ABB2" }
    },
    {
      name: "KGY Essence",
      description: "Scents & Atmosphere",
      detail: "Premium parfüm ve koku koleksiyonları",
      icon: "🌸",
      gradient: { from: "#E2C5CB", to: "#D5ABB2" }
    },
    {
      name: "KGY Studio",
      description: "Design & Branding",
      detail: "Yaratıcı tasarım ve marka danışmanlığı",
      icon: "🎨",
      gradient: { from: "#D5ABB2", to: "#C8A8AF" }
    },
    {
      name: "KGY Ventures",
      description: "Investment & Innovation",
      detail: "Gelecek odaklı yatırım ve inovasyon",
      icon: "🚀",
      gradient: { from: "#B8939D", to: "#A67D87" }
    }
  ];

  return (
    <div style={{
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      backgroundColor: '#fafbfc', 
      minHeight: '100vh'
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
          style={{ marginTop: '80px' }}
        >
          <div className="container py-5">
            <motion.h6 
              className="text-body-emphasis mb-2"
              variants={textVariants}
              initial="hidden"
              animate="visible"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                fontSize: '0.875rem',
                color: '#D5ABB2'
              }}
            >
              Hakkımızda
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
                marginTop: '0.5rem',
                color: '#1f2937'
              }}
            >
              {bizKimiz.title || "Biz Kimiz?"}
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
           {(bizKimiz.content || "").split("\n\n").map((p, i) => (
           <p key={i} className="lead text-center" style={{
           fontFamily: "'Inter', sans-serif",
           fontWeight: 400,
           lineHeight: '1.7',
           fontSize: '1.125rem',
           color: '#6b7280',
           marginBottom: '1.5rem'
           }}>
          {p}
          </p>
          ))}
        </motion.div>
        <motion.div 
          className="my-4 line-vertical mx-auto"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          style={{
            width: '3px',
            height: '50px',
            backgroundColor: '#D5ABB2',
            margin: '2rem auto',
            borderRadius: '50px'
          }}
        ></motion.div>
      </motion.div>

      {/* Company Overview */}
      <motion.div 
        className="py-5"
        style={{ backgroundColor: '#ffffff' }}
        initial="hidden"
        animate="visible"
        variants={textVariants}
      >
        <div className="container py-4">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <motion.div 
                variants={textVariants}
                className="pe-lg-5"
              >
                <h2 className="mb-4" style={{ 
                  color: '#1f2937', 
                  fontSize: '2.5rem',
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 500,
                  letterSpacing: '-0.02em'
                }}>
                {sirketHakkinda.title || "Şirketimiz Hakkında"}
                </h2>
                <div style={{ marginBottom: '1.5rem' }}>
                 {(sirketHakkinda.content || "").split("\n\n").map((p, i) => (
               <p key={i} style={{
               fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                lineHeight: '1.7',
               fontSize: '1.1rem',
                 color: '#6b7280',
                  marginBottom: '1.5rem'
              }}>
              {p}
              </p>
              ))}
              </div>
                <div 
                  style={{
                    width: '100px',
                    height: '4px',
                    backgroundColor: '#D5ABB2',
                    borderRadius: '2px'
                  }}
                ></div>
              </motion.div>
            </div>
            <div className="col-lg-6">
              <motion.div 
                className="position-relative"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '60px', // Made more rounded
                    boxShadow: '0 20px 50px rgba(213, 171, 178, 0.2)',
                    overflow: 'hidden'
                  }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="KGY Holding" 
                    style={{
                      width: '100%',
                      height: '400px',
                      objectFit: 'cover'
                    }}
                  />
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(213, 171, 178, 0.3), transparent)'
                    }}
                  ></motion.div>
                </motion.div>
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6, type: "spring" }}
                  viewport={{ once: true }}
                  style={{
                    position: 'absolute',
                    bottom: '-24px',
                    right: '-24px',
                    width: '96px',
                    height: '96px',
                    backgroundColor: '#D5ABB2',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    boxShadow: '0 12px 24px rgba(213, 171, 178, 0.4)',
                    fontFamily: "'Inter', sans-serif"
                  }}
                >
                  <span style={{ fontSize: '1rem', textAlign: 'center' }}>KGY</span>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Brands Section */}
      <motion.div 
        className="py-5"
        style={{ backgroundColor: '#fafbfc' }}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="container py-4">
          <div className="text-center mb-5">
            <motion.h2 
              variants={textVariants}
              style={{ 
                color: '#1f2937', 
                fontSize: '2.5rem',
                fontFamily: "'Playfair Display', serif",
                fontWeight: 500,
                letterSpacing: '-0.02em',
                marginBottom: '1rem'
              }}
            >
              Markalarımız
            </motion.h2>
            <motion.p 
              variants={textVariants}
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                lineHeight: '1.7',
                fontSize: '1.125rem',
                color: '#6b7280',
                maxWidth: '800px',
                margin: '0 auto'
              }}
            >
              KGY Holding, bugün itibarıyla 6 farklı sektörde, güçlü markalarıyla faaliyet göstermektedir
            </motion.p>
            <motion.div 
              style={{
                width: '120px',
                height: '6px',
                backgroundColor: '#D5ABB2',
                borderRadius: '3px',
                margin: '2rem auto'
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            ></motion.div>
          </div>

          {/* First Row */}
          <motion.div 
            className="row mb-4"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {brands.slice(0, 3).map((brand, index) => (
              <BrandCard key={index} brand={brand} index={index} />
            ))}
          </motion.div>

          {/* Second Row */}
          <motion.div 
            className="row mb-4"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {brands.slice(3, 6).map((brand, index) => (
              <BrandCard key={index + 3} brand={brand} index={index} />
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div 
        className="py-5 position-relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
          color: '#1f2937'
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Dotted Background Pattern */}
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'radial-gradient(circle, #D5ABB2 2px, transparent 2px)',
            backgroundSize: '40px 40px',
            opacity: 0.4
          }}
        ></div>
        
        {/* Animated background circles */}
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.05, 0.15, 0.05]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 8,
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '256px',
            height: '256px',
            borderRadius: '50%',
            backgroundColor: '#D5ABB2',
            opacity: 0.1,
            filter: 'blur(48px)',
            transform: 'translate(-30%, -30%)'
          }}
        ></motion.div>
        
        <motion.div 
          animate={{ 
            y: [0, 30, 0],
            opacity: [0.05, 0.12, 0.05]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 10,
            delay: 1
          }}
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: '320px',
            height: '320px',
            borderRadius: '50%',
            backgroundColor: '#D5ABB2',
            opacity: 0.1,
            filter: 'blur(48px)',
            transform: 'translate(40%, 40%)'
          }}
        ></motion.div>
        
        <div className="container text-center position-relative" style={{ zIndex: 10 }}>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{
              fontSize: '2.5rem',
              fontFamily: "'Playfair Display', serif",
              fontWeight: 600,
              marginBottom: '1.5rem',
              color: '#1f2937'
            }}
          >
            Geleceği Birlikte İnşa Ediyoruz
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            style={{
              fontSize: '1.25rem',
              color: '#4b5563',
              maxWidth: '800px',
              margin: '0 auto 2.5rem',
              fontFamily: "'Inter', sans-serif",
              lineHeight: '1.7'
            }}
          >
            Her biri kendi alanında uzmanlaşmış markalarımızla, modern yaşamın ihtiyaçlarına çözüm sunarken, 
            geleceği şekillendirecek fikir ve yatırımlara öncülük ediyoruz.
          </motion.p>
          <div 
            style={{
              width: '150px',
              height: '6px',
              backgroundColor: '#D5ABB2',
              borderRadius: '50px',
              margin: '0 auto'
            }}
          ></div>
        </div>
      </motion.div>

      <Footer />
    </div>
  );
};

export default WhoWeArePage;