import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from "../components/header";
import Footer from "../components/footer";
import { getData } from '../api/api';

function Tarihce() {
  const [activeYear, setActiveYear] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [timelineData, setTimelineData] = useState([]);

  const detailMap = {
  "2015": "KGY Design markamız ile ev dekorasyon ürünleri alanında yolculuğumuza başladık. İlk koleksiyonumuz, yerel zanaatkarlarla iş birliği yaparak oluşturduğumuz özgün tasarımlardan oluşuyordu.",
  "2017": "Ürün yelpazemizi mutfak aksesuarları, tekstil ürünleri ve dekoratif objelerle genişlettik. E-ticaret platformumuzu hayata geçirdik ve online satışlarımız toplam ciromuzun %40'ına ulaştı.",
  "2019": "Sürdürülebilir ve fonksiyonel mobilya tasarımlarıyla KGY Living markamızı lanse ettik. İstanbul'da ilk showroom'umuzu açarak müşterilerimize fiziksel deneyim alanı sunduk.",
  "2020": "Pandemi döneminde KGY Care ile doğal içerikli kişisel bakım ürünleri ve KGY Essence ile yaşam kokuları markalarımızı hayata geçirdik. Sürdürülebilir ambalaj ve etik üretim prensiplerimizle sektörde fark yarattık.",
  "2022": "KGY Studio markamızla yaratıcı tasarım ve marka danışmanlığı hizmetlerimizi profesyonel bir yapıya kavuşturduk. İlk yılımızda 15 farklı markaya danışmanlık hizmeti sunduk.",
  "2023": "KGY Ventures'ı kurarak yaratıcı endüstriler alanında faaliyet gösteren yenilikçi girişimlere yatırım yapmaya başladık. İlk yılında 5 farklı start-up'a toplam 2 milyon dolar yatırım yaptık.",
  "2025": "Büyüyen marka portföyümüzü daha etkin yönetmek amacıyla KGY Holding Company'yi kurduk. Merkez ofisimizi İstanbul'da modern ve çevre dostu bir komplekse taşıdık."
};


  useEffect(() => {
    getData("CompanyHistory")
      .then((res) => {
        const mapped = res.map((item, index) => ({
          ...item,
          color: index % 2 === 0 ? "bg-gray-800" : "bg-pink-custom",
          details: detailMap[item.year] || ""
        }));
        setTimelineData(mapped);
      })
      .catch((err) => console.error("Veri alınamadı", err));
  }, []);

  const getTimelinePointColor = (item) => {
    return (activeYear === item.year || selectedEvent === item.year) ? item.color : "bg-gray-400";
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-100 pt-24 pb-16">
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
            style={{ marginTop: '10px' }}
          >
            <div className="container py-5">
              <motion.h6 
                className="text-body-emphasis mb-2"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  fontSize: '0.875rem'
                }}
              >
                Kurumsal Kimlik
              </motion.h6>
              <motion.h1 
                className="text-body-emphasis"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 600,
                  fontSize: '3.5rem',
                  lineHeight: '1.2',
                  marginTop: '0.5rem'
                }}
              >
                Tarihçe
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
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <p className="lead text-center" style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              lineHeight: '1.7',
              fontSize: '1.125rem',
              color: '#6b7280'
            }}>
              2015'ten günümüze kadar süregelen başarı yolculuğumuz ve kilometre taşlarımız. 
              KGY Holding'in büyüme hikayesi ve gelişim sürecindeki önemli anlar.
            </p>
          </motion.div>
          
          <motion.div 
            className="my-4 line-vertical mx-auto"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            style={{ width: '2px', height: '40px', backgroundColor: '#e5e7eb', margin: '2rem auto' }}
          ></motion.div>
        </motion.div>

        {/* Timeline */}
        <div className="container mx-auto px-4">
          <div className="timeline-start"></div>
          <div className="relative">
            <motion.div 
              className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-300"
              initial={{ height: 0 }}
              animate={{ height: "100%" }}
              transition={{ delay: 0.5, duration: 1.5 }}
            />
            
            {timelineData.map((item, index) => (
              <motion.div 
                key={item.year}
                className="mb-16 relative z-10"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.3 }}
                onHoverStart={() => setActiveYear(item.year)}
                onHoverEnd={() => setActiveYear(null)}
              >
                <div className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className="w-1/2 flex justify-center">
                    <div className="flex flex-col items-center">
                      <motion.div 
                        className={`w-10 h-10 rounded-full ${getTimelinePointColor(item)} z-10 flex items-center justify-center cursor-pointer`}
                        animate={{ scale: activeYear === item.year || selectedEvent === item.year ? 1.3 : 1 }}
                        whileHover={{ scale: 1.2 }}
                        onClick={() => setSelectedEvent(selectedEvent === item.year ? null : item.year)}
                      >
                        <div className="w-3 h-3 bg-white rounded-full" />
                      </motion.div>
                      <div className="text-2xl font-bold mt-2 text-gray-800">{item.year}</div>
                    </div>
                  </div>

                  <div className="w-1/2 px-6">
                    <motion.div 
                      className="bg-white p-6 rounded-lg shadow-lg cursor-pointer"
                      whileHover={{ y: -5 }}
                      onClick={() => setSelectedEvent(selectedEvent === item.year ? null : item.year)}
                    >
                      <div className={`w-16 h-1 ${item.color} mb-4`} />
                      <h3 className="text-xl font-bold mb-2 text-gray-800">{item.title}</h3>
                      <p className="text-gray-600 mb-4">{item.description}</p>

                      <div className="flex items-center font-medium" style={{ color: '#C68D95' }}>
                        <span>Detayları Gör</span>
                        <svg className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" />
                        </svg>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div 
              className="bg-white rounded-lg w-full max-w-3xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const event = timelineData.find(item => item.year === selectedEvent);
                return (
                  <>
                    <div className={`${event.color} h-2 w-full`} />
                    <div className="p-8">
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <h2 className="text-3xl font-bold text-gray-900">{event.title}</h2>
                          <div className="text-xl font-medium" style={{ color: '#C68D95' }}>{selectedEvent}</div>
                        </div>
                        <button 
                          className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
                          onClick={() => setSelectedEvent(null)}
                        >
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>

                      <p className="text-gray-600 mb-6 text-lg leading-relaxed">{event.details}</p>

                      <div className="flex justify-end">
                        <button 
                          className="px-6 py-2 text-white rounded-lg hover:opacity-90"
                          style={{ backgroundColor: '#C68D95' }}
                          onClick={() => setSelectedEvent(null)}
                        >
                          Kapat
                        </button>
                      </div>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />

      <style jsx>{`
        .bg-pink-custom {
          background-color: #C68D95;
        }
      `}</style>
    </>
  );
}

export default Tarihce;
