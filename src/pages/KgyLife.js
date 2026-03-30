import React, { useEffect } from 'react';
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

function KgyLife() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Animasyon varyantları
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  const cardHoverVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0px 10px 20px rgba(0,0,0,0.15)",
      borderRadius: "16px",
      transition: { duration: 0.3 }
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

  // Updated color definitions - changed from #F8BBD9 to #C68D95
  const pastelPink = "#C68D95";
  const pastelPinkGradient = "linear-gradient(135deg, #C68D95 0%, #B67B88 100%)";

  return (
    <div style={{
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }}>
      <Header />
      
      {/* Hero Section - Updated to match brands page style */}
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
                fontSize: '0.875rem',
                color: '#6b7280'
              }}
            >
              Şirket Kültürü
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
              KGY'de Hayat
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
            KGY Holding'de çalışma hayatı, kariyer fırsatları ve yenilikçi şirket kültürümüz hakkında keşfe çıkın.
            Modern çalışma ortamımızda, değerlerimiz doğrultusunda geleceği birlikte inşa ediyoruz.
          </p>
        </motion.div>
        <motion.div 
          className="my-4 line-vertical mx-auto"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          style={{
            width: '2px',
            height: '60px',
            background: 'linear-gradient(180deg, transparent 0%, #C68D95 50%, transparent 100%)'
          }}
        ></motion.div>
      </motion.div>

      <div className="container py-5" style={{ backgroundColor: "#FFF" }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="row"
        >
          <div className="col-12 mb-5">
            <motion.h2 
              className="text-center mb-4"
              style={{ 
                color: "#1f2937",
                fontFamily: "'Playfair Display', serif",
                fontWeight: 500,
                fontSize: '2.5rem'
              }}
              variants={itemVariants}
            >
              Bizi Farklı Kılan Değerlerimiz
            </motion.h2>
            <motion.div 
              className="w-25 mx-auto mb-4" 
              style={{ height: "4px", background: pastelPink }}
              variants={itemVariants}
            ></motion.div>
          </div>

          <motion.div className="col-md-4 mb-4" variants={itemVariants}>
            <motion.div 
              className="card h-100 border-0 shadow-sm"
              style={{ borderRadius: "12px" }}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-img-container" style={{ overflow: "hidden", height: "220px", borderTopLeftRadius: "12px", borderTopRightRadius: "12px" }}>
                <motion.img 
                  src="/kgypics/kgymodern.jpeg" 
                  className="card-img-top" 
                  alt="KGY'de Çalışma Hayatı"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="card-body p-4">
                <h5 className="card-title fw-bold" style={{ color: pastelPink }}>Modern Çalışma Ortamı</h5>
                <p className="card-text" style={{ color: "#444" }}>KGY'de yenilikçi düşünceyi destekleyen, modern ve dinamik bir çalışma ortamında, geleceği şekillendiren projelerde yer alacaksınız.</p>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div className="col-md-4 mb-4" variants={itemVariants}>
            <motion.div 
              className="card h-100 border-0 shadow-sm"
              style={{ borderRadius: "12px" }}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-img-container" style={{ overflow: "hidden", height: "220px", borderTopLeftRadius: "12px", borderTopRightRadius: "12px" }}>
                <motion.img 
                  src="/kgypics/kgykariyer.jpeg" 
                  className="card-img-top" 
                  alt="Kariyer Gelişimi"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="card-body p-4">
                <h5 className="card-title fw-bold" style={{ color: pastelPink }}>Kariyer Gelişimi</h5>
                <p className="card-text" style={{ color: "#444" }}>Profesyonel gelişiminiz için sunduğumuz eğitim ve mentorluk programları ile kariyerinizde yükselme ve kendini geliştirme fırsatları sunuyoruz.</p>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div className="col-md-4 mb-4" variants={itemVariants}>
            <motion.div 
              className="card h-100 border-0 shadow-sm"
              style={{ borderRadius: "12px" }}
              whileHover={cardHoverVariants.hover}
            >
              <div className="card-img-container" style={{ overflow: "hidden", height: "220px", borderTopLeftRadius: "12px", borderTopRightRadius: "12px" }}>
                <motion.img 
                  src="/kgypics/kgyyenilik.jpeg" 
                  className="card-img-top" 
                  alt="Şirket Kültürü"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="card-body p-4">
                <h5 className="card-title fw-bold" style={{ color: pastelPink }}>Yenilikçi Şirket Kültürü</h5>
                <p className="card-text" style={{ color: "#444" }}>İşbirliği, yenilikçilik ve sürdürülebilirlik değerleri etrafında şekillenen şirket kültürümüz ile geleceğe birlikte yürüyoruz.</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="mt-5 pt-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="row align-items-center">
            <div className="col-lg-6">
              <motion.h2 
                className="mb-4"
                style={{ color: "#212529" }}
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                KGY'de Çalışan Deneyimi
              </motion.h2>
              <motion.div 
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <p className="lead" style={{ color: "#444" }}>KGY Holding'de çalışanlarımızın memnuniyeti ve gelişimi bizim için en önemli önceliklerden biridir.</p>
                <ul className="list-unstyled mt-4">
                  <motion.li 
                    className="mb-3 d-flex align-items-center"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-white p-2 rounded-circle me-3" style={{ backgroundColor: pastelPink }}>
                      <i className="fas fa-check"></i>
                    </span>
                    <span style={{ color: "#444" }}>Esnek çalışma saatleri ve uzaktan çalışma imkanı</span>
                  </motion.li>
                  <motion.li 
                    className="mb-3 d-flex align-items-center"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-white p-2 rounded-circle me-3" style={{ backgroundColor: pastelPink }}>
                      <i className="fas fa-check"></i>
                    </span>
                    <span style={{ color: "#444" }}>Sürekli eğitim ve gelişim programları</span>
                  </motion.li>
                  <motion.li 
                    className="mb-3 d-flex align-items-center"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-white p-2 rounded-circle me-3" style={{ backgroundColor: pastelPink }}>
                      <i className="fas fa-check"></i>
                    </span>
                    <span style={{ color: "#444" }}>Sağlık ve wellness programları</span>
                  </motion.li>
                  <motion.li 
                    className="mb-3 d-flex align-items-center"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-white p-2 rounded-circle me-3" style={{ backgroundColor: pastelPink }}>
                      <i className="fas fa-check"></i>
                    </span>
                    <span style={{ color: "#444" }}>Sosyal aktiviteler ve takım çalışması</span>
                  </motion.li>
                </ul>
              </motion.div>
            </div>
            <div className="col-lg-6">
              <motion.div 
                className="overflow-hidden shadow-lg"
                style={{ borderRadius: "16px" }}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img src="/kgypics/kgyortam.jpeg" className="img-fluid" alt="KGY Çalışma Ortamı" />
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="mt-5 pt-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center mb-5" style={{ color: "#212529" }}>Etkinliklerimiz</h2>
          <div className="row">
            <motion.div 
              className="col-md-6 mb-4"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <motion.div 
                className="card border-0 shadow-sm h-100"
                style={{ borderRadius: "16px" }}
                whileHover={{ y: -10, boxShadow: "0px 15px 25px rgba(0,0,0,0.1)", borderRadius: "20px" }}
                transition={{ duration: 0.3 }}
              >
                <div className="row g-0 h-100">
                  <div className="col-md-4">
                    <div className="h-100" style={{ overflow: "hidden", borderTopLeftRadius: "16px", borderBottomLeftRadius: "16px" }}>
                      <motion.img 
                        src="/kgypics/kgy-sosyal-sorumluluk.jpg" 
                        className="img-fluid h-100" 
                        style={{ objectFit: "cover" }}
                        alt="Sosyal Sorumluluk Projeleri"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                  <div className="col-md-8">
                    <div className="card-body">
                      <h5 className="card-title fw-bold" style={{ color: pastelPink }}>Sosyal Sorumluluk Projeleri</h5>
                      <p className="card-text" style={{ color: "#444" }}>KGY olarak topluma katkı sağlamak için yürüttüğümüz projeler ve etkinliklerle sürdürülebilir bir gelecek için çalışıyoruz.</p>
                      <motion.a 
                        href="#" 
                        className="btn btn-outline mt-3"
                        style={{ color: pastelPink, borderColor: pastelPink, borderRadius: "30px" }}
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(198, 141, 149, 0.1)" }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Daha Fazla Bilgi
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="col-md-6 mb-4"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.div 
                className="card border-0 shadow-sm h-100"
                style={{ borderRadius: "16px" }}
                whileHover={{ y: -10, boxShadow: "0px 15px 25px rgba(0,0,0,0.1)", borderRadius: "20px" }}
                transition={{ duration: 0.3 }}
              >
                <div className="row g-0 h-100">
                  <div className="col-md-4">
                    <div className="h-100" style={{ overflow: "hidden", borderTopLeftRadius: "16px", borderBottomLeftRadius: "16px" }}>
                      <motion.img 
                        src="/kgypics/kgyetkinlik.jpg" 
                        className="img-fluid h-100" 
                        style={{ objectFit: "cover" }}
                        alt="Şirket İçi Aktiviteler"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                  <div className="col-md-8">
                    <div className="card-body">
                      <h5 className="card-title fw-bold" style={{ color: pastelPink }}>Şirket İçi Aktiviteler</h5>
                      <p className="card-text" style={{ color: "#444" }}>Takım ruhunu güçlendiren ve motivasyonu artıran şirket içi etkinliklerimizle çalışanlarımızın iş-yaşam dengesini destekliyoruz.</p>
                      <motion.a 
                        href="#" 
                        className="btn btn-outline mt-3"
                        style={{ color: pastelPink, borderColor: pastelPink, borderRadius: "30px" }}
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(198, 141, 149, 0.1)" }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Etkinlikleri Keşfet
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}

export default KgyLife;