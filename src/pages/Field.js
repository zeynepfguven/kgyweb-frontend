import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Header from "../components/header";
import Footer from "../components/footer";

const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
if (!document.head.querySelector(`link[href="${fontLink.href}"]`)) {
  document.head.appendChild(fontLink);
}

const SectorsPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const videoRef = useRef(null);

  const categoryDetails = [
    {
      title: "Sektörler",
      description:
        "Ev dekorasyonundan kozmetiğe, tasarımdan yaşam alanlarına kadar geniş bir yelpazede faaliyet gösterdiğimiz ana sektörlerimizi keşfedin. Her sektörde yenilikçi çözümler ve kaliteli hizmetler sunuyoruz.",
      icon: "🏢",
      color: "from-gray-700 to-gray-900",
      items: [
        "Ev Dekorasyonu",
        "Kozmetik & Güzellik",
        "Tasarım Hizmetleri",
        "Yaşam Alanları",
      ],
    },
    {
      title: "Şirketler & Markalar",
      description:
        "Portföyümüzdeki güçlü markalar ve şirketlerle müşterilerimize değer katıyor, her alanda öncü çözümler geliştiriyoruz. Markalarımız sektörlerinde güven ve kalite standardı oluşturuyor.",
      icon: "🏆",
      color: "from-gray-800 to-black",
      items: [
        "Ana Markalarımız",
        "Yeni Girişimler",
        "Stratejik Yatırımlar",
        "Portföy Şirketleri",
      ],
    },
    {
      title: "Yabancı Ortaklar",
      description:
        "Uluslararası iş birliklerimiz ve stratejik ortaklıklarımızla global pazarlarda güçlü bir konuma sahip olmayı hedefliyoruz. Dünya standartlarında hizmet sunmak için küresel ağımızı genişletiyoruz.",
      icon: "🌍",
      color: "from-gray-600 to-gray-800",
      items: [
        "Avrupa Ortaklıkları",
        "Asya-Pasifik İş Birlikleri",
        "Amerika Bağlantıları",
        "Orta Doğu İlişkileri",
      ],
    },
  ];

  const businessStats = [
    { name: "Aktif Sektör Sayısı", value: "6+" },
    { name: "Toplam Marka Portföyü", value: "9+" },
    { name: "Uluslararası Ortak", value: "6+" },
    { name: "Faaliyet Ülkesi", value: "4+" },
  ];

  const sectorHighlights = [
    {
      name: "Ev Dekorasyonu",
      description: "Modern yaşam alanları için estetik çözümler",
      icon: "🏠",
    },
    {
      name: "Kozmetik & Güzellik",
      description: "Kişisel bakım ve güzellik ürünleri",
      icon: "💄",
    },
    {
      name: "Tasarım Hizmetleri",
      description: "Yaratıcı tasarım ve danışmanlık",
      icon: "🎨",
    },
    {
      name: "Girişim Yatırımları",
      description: "Yenilikçi startup'lara yatırım",
      icon: "🚀",
    },
    {
      name: "Yaşam Alanları",
      description: "Entegre yaşam çözümleri",
      icon: "🌟",
    },
    {
      name: "Kurumsal Çözümler",
      description: "B2B hizmetler ve danışmanlık",
      icon: "🏢",
    },
  ];

  const handleTabChange = (index) => {
    setIsAnimating(true);
    setActiveTab(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  useEffect(() => {
    const videoElement = videoRef.current;
    if (videoElement) {
      videoElement.play().catch((error) => {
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
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      y: 50,
      opacity: 0,
      scale: 0.95,
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const cardHoverVariants = {
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <Header />
      <motion.main initial="hidden" animate="visible" className="flex-grow">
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
            style={{ marginTop: "80px" }}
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
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  fontSize: "0.875rem",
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
                  fontSize: "3.5rem",
                  lineHeight: "1.2",
                  marginTop: "0.5rem",
                }}
              >
                Faaliyet Alanlarımız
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
            background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
          }}
        >
          <motion.div
            className="col-lg-8 mx-auto mt-4 py-4"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.7 }}
          >
            <p
              className="lead text-center"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                lineHeight: "1.7",
                fontSize: "1.125rem",
                color: "#6b7280",
              }}
            >
              Çok sektörlü yapımızla farklı alanlarda güçlü bir portföy
              oluşturmuş, her kategoride öncü markalar ve güvenilir
              ortaklıklarla büyümeye devam ediyoruz.
            </p>
          </motion.div>
          <motion.div
            className="my-4 line-vertical mx-auto"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          />
        </motion.div>

        {/* Interactive Categories Section */}
        <motion.section
          variants={containerVariants}
          className="py-20"
          style={{
            background: "#ffffff",
          }}
        >
          <div className="container mx-auto px-4">
            <motion.div variants={itemVariants} className="max-w-6xl mx-auto">
              <motion.div
                variants={itemVariants}
                className="flex mb-12 bg-white rounded-2xl p-2 shadow-lg border border-gray-100"
                style={{
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
                }}
              >
                {categoryDetails.map((category, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-1 py-4 px-6 text-center font-semibold transition-all duration-300 rounded-xl ${
                      activeTab === index
                        ? "text-white shadow-lg"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                    onClick={() => handleTabChange(index)}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      background:
                        activeTab === index
                          ? "linear-gradient(135deg, #C68D95 0%, #A67C87 100%)"
                          : "transparent",
                    }}
                  >
                    {category.title}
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
                  className="rounded-3xl p-10 bg-white shadow-xl border border-gray-100"
                  style={{
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
                  }}
                  variants={cardHoverVariants}
                  whileHover="hover"
                >
                  <div className="text-center mb-8">
                    <motion.div
                      initial={{ scale: 0, rotate: -10 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                        delay: 0.2,
                      }}
                      className="text-6xl mb-6 opacity-80"
                    >
                      {categoryDetails[activeTab].icon}
                    </motion.div>
                    <motion.h3
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-3xl font-bold text-gray-800 mb-6"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 600,
                      }}
                    >
                      {categoryDetails[activeTab].title}
                    </motion.h3>
                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 400,
                        lineHeight: "1.7",
                      }}
                    >
                      {categoryDetails[activeTab].description}
                    </motion.p>
                  </div>

                  {/* Category Items */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4"
                  >
                    {categoryDetails[activeTab].items.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 text-center shadow-sm border border-gray-200"
                      >
                        <span
                          className="text-sm font-medium text-gray-700"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 500,
                          }}
                        >
                          {item}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.section>

        {/* Business Statistics */}
        <motion.section
          variants={containerVariants}
          className="py-20"
          style={{
            background: "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)",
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
                fontWeight: 600,
              }}
            >
              İş Büyüklüğümüz
            </motion.h2>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto"
            >
              {businessStats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="text-center bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                  style={{
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    boxShadow: "0 10px 20px rgba(0, 0, 0, 0.1)",
                  }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, type: "spring" }}
                    className="text-4xl font-bold text-gray-800 mb-2"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      color: "#C68D95",
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <p
                    className="text-gray-600 font-medium"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                    }}
                  >
                    {stat.name}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* Sector Highlights */}
        <motion.section
          variants={containerVariants}
          className="py-20 text-gray-800"
          style={{
            background:
              "linear-gradient(135deg, rgba(198, 141, 149, 0.2) 0%, rgba(198, 141, 149, 0.1) 50%, rgba(255, 255, 255, 0.95) 100%)",
          }}
        >
          <div className="container mx-auto px-4 text-center">
            <motion.h2
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-4xl font-bold mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
              }}
            >
              Ana Sektörlerimiz
            </motion.h2>
            <motion.p
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto"
              style={{
                fontFamily: "'Inter', sans-serif",
                lineHeight: "1.6",
              }}
            >
              Her sektörde uzman ekiplerimiz ve yenilikçi yaklaşımlarımızla
              müşterilerimize en iyi hizmeti sunuyoruz.
            </motion.p>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
            />
            {sectorHighlights.map((sector, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                }}
                whileTap={{ scale: 0.95 }}
                className="p-6 bg-white/20 backdrop-blur-sm rounded-2xl transition-all duration-300 border border-white/30 hover:shadow-lg"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)",
                }}
              >
                <div className="text-4xl mb-4">{sector.icon}</div>
                <h3
                  className="text-xl font-semibold mb-3 text-gray-800"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  {sector.name}
                </h3>
                <p
                  className="text-gray-600 text-sm leading-relaxed"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {sector.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </motion.main>
      <Footer />
    </div>
  );
};

export default SectorsPage;
