import React, { useState, useRef, useEffect } from "react";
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

const SectorsPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const videoRef = useRef(null);

  const companyDetails = [
    {
      title: "Vizyon",
      description: "Yaşam alanlarına değer katan markalarımızla sektörlerinde yeni standartlar belirleyen, sürdürülebilir ve yenilikçi çözümlerle müşterilerimizin beklentilerini aşan, öncü bir yatırım grubu olmak.",
      icon: "🌟",
      color: "from-gray-700 to-gray-900"
    },
    {
      title: "Misyon",
      description: "Ev dekorasyonundan kozmetiğe, tasarımdan girişim yatırımına kadar geniş bir yelpazede, estetik, kalite ve işlevselliği merkeze alan projelerle hem bireylere hem kurumlara değer sunmak.",
      icon: "🚀",
      color: "from-gray-800 to-black"
    },
    {
      title: "Değerlerimiz",
      description: "Sürdürülebilirlik, yenilikçilik, estetik, kalite ve müşteri memnuniyeti odaklı yaklaşımımızla, tüm markalarımızda güven ve özgünlük ilkelerini temel alarak çalışmak.",
      icon: "❤️",
      color: "from-gray-600 to-gray-800"
    }
  ];

  const skills = [
    { name: "Yatırım Yönetimi", level: 95 },
    { name: "Marka Geliştirme", level: 90 },
    { name: "Tasarım & Estetik", level: 93 },
    { name: "Müşteri Deneyimi", level: 98 }
  ];

  const handleTabChange = (index) => {
    setIsAnimating(true);
    setActiveTab(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  useEffect(() => {
    const videoElement = videoRef.current;
    if (videoElement) {
      videoElement.play().catch(error => {
        console.log("Video autoplay was prevented:", error);
      });
    }
  }, []);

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
    hidden: { 
      y: 50, 
      opacity: 0,
      scale: 0.95
    },
    visible: { 
      y: 0, 
      opacity: 1,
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

  return (
    <div 
      className="min-h-screen flex flex-col"
      style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
      }}
    >
      <Header />
      
      <motion.main 
        initial="hidden"
        animate="visible"
        className="flex-grow"
      >
        {/* Hero Section with consistent styling */}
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
                KGY Holding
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
                Yaşam Alanlarına Değer Katıyoruz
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
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
          }}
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
              KGY Holding olarak, çok sektörlü yapımızla müşterilerimize sadece ürün değil; tarz, deneyim ve güven sunuyoruz.
            </p>
          </motion.div>
          <motion.div 
            className="my-4 line-vertical mx-auto"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          ></motion.div>
        </motion.div>

        {/* Interactive About Us Section with modern cards */}
        <motion.section 
          variants={containerVariants}
          className="py-20"
          style={{
            background: '#ffffff'
          }}
        >
          <div className="container mx-auto px-4">
            <motion.div variants={itemVariants} className="max-w-6xl mx-auto">
              <motion.div 
                variants={itemVariants}
                className="flex mb-12 bg-white rounded-2xl p-2 shadow-lg border border-gray-100"
                style={{
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
                }}
              >
                {companyDetails.map((detail, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-1 py-4 px-6 text-center font-semibold transition-all duration-300 rounded-xl ${
                      activeTab === index 
                        ? 'text-white shadow-lg' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                    onClick={() => handleTabChange(index)}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      background: activeTab === index 
                        ? 'linear-gradient(135deg, #C68D95 0%, #A67C87 100%)' 
                        : 'transparent'
                    }}
                  >
                    {detail.title}
                  </motion.button>
                ))}
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="text-center rounded-3xl p-10 bg-white shadow-xl border border-gray-100"
                  style={{
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
                  }}
                  variants={cardHoverVariants}
                  whileHover="hover"
                >
                  <motion.div 
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 260, 
                      damping: 20,
                      delay: 0.2
                    }}
                    className="text-6xl mb-6 opacity-80"
                  >
                    {companyDetails[activeTab].icon}
                  </motion.div>
                  <motion.h3 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl font-bold text-gray-800 mb-6"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 600
                    }}
                  >
                    {companyDetails[activeTab].title}
                  </motion.h3>
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      lineHeight: '1.7'
                    }}
                  >
                    {companyDetails[activeTab].description}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.section>

        {/* Skills Section with modern styling */}
        <motion.section 
          variants={containerVariants}
          className="py-20"
          style={{
            background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)'
          }}
        >
          <div className="container mx-auto px-4">
            <motion.h2 
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-4xl font-semibold text-center mb-12 text-gray-800"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600
              }}
            >
              Uzmanlık Alanlarımız
            </motion.h2>
            <motion.div 
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="max-w-4xl mx-auto space-y-8 bg-white rounded-3xl p-10 shadow-xl border border-gray-100"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
              }}
            >
              {skills.map((skill, index) => (
                <motion.div 
                  key={index} 
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="w-full"
                >
                  <div className="flex justify-between mb-3">
                    <span 
                      className="text-gray-700 font-medium text-lg"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 500
                      }}
                    >
                      {skill.name}
                    </span>
                    <span 
                      className="text-gray-700 font-bold text-lg"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 600
                      }}
                    >
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ 
                        duration: 1.5, 
                        ease: "easeInOut",
                        delay: index * 0.2
                      }}
                      className="h-4 rounded-full shadow-sm"
                      style={{
                        background: 'linear-gradient(90deg, #6b7280 0%, #C68D95 100%)'
                      }}
                    ></motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* Sectors Section with modern cards */}
        <motion.section 
          variants={containerVariants}
          className="py-20 text-gray-800"
          style={{
            background: 'linear-gradient(135deg, rgba(198, 141, 149, 0.2) 0%, rgba(198, 141, 149, 0.1) 50%, rgba(255, 255, 255, 0.95) 100%)'
          }}
        >
          <div className="container mx-auto px-4 text-center">
            <motion.h2 
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-4xl font-bold mb-12"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600
              }}
            >
              Faaliyet Alanlarımız
            </motion.h2>
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
            >
              {['Ev Dekorasyonu', 'Kozmetik', 'Tasarım', 'Girişim Yatırımları', 'Yaşam Alanları', 'Kurumsal Çözümler'].map((value, index) => (
                <motion.div 
                  key={index}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: 'rgba(255,255,255,0.15)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-4 bg-white/10 backdrop-blur-sm rounded-2xl transition-all duration-300 border border-white/20"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)'
                  }}
                >
                  <span 
                    className="text-lg font-medium"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500
                    }}
                  >
                    {value}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>
      </motion.main>

      <Footer />
    </div>
  );
};

export default SectorsPage;