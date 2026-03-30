import React from "react";
import { motion } from "framer-motion";
import "./Pages.css";
import Header from "../components/header";
import Footer from "../components/footer";

// Google Fonts import
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;500;600;700&display=swap';
fontLink.rel = 'stylesheet';
if (!document.head.querySelector(`link[href*="Inter"]`)) {
  document.head.appendChild(fontLink);
}

const KGYPage = () => {
  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const fadeInRight = {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const staggerItem = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const scaleHover = {
    whileHover: { scale: 1.02, y: -2 },
    whileTap: { scale: 0.98 },
    transition: { type: "spring", stiffness: 400, damping: 25 }
  };

  const numberAnimation = {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { 
      type: "spring", 
      stiffness: 200, 
      damping: 15,
      delay: 0.5 
    }
  };

  const cardHover = {
    whileHover: { 
      y: -8,
      boxShadow: "0 20px 40px rgba(227, 171, 163, 0.2)",
      scale: 1.02
    },
    transition: { type: "spring", stiffness: 300, damping: 20 }
  };

  return (
    <div>
      <Header />
      
      {/* Hero Section */}
      <motion.div 
        className="bg-whykgy"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{ 
          marginTop: "80px",
          filter: "none"
        }}
      >
        <motion.div 
          className="p-5 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(245, 245, 245, 0.3) 0%, rgba(220, 220, 220, 0.4) 100%)",
            backdropFilter: "blur(5px)"
          }}
          {...fadeInUp}
        >
          <div className="container py-5">
            <motion.h6 
              className="text-body-emphasis mb-3"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: "500",
                letterSpacing: "2px",
                textTransform: "uppercase",
                fontSize: "0.85rem",
                color: "#6c5b5b"
              }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Yatırımcı İlişkileri
            </motion.h6>
            <motion.h1 
              className="text-body-emphasis"
              style={{ 
                fontFamily: "'Playfair Display', serif",
                fontWeight: "700",
                fontSize: "3.8rem",
                color: "#4a3b3b",
                textShadow: "0 2px 4px rgba(0,0,0,0.1)",
                letterSpacing: "-0.5px"
              }}
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Neden KGY?
            </motion.h1>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content Section */}
      <div className="container col-xl-10 col-xxl-8 px-4 py-5">
        <div className="row align-items-center g-lg-5 py-5">
          
          {/* Left Content */}
          <motion.div 
            className="col-lg-7 text-center gap-4 text-lg-start"
            {...fadeInLeft}
            viewport={{ once: true }}
            whileInView="animate"
          >
            <motion.h3 
              className="display-6 fw-bold lh-1 text-body-emphasis mb-4"
              style={{ 
                fontFamily: "'Playfair Display', serif",
                color: "#2c2c2c",
                lineHeight: "1.2",
                letterSpacing: "-0.5px"
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Güvenilir Yapı, Stratejik Büyüme, <br />
              <span style={{ color: "#e3aba3" }}>Sürdürülebilir Gelecek.</span>
            </motion.h3>
            
            <motion.p 
              className="col-lg-10 mb-4"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.1rem",
                lineHeight: "1.8",
                color: "#555",
                fontWeight: "400"
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              KGY Holding; çok sektörlü yapısı, güçlü marka portföyü ve
              sürdürülebilirlik odaklı büyüme stratejileriyle yatırımcılarına
              uzun vadeli değer sunar. Farklı sektörlerde faaliyet göstermemiz,
              yatırım risklerini dengelerken sürekli yenilik peşinde koşmamız
              ise rekabet avantajı sağlar.
            </motion.p>
            
            <motion.p 
              className="col-lg-10"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.1rem",
                lineHeight: "1.8",
                color: "#555",
                fontWeight: "500"
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              KGY Holding, bugünün ötesini düşünen, geleceğe hazırlanan bir
              vizyonla yatırımcısını ortak değil, <strong style={{ color: "#e3aba3" }}>değer ortağı</strong> olarak görür.
            </motion.p>
          </motion.div>
          
          {/* Right Content - Info Box */}
          <motion.div 
            className="col-lg-5 d-flex justify-content-end"
            {...fadeInRight}
            viewport={{ once: true }}
            whileInView="animate"
          >
            <motion.div
              className="p-5 shadow-lg w-100"
              style={{ 
                maxWidth: "420px",
                borderRadius: "20px",
                background: "linear-gradient(135deg, rgba(235, 217, 215, 0.4) 0%, rgba(227, 171, 163, 0.5) 100%)",
                border: "1px solid rgba(255,255,255,0.3)",
                backdropFilter: "blur(8px)"
              }}
              {...cardHover}
            >
              <motion.h4 
                className="fw-bold mb-4"
                style={{ 
                  fontFamily: "'Playfair Display', serif",
                  color: "#4a3b3b",
                  fontSize: "1.5rem",
                  letterSpacing: "-0.3px"
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                Neden yatırımcılar bizi tercih ediyor?
              </motion.h4>
              
              <motion.p 
                className="mb-4"
                style={{ 
                  fontFamily: "'Inter', sans-serif",
                  color: "#5a4a4a",
                  fontSize: "1rem",
                  lineHeight: "1.6",
                  fontWeight: "400"
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                Türkiye'nin en büyük holdingine yatırım yaparak güçlü finansal
                büyümenin bir parçası olun. Sınırlı kontenjanla yatırımcılara
                özel avantajlar!
              </motion.p>
              
              <motion.ul 
                className="mb-4"
                style={{ 
                  listStyle: "none",
                  padding: 0
                }}
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                {[
                  "Sektörel çeşitlilik ve güçlü segment yapısı",
                  "Ulusal ve uluslararası stratejik iş birlikleri",
                  "Şeffaf ve hesap verebilir yönetim anlayışı",
                  "Kârlılık ve büyüme odaklı yatırım politikası",
                  "Yenilikçi ve tasarıma dayalı marka üretim gücü"
                ].map((item, index) => (
                  <motion.li 
                    key={index} 
                    variants={staggerItem}
                    className="d-flex align-items-center mb-2"
                    style={{ 
                      fontFamily: "'Inter', sans-serif",
                      color: "#4a3b3b",
                      fontSize: "0.95rem",
                      fontWeight: "400"
                    }}
                  >
                    <span 
                      style={{ 
                        width: "6px",
                        height: "6px",
                        backgroundColor: "#fff",
                        borderRadius: "50%",
                        marginRight: "12px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                      }}
                    ></span>
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
              
              <motion.button 
                className="btn btn-lg w-100" 
                type="button"
                style={{ 
                  fontFamily: "'Inter', sans-serif",
                  borderRadius: "12px",
                  backgroundColor: "#4a3b3b",
                  border: "none",
                  color: "white",
                  fontWeight: "600",
                  padding: "12px 0",
                  boxShadow: "0 4px 15px rgba(74, 59, 59, 0.3)",
                  letterSpacing: "0.5px"
                }}
                {...scaleHover}
                whileHover={{ 
                  backgroundColor: "#3a2b2b",
                  boxShadow: "0 6px 20px rgba(74, 59, 59, 0.4)"
                }}
              >
                Detaylı Bilgi Al
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Statistics Section */}
        <motion.section 
          className="section value-info-section mt-5"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="container">
            <motion.div 
              className="text-center mb-5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 
                className="display-6 fw-bold"
                style={{ 
                  fontFamily: "'Playfair Display', serif",
                  color: "#2c2c2c",
                  marginBottom: "1rem",
                  letterSpacing: "-0.5px"
                }}
              >
                Rakamlarla <span style={{ color: "#e3aba3" }}>KGY</span>
              </h2>
              <p 
                style={{ 
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1.1rem",
                  color: "#666",
                  maxWidth: "600px",
                  margin: "0 auto",
                  fontWeight: "400"
                }}
              >
                Türkiye ekonomisindeki güçlü konumumuzu gösteren temel göstergeler
              </p>
            </motion.div>

            <div className="row justify-content-center">
              <div className="col-lg-10">
                <motion.div 
                  className="row section-wrapper"
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                >
                  <motion.div 
                    className="col-lg-4 col-md-6 col-12 mb-4"
                    variants={staggerItem}
                  >
                    <motion.div 
                      className="section-item d-flex flex-column align-items-center text-center h-100"
                      style={{ 
                        padding: "30px 20px",
                        background: "linear-gradient(135deg, rgba(235, 217, 215, 0.4) 0%, rgba(227, 171, 163, 0.5) 100%)",
                        borderRadius: "20px",
                        border: "1px solid rgba(255,255,255,0.3)",
                        boxShadow: "0 10px 30px rgba(227, 171, 163, 0.15)",
                        backdropFilter: "blur(8px)"
                      }}
                      {...cardHover}
                    >
                      <h3 
                        className="title mb-3"
                        style={{ 
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "1.1rem",
                          fontWeight: "600",
                          color: "#4a3b3b",
                          lineHeight: "1.4",
                          letterSpacing: "0.2px"
                        }}
                      >
                        Kombine Gelirler / GSYH
                      </h3>
                      <motion.span 
                        className="value"
                        style={{ 
                          fontSize: "3rem",
                          fontWeight: "700",
                          color: "#4a3b3b",
                          textShadow: "0 2px 4px rgba(0,0,0,0.1)"
                        }}
                        {...numberAnimation}
                      >
                        ~%7
                      </motion.span>
                    </motion.div>
                  </motion.div>

                  <motion.div 
                    className="col-lg-4 col-md-6 col-12 mb-4"
                    variants={staggerItem}
                  >
                    <motion.div 
                      className="section-item d-flex flex-column align-items-center text-center h-100"
                      style={{ 
                        padding: "30px 20px",
                        background: "linear-gradient(135deg, rgba(235, 217, 215, 0.4) 0%, rgba(227, 171, 163, 0.5) 100%)",
                        borderRadius: "20px",
                        border: "1px solid rgba(255,255,255,0.3)",
                        boxShadow: "0 10px 30px rgba(227, 171, 163, 0.15)",
                        backdropFilter: "blur(8px)"
                      }}
                      {...cardHover}
                    >
                      <h3 
                        className="title mb-3"
                        style={{ 
                          fontSize: "1.1rem",
                          fontWeight: "600",
                          color: "#4a3b3b",
                          lineHeight: "1.4"
                        }}
                      >
                        Türkiye İhracatındaki Pay
                      </h3>
                      <motion.span 
                        className="value"
                        style={{ 
                          fontSize: "3rem",
                          fontWeight: "700",
                          color: "#4a3b3b",
                          textShadow: "0 2px 4px rgba(0,0,0,0.1)"
                        }}
                        {...numberAnimation}
                        transition={{ ...numberAnimation.transition, delay: 0.7 }}
                      >
                        ~%7
                      </motion.span>
                    </motion.div>
                  </motion.div>

                  <motion.div 
                    className="col-lg-4 col-md-6 col-12 mb-4"
                    variants={staggerItem}
                  >
                    <motion.div 
                      className="section-item d-flex flex-column align-items-center text-center h-100"
                      style={{ 
                        padding: "30px 20px",
                        background: "linear-gradient(135deg, rgba(235, 217, 215, 0.4) 0%, rgba(227, 171, 163, 0.5) 100%)",
                        borderRadius: "20px",
                        border: "1px solid rgba(255,255,255,0.3)",
                        boxShadow: "0 10px 30px rgba(227, 171, 163, 0.15)",
                        backdropFilter: "blur(8px)"
                      }}
                      {...cardHover}
                    >
                      <h3 
                        className="title mb-3"
                        style={{ 
                          fontSize: "1.1rem",
                          fontWeight: "600",
                          color: "#4a3b3b",
                          lineHeight: "1.4",
                          textAlign: "center"
                        }}
                      >
                        Borsa İstanbul 100 Endeksi'nde Toplam Piyasa Değeri
                      </h3>
                      <motion.span 
                        className="value mb-2"
                        style={{ 
                          fontSize: "3rem",
                          fontWeight: "700",
                          color: "#4a3b3b",
                          textShadow: "0 2px 4px rgba(0,0,0,0.1)"
                        }}
                        {...numberAnimation}
                        transition={{ ...numberAnimation.transition, delay: 0.9 }}
                      >
                        ~%19
                      </motion.span>
                      <div 
                        className="market-info-text"
                        style={{ 
                          fontSize: "0.85rem",
                          color: "#5a4a4a",
                          fontWeight: "500"
                        }}
                      >
                        2024 yıl sonu itibarıyladır.
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>
      </div>

      {/* Carousel Section */}
      <motion.div
        className="container-fluid px-4 mb-5"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.div
          id="carouselExample"
          className="carousel slide"
          style={{ 
            width: "100%", 
            height: "500px", 
            overflow: "hidden",
            borderRadius: "25px",
            boxShadow: "0 20px 60px rgba(227, 171, 163, 0.2)"
          }}
        >
          <div className="carousel-inner" style={{ height: "100%", borderRadius: "25px" }}>
            {[11, 12, 13, 14, 15, 16].map((num, index) => (
              <div 
                key={num}
                className={`carousel-item ${index === 0 ? 'active' : ''}`} 
                style={{ height: "100%" }}
              >
                <motion.img
                  src={`/kgypics/kgy${num}.png`}
                  className="d-block w-100 h-100 object-fit-cover"
                  alt={`KGY Image ${num}`}
                  style={{ borderRadius: "25px" }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            ))}
          </div>

          <motion.button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="prev"
            style={{
              backgroundColor: "rgba(74, 59, 59, 0.7)",
              borderRadius: "50%",
              width: "50px",
              height: "50px",
              left: "20px"
            }}
            whileHover={{ 
              scale: 1.1,
              backgroundColor: "rgba(74, 59, 59, 0.9)"
            }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </motion.button>
          
          <motion.button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="next"
            style={{
              backgroundColor: "rgba(74, 59, 59, 0.7)",
              borderRadius: "50%",
              width: "50px",
              height: "50px",
              right: "20px"
            }}
            whileHover={{ 
              scale: 1.1,
              backgroundColor: "rgba(74, 59, 59, 0.9)"
            }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </motion.button>
        </motion.div>
      </motion.div>

      <Footer />
    </div>
  );
};

export default KGYPage;