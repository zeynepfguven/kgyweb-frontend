import React, { useState, useEffect } from 'react';
import { ChevronRight, Award, Book, Briefcase, Calendar, Users, TrendingUp, Palette, Cog, DollarSign } from 'lucide-react';
import { motion } from "framer-motion";
import Header from "../components/header";
import Footer from "../components/footer";
import { getBoardMembers } from '../api/api';

const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap';
fontLink.rel = 'stylesheet';
if (!document.head.querySelector(`link[href="${fontLink.href}"]`)) {
  document.head.appendChild(fontLink);
}

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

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
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const detayBilgileri = {
  3: {
    egitim: "Doğuş Üniversitesi, Bilgisayar Mühendisliği",
    uzmanlik: ['Kurumsal Strateji', 'İş Geliştirme', 'Liderlik', 'Tasarım Yönetimi'],
    faaliyet: [
      'Şirket stratejisinin belirlenmesi',
      'Yönetim kurulu toplantılarının yönetimi',
      'Paydaş ilişkilerinin koordinasyonu',
      'Kurumsal kararların onaylanması'
    ]
  },
  6: {
    egitim: "Doğuş Üniversitesi, Bilgisayar Mühendisliği",
    uzmanlik: ['Girişim Sermayesi', 'Yatırım Analizi', 'Portföy Yönetimi', 'Risk Değerlendirme'],
    faaliyet: [
      'Yatırım fırsatlarının değerlendirilmesi',
      'KGY Ventures operasyonlarının yönetimi',
      'Startup ekosistemi ile ilişkiler',
      'Stratejik ortaklıkların geliştirilmesi'
    ]
  },
  5: {
    egitim: "Doğuş Üniversitesi, Bilgisayar Mühendisliği",
    uzmanlik: ['Marka Stratejisi', 'Dijital Pazarlama', 'Yaratıcı Yönetim', 'Müşteri Deneyimi'],
    faaliyet: [
      'KGY Studio marka stratejisinin geliştirilmesi',
      'Dijital pazarlama kampanyalarının yönetimi',
      'Yaratıcı içerik üretim süreçleri',
      'Müşteri etkileşim stratejilerinin planlanması'
    ]
  },
  4: {
    egitim: "Doğuş Üniversitesi, Bilgisayar Mühendisliği",
    uzmanlik: ['Üretim Yönetimi', 'Tedarik Zinciri', 'Kalite Kontrol', 'Operasyonel Verimlilik'],
    faaliyet: [
      'Mobilya üretim süreçlerinin optimizasyonu',
      'Tedarikçi ilişkilerinin yönetimi',
      'Kalite standartlarının belirlenmesi',
      'Operasyonel maliyetlerin kontrolü'
    ]
  },
  7: {
    egitim: "Doğuş Üniversitesi, Bilgisayar Mühendisliği",
    uzmanlik: ['Mali Yönetim', 'Hukuki Uyumluluk', 'Risk Yönetimi', 'Kurumsal Yönetişim'],
    faaliyet: [
      'Finansal planlama ve bütçe yönetimi',
      'Hukuki süreçlerin koordinasyonu',
      'Risk analizleri ve değerlendirmeleri',
      'Kurumsal uyum prosedürlerinin takibi'
    ]
  }
};

const YonetimKurulu = () => {
  const [selectedMember, setSelectedMember] = useState(null);
  const [yonetimKurulu, setYonetimKurulu] = useState([]);

  useEffect(() => {
    getBoardMembers()
      .then(data => setYonetimKurulu(data))
      .catch(err => console.error("Yönetim kurulu verisi alınamadı", err));
  }, []);

  const MemberCard = ({ uye }) => {
    const detay = detayBilgileri[uye.id];
    return (
      <motion.div className="col-lg-4 col-md-6 mb-4 d-flex justify-content-center" variants={itemVariants}>
        <div className="position-relative overflow-hidden h-100 bg-white rounded-4 shadow" style={{ transform: selectedMember === uye.id ? 'translateY(-10px) scale(1.02)' : 'none', transition: 'all 0.3s ease', width: '100%', maxWidth: '350px' }}>
          <div style={{ height: '4px', background: '#C68D95' }} />
          <div className="position-relative">
            <img src={uye.imageUrl} alt={uye.fullName} className="w-100" style={{ height: '280px', objectFit: 'cover' }} />
            <div className="position-absolute w-100 h-100 top-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent 70%)' }} />
            <div className="position-absolute top-0 end-0 m-3 px-3 py-2 rounded-pill" style={{ background: `#C68D9540`, border: `1px solid #C68D95`, backdropFilter: 'blur(10px)' }}>
              <small style={{ color: '#fff', fontWeight: 500 }}>Yönetim Kurulu Üyesi</small>
            </div>
            <div className="position-absolute bottom-0 start-0 p-3 text-white">
              <h3 className="h4 mb-2">{uye.fullName}</h3>
              <div className="d-flex align-items-center">
                <div style={{ width: '40px', height: '2px', background: '#C68D95', marginRight: '12px' }} />
                <span>{uye.role}</span>
              </div>
            </div>
          </div>
          <div className="p-4">
            <p className="text-muted mb-3 small">{uye.description}</p>
            <button onClick={() => setSelectedMember(selectedMember === uye.id ? null : uye.id)} className="btn btn-link p-0 d-flex align-items-center gap-2 text-decoration-none" style={{ color: '#C68D95' }}>
              <span>Detaylı Bilgi</span>
              <ChevronRight size={16} style={{ transform: selectedMember === uye.id ? 'rotate(90deg)' : 'none', transition: 'transform 0.3s ease' }} />
            </button>
          </div>
          {selectedMember === uye.id && detay && (
            <div className="border-top p-4" style={{ animation: 'slideDown 0.3s ease-out' }}>
              <div className="p-3 rounded" style={{ background: `#C68D9520`, border: `1px solid #C68D9550` }}>
                <div className="d-flex align-items-center gap-2 mb-3">
                  <Users size={18} style={{ color: '#C68D95' }} />
                  <h5 className="small text-uppercase m-0" style={{ color: '#C68D95' }}>Pozisyon Bilgileri</h5>
                </div>
                <div className="row g-3">
                  <div className="col-12">
                    <div className="d-flex align-items-start gap-3">
                      <div className="p-2 rounded" style={{ background: '#C68D9530' }}>
                        <Book size={16} style={{ color: '#C68D95' }} />
                      </div>
                      <div>
                        <div className="small text-muted text-uppercase">Eğitim</div>
                        <div>{detay.egitim}</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="d-flex align-items-start gap-3">
                      <div className="p-2 rounded" style={{ background: '#C68D9530' }}>
                        <Briefcase size={16} style={{ color: '#C68D95' }} />
                      </div>
                      <div>
                        <div className="small text-muted text-uppercase">Uzmanlık Alanları</div>
                        <div className="d-flex flex-wrap gap-1 mt-1">
                          {detay.uzmanlik.map((alan, i) => (
                            <span key={i} className="badge text-white" style={{ backgroundColor: '#C68D95' }}>{alan}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="d-flex align-items-start gap-3">
                      <div className="p-2 rounded" style={{ background: '#C68D9530' }}>
                        <Calendar size={16} style={{ color: '#C68D95' }} />
                      </div>
                      <div>
                        <div className="small text-muted text-uppercase">Sorumlu Olduğu Faaliyetler</div>
                        <ul className="list-unstyled mt-1 mb-0">
                          {detay.faaliyet.map((f, i) => (
                            <li key={i} className="small text-muted mb-1">• {f}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <Header />
      <motion.div className="bg-whykgy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
        <motion.div className="p-5 text-center bg-body-tertiary bg-white bg-opacity-75" initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: "easeOut" }} style={{ marginTop: '80px' }}>
          <div className="container py-5">
            <motion.h6 className="text-body-emphasis" variants={textVariants} initial="hidden" animate="visible" style={{ fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '0.875rem' }}>Kurumsal Yönetim</motion.h6>
            <motion.h1 className="text-body-emphasis" variants={textVariants} initial="hidden" animate="visible" transition={{ delay: 0.2 }} style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: '3.5rem', lineHeight: '1.2', marginTop: '0.5rem' }}>Yönetim Kurulumuz</motion.h1>
          </div>
        </motion.div>
      </motion.div>
      <motion.div className="px-4 py-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
        <motion.div className="col-lg-8 mx-auto mt-4 py-4" variants={textVariants} initial="hidden" animate="visible" transition={{ delay: 0.7 }}>
          <p className="lead text-center" style={{ fontWeight: 400, lineHeight: '1.7', fontSize: '1.125rem', color: '#6b7280' }}>
            KGY Holding'in vizyonunu ve geleceğini şekillendiren değerli yönetim kurulu üyelerimiz
          </p>
        </motion.div>
        <motion.div className="my-4 line-vertical mx-auto" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 1, duration: 0.6 }} style={{ width: '2px', height: '60px', background: 'linear-gradient(to bottom, #C68D95, transparent)', margin: '0 auto' }} />
      </motion.div>
      <div className="container py-5">
        <motion.div className="row justify-content-center" variants={containerVariants} initial="hidden" animate="visible" viewport={{ once: true, amount: 0.2 }}>
          {yonetimKurulu.map((uye) => <MemberCard key={uye.id} uye={uye} />)}
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default YonetimKurulu;
