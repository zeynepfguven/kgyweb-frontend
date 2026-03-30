import React from "react";
import { useEffect, useRef } from "react";

import Swiper from "swiper";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import NewsletterForm from '../components/NewsletterForm';


import "./HomePage.css";
import Header from "../components/header";
import Carousel from "../components/carousel";
import Footer from "../components/footer";

import About from "./About";
import SectorsPage from "./SectorsPage";
import KGYPage from "./WhyKgy";
import AnnouncementsPage from "./AnnouncementsPage";
import CorporateManagement from "./CorporateManagement";
import BrandsPage from "./BrandsPage";
import CompaniesPage from "./CompaniesPage";
import PartnersPage from "./PartnersPage";
import WhoWeArePage from "./WhoWeArePage";
import Tarihce from "./Tarihce";
import YönetimKurulu from "./YonetimKurulu";
import KgyLife from "./KgyLife";
import Contact from "./Contact";
import Field from "./Field";
import Relations from "./Relations";



const HomePage = () => {
  

  const swiperRef = useRef(null);

  useEffect(() => {
    // Swiper'ı başlat
    const swiper = new Swiper(swiperRef.current, {
      direction: "vertical",
      loop: true,
      slidesPerView: 1,
      spaceBetween: 24,
    });

    // Kart animasyonları ve hover efektleri gibi kodları buraya taşı
    const cards = document.querySelectorAll('.announcement-card');
    cards.forEach((card, index) => {
      card.style.animationDelay = `${0.5 + index * 0.1}s`;
      card.style.animation = 'fadeInUp 0.6s ease-out both';
    });

    const quickLinks = document.querySelectorAll('.quick-link');
    quickLinks.forEach(link => {
      link.addEventListener('mouseenter', () => {
        link.style.transform = 'translateX(10px) scale(1.02)';
      });
      link.addEventListener('mouseleave', () => {
        link.style.transform = 'translateX(0) scale(1)';
      });
    });

    // Paralaks efekt ve scroll animasyonları da buraya eklenebilir...

    // Parçacık oluşturma fonksiyonu
    function createParticle() {
      const container = document.querySelector('.floating-shapes');
      if (!container) return;  // Eğer element yoksa fonksiyondan çık

      const particle = document.createElement('div');
      particle.className = 'shape';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.width = particle.style.height = Math.random() * 60 + 40 + 'px';
      particle.style.animationDelay = Math.random() * 20 + 's';

      container.appendChild(particle);

      setTimeout(() => {
        particle.remove();
      }, 20000);
    }

    // Parçacık oluşturmayı başlat
    const intervalId = setInterval(createParticle, 3000);

    // Cleanup fonksiyonu
    return () => {
      clearInterval(intervalId);
      swiper.destroy(); // Component unmount edildiğinde Swiper'ı temizliyoruz
    };
  }, []);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Carousel />
              
              {/* KGY Güncel Bölümü - Carousel'in hemen altında */}
              <section className="kgy-guncel-section" style={{ position: 'relative', zIndex: 10, }}>
                <div className="container-fluid">
                  <div className="mt-10">
                    <div className="px-4 py-5">
                      <h2 className="pb-2 text-center">
                        KGY Güncel
                        <br />
                        <div className="mt-4 line-title mx-auto"></div>
                      </h2>

                      <div className="col-lg-8 mx-auto mt-4 py-4">
                        <p className="lead text-center">
                          Başarılarımız ve öncülük ettiğimiz endüstrilerdeki
                          benzersiz istatistiklerimizin kaynağı, <br />
                          çalışma arkadaşlarımıza ve iş ortaklarımıza verdiğimiz
                          değer.
                        </p>
                      </div>
                      <div className="my-4 line-vertical mx-auto"></div>
                      
                      <div className="py-4 my-2">
                        <div className="row gap-3 justify-content-center">
                          {/* Çalışan Kartı */}
                          <div className="col-lg-2 bg-guncel bg-g-light rounded-1">
                            <div className="stats-card card-container">
                              <img
                                src="/kgypics/çalışan.jpg"
                                className="card-image"
                                alt="Çalışan"
                              />
                              <h4 className="card-title">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  fill="currentColor"
                                  className="bi bi-person"
                                  viewBox="0 0 16 16"
                                >
                                  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
                                </svg>
                                15 bin
                              </h4>
                              <p className="card-text">
                                KGY Holding çatısı altında çalışanımızla büyüyoruz
                              </p>
                            </div>
                          </div>

                          {/* Fabrika Kartı */}
                          <div className="col-lg-2 bg-guncel rounded-1">
                            <div className="stats-card card-container">
                              <img
                                src="/kgypics/fabric.jpg"
                                className="card-image"
                                alt="Fabrika"
                              />
                              <h4 className="card-title">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  fill="currentColor"
                                  className="bi bi-buildings"
                                  viewBox="0 0 16 16"
                                >
                                  <path d="M14.763.075A.5.5 0 0 1 15 .5v15a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5V14h-1v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V10a.5.5 0 0 1 .342-.474L6 7.64V4.5a.5.5 0 0 1 .276-.447l8-4a.5.5 0 0 1 .487.022M6 8.694 1 10.36V15h5zM7 15h2v-1.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5V15h2V1.309l-7 3.5z" />
                                  <path d="M2 11h1v1H2zm2 0h1v1H4zm-2 2h1v1H2zm2 0h1v1H4zm4-4h1v1H8zm2 0h1v1h-1zm-2 2h1v1H8zm2 0h1v1h-1zm2-2h1v1h-1zm0 2h1v1h-1zM8 7h1v1H8zm2 0h1v1h-1zm2 0h1v1h-1zM8 5h1v1H8zm2 0h1v1h-1zm2 0h1v1h-1zm0-2h1v1h-1z" />
                                </svg>
                                42 Fabrika
                              </h4>
                              <p className="card-text">
                                Türkiye ve Avrupa'daki üretim tesisleriyle her yıl aktif üretim
                              </p>
                            </div>
                          </div>

                          {/* Global Kartı */}
                          <div className="col-lg-2 bg-guncel bg-g-light rounded-1">
                            <div className="stats-card card-container">
                              <img
                                src="/kgypics/global.jpg"
                                className="card-image"
                                alt="Global"
                              />
                              <h4 className="card-title">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  fill="currentColor"
                                  className="bi bi-globe2"
                                  viewBox="0 0 16 16"
                                >
                                  <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m7.5-6.923c-.67.204-1.335.82-1.887 1.855q-.215.403-.395.872c.705.157 1.472.257 2.282.287zM4.249 3.539q.214-.577.481-1.078a7 7 0 0 1 .597-.933A7 7 0 0 0 3.051 3.05q.544.277 1.198.49zM3.509 7.5c.036-1.07.188-2.087.436-3.008a9 9 0 0 1-1.565-.667A6.96 6.96 0 0 0 1.018 7.5zm1.4-2.741a12.3 12.3 0 0 0-.4 2.741H7.5V5.091c-.91-.03-1.783-.145-2.591-.332M8.5 5.09V7.5h2.99a12.3 12.3 0 0 0-.399-2.741c-.808.187-1.681.301-2.591.332zM4.51 8.5c.035.987.176 1.914.399 2.741A13.6 13.6 0 0 1 7.5 10.91V8.5zm3.99 0v2.409c.91.03 1.783.145 2.591.332.223-.827.364-1.754.4-2.741zm-3.282 3.696q.18.469.395.872c.552 1.035 1.218 1.65 1.887 1.855V11.91c-.81.03-1.577.13-2.282.287zm.11 2.276a7 7 0 0 1-.598-.933 9 9 0 0 1-.481-1.079 8.4 8.4 0 0 0-1.198.49 7 7 0 0 0 2.276 1.522zm-1.383-2.964A13.4 13.4 0 0 1 3.508 8.5h-2.49a6.96 6.96 0 0 0 1.362 3.675c.47-.258.995-.482 1.565-.667m6.728 2.964a7 7 0 0 0 2.275-1.521 8.4 8.4 0 0 0-1.197-.49 9 9 0 0 1-.481 1.078 7 7 0 0 1-.597.933M8.5 11.909v3.014c.67-.204 1.335-.82 1.887-1.855q.216-.403.395-.872A12.6 12.6 0 0 0 8.5 11.91zm3.555-.401c.57.185 1.095.409 1.565.667A6.96 6.96 0 0 0 14.982 8.5h-2.49a13.4 13.4 0 0 1-.437 3.008M14.982 7.5a6.96 6.96 0 0 0-1.362-3.675c-.47.258-.995.482-1.565.667.248.92.4 1.938.437 3.008zM11.27 2.461q.266.502.482 1.078a8.4 8.4 0 0 0 1.196-.49 7 7 0 0 0-2.275-1.52c.218.283.418.597.597.932m-.488 1.343a8 8 0 0 0-.395-.872C9.835 1.897 9.17 1.282 8.5 1.077V4.09c.81-.03 1.577-.13 2.282-.287z" />
                                </svg>
                                250+ marka
                              </h4>
                              <p className="card-text">
                                moda, teknoloji, kozmetik ve daha fazlası global pazarda yer alıyor
                              </p>
                            </div>
                          </div>

                          {/* Büyüme Kartı */}
                          <div className="col-lg-2 bg-guncel rounded-1">
                            <div className="stats-card card-container">
                              <img
                                src="/kgypics/büyümr.jpg"
                                className="card-image"
                                alt="Büyüme"
                              />
                              <h4 className="card-title">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  fill="currentColor"
                                  className="bi bi-graph-up-arrow"
                                  viewBox="0 0 16 16"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M0 0h1v15h15v1H0zm10 3.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0V4.9l-3.613 4.417a.5.5 0 0 1-.74.037L7.06 6.767l-3.656 5.027a.5.5 0 0 1-.808-.588l4-5.5a.5.5 0 0 1 .758-.06l2.609 2.61L13.445 4H10.5a.5.5 0 0 1-.5-.5"
                                  />
                                </svg>
                                %27 büyüme
                              </h4>
                              <p className="card-text">
                                sürdürülebilir üretim yatırımlarıyla son çeyrek verilerine göre
                              </p>
                            </div>
                          </div>

                          {/* Eğitim Kartı */}
                          <div className="col-lg-2 bg-guncel bg-g-light rounded-1">
                            <div className="stats-card card-container">
                              <img
                                src="/kgypics/eğitim.webp"
                                className="card-image"
                                alt="Eğitim"
                              />
                              <h4 className="card-title">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  fill="currentColor"
                                  className="bi bi-mortarboard"
                                  viewBox="0 0 16 16"
                                >
                                  <path d="M8.211 2.047a.5.5 0 0 0-.422 0l-7.5 3.5a.5.5 0 0 0 .025.917l7.5 3a.5.5 0 0 0 .372 0L14 7.14V13a1 1 0 0 0-1 1v2h3v-2a1 1 0 0 0-1-1V6.739l.686-.275a.5.5 0 0 0 .025-.917zM8 8.46 1.758 5.965 8 3.052l6.242 2.913z" />
                                  <path d="M4.176 9.032a.5.5 0 0 0-.656.327l-.5 1.7a.5.5 0 0 0 .294.605l4.5 1.8a.5.5 0 0 0 .372 0l4.5-1.8a.5.5 0 0 0 .294-.605l-.5-1.7a.5.5 0 0 0-.656-.327L8 10.466zm-.068 1.873.22-.748 3.496 1.311a.5.5 0 0 0 .352 0l3.496-1.311.22.748L8 12.46z" />
                                </svg>
                                12 bin öğrenci
                              </h4>
                              <p className="card-text">
                                eğitim ve staj imkanlarıyla KGY Bursu ile eğitim aldı
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Animated Background */}
              <div className="animated-bg">
                <div className="floating-shapes">
                  <div className="shape"></div>
                  <div className="shape"></div>
                  <div className="shape"></div>
                  <div className="shape"></div>
                </div>
              </div>

              {/* Yatırımcı İlişkileri Bölümü */}
              <div className="p-4">
                <div className="hero-section">
                  <h1 className="hero-title">Yatırımcı İlişkileri</h1>
                  <div className="title-line"></div>
                  <p className="hero-description">
                    KGY Holding, tüm paydaşları için katma değer yaratma hedefiyle 100 yıla yaklaşan yolculuğunu sürdürüyor. 
                    Uzun vadeli değer üretme anlayışı ve küresel vizyonuyla, ekonomik ve sosyal alanda sürdürülebilir etki yaratmayı amaçlıyor.
                  </p>
                </div>

                <div className="main-content">
                  <div className="info-section">
                    <h2 className="section-title">Neden KGY Holding?</h2>
                    <p className="section-description">
                      Ülkemizin yüksek büyüme potansiyeline yatırım yapmak isteyenler için en iyi alternatiflerden biri.
                    </p>
                    <a href="#" className="cta-button pulse-animation">Daha Fazla Bilgi</a>
                    
                    <div className="quick-links">
                      <a href="/bultenler" className="quick-link">
                        <div className="quick-link-icon">
                          <svg width="20" height="20" fill="#2C2318" viewBox="0 0 16 16">
                            <path d="M8 0a.5.5 0 0 1 .473.337L9.046 2H14a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-1.85l1.323 3.837a.5.5 0 1 1-.946.326L11.092 11H8.5v3a.5.5 0 0 1-1 0v-3H4.908l-1.435 4.163a.5.5 0 1 1-.946-.326L3.85 11H2a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h4.954L7.527.337A.5.5 0 0 1 8 0M2 3v7h12V3z"/>
                          </svg>
                        </div>
                        <span>Sunumlar ve Bültenler</span>
                      </a>
                      
                      <a href="/finansal-bilgiler" className="quick-link">
                        <div className="quick-link-icon">
                          <svg width="20" height="20" fill="#2C2318" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M0 0h1v15h15v1H0zm14.817 3.113a.5.5 0 0 1 .07.704l-4.5 5.5a.5.5 0 0 1-.74.037L7.06 6.767l-3.656 5.027a.5.5 0 0 1-.808-.588l4-5.5a.5.5 0 0 1 .758-.06l2.609 2.61 4.15-5.073a.5.5 0 0 1 .704-.07"/>
                          </svg>
                        </div>
                        <span>Finansal Bilgiler</span>
                      </a>
                    </div>
                  </div>

                  <div className="announcements-section">
                    <h2 className="announcements-title">Son Duyurular</h2>
                    <div className="announcements-grid">
                      <div className="announcement-card">
                        <div className="announcement-date">04.06.2025</div>
                        <div className="announcement-title">Finansal Tablolar ve Faaliyet Raporu Yayımı</div>
                        <a href="#" className="announcement-link">
                          İncele
                          <span className="announcement-arrow">→</span>
                        </a>
                      </div>

                      <div className="announcement-card">
                        <div className="announcement-date">01.06.2025</div>
                        <div className="announcement-title">Halka Arz Bilgilendirme Dokümanı</div>
                        <a href="#" className="announcement-link">
                          İncele
                          <span className="announcement-arrow">→</span>
                        </a>
                      </div>

                      <div className="announcement-card">
                        <div className="announcement-date">24.05.2025</div>
                        <div className="announcement-title">Sermaye Artırımı Hakkında Duyuru</div>
                        <a href="#" className="announcement-link">
                          İncele
                          <span className="announcement-arrow">→</span>
                        </a>
                      </div>

                      <div className="announcement-card">
                        <div className="announcement-date">21.05.2025</div>
                        <div className="announcement-title">Yönetim Kurulu Karar Özetleri</div>
                        <a href="#" className="announcement-link">
                          İncele
                          <span className="announcement-arrow">→</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* KGY Hero Banner */}
              <section className="kgy-hero-banner">
                <div className="kgy-floating-elements">
                  <div className="kgy-floating-circle kgy-circle-1"></div>
                  <div className="kgy-floating-circle kgy-circle-2"></div>
                  <div className="kgy-floating-circle kgy-circle-3"></div>
                </div>
                
                <div className="container">
                  <div className="kgy-content-wrapper">
                    <div className="row align-items-center">
                      
                      <div className="col-lg-6 order-2 order-lg-1">
                        <div className="kgy-text-content">
                          <h1 className="kgy-main-title">
                            KGY'de Hayat
                          </h1>
                          <p className="kgy-subtitle">
                            Dünyanın önde gelen yayınlarından Forbes'un yayınladığı 
                            "Dünyanın En İyi İşverenleri" listesinde 4 yıldır ülkemizi 
                            başarıyla temsil eden KGY Holding, listede Türkiye'nin 1 numarası.
                          </p>
                          <button className="kgy-cta-button">
                            Daha Fazla Bilgi
                          </button>
                        </div>
                      </div>
                      
                      <div className="col-lg-6 order-1 order-lg-2">
                        <div className="kgy-image-container text-center">
                          <img 
                            src="/kgypics/şirket1.png" 
                            alt="KGY'de Hayat" 
                            className="kgy-hero-image"
                          />
                          <div className="kgy-stats-overlay">
                            <div className="kgy-stats-number">#1</div>
                            <div className="kgy-stats-text">Türkiye'nin En İyi İşvereni</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Medya Merkezi */}
         <div className="media-center-container">
        <div className="content-wrapper">
            <div className="py-5">
                <div className="px-4 py-5 my-4">
                    <h2 className="pb-2 text-center main-title">
                        Medya Merkezi <br />
                        <div className="mt-4 line-title mx-auto"></div>
                    </h2>
                </div>
                <div className="col-lg-8 mx-auto pb-4">
                    <p className="lead text-center lead-text">
                        Güncel haberler, kurumsal yayınlarımız, basın bültenleri
                        ve daha fazlası.
                    </p>
                </div>
                <div className="my-4 line-vertical mx-auto"></div>
                <div className="py-4 my-2">
                    <div className="row g-4 justify-content-center">
                        <div className="col-lg-2 col-md-6">
                            <div className="news-card text-center p-4 rounded-3 h-100">
                                <div className="image-wrapper">
                                    <img
                                        src="/kgypics/üretim.jpg"
                                        alt="Üretim Yatırımları"
                                        className="inner-grow-img"
                                    />
                                </div>
                                <h6 className="text-start mt-3 news-date">05.05.2025</h6>
                                <p className="text-start news-title">
                                    KGY Holding, 2025'in İlk Çeyreğinde Tasarım Odaklı
                                    Üretim Yatırımlarını %27 Artırdı
                                </p>
                                <p className="text-start">
                                    <a className="text-dark link-fade" href="#">
                                        Devamını oku »
                                    </a>
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-2 col-md-6">
                            <div className="news-card text-center p-4 rounded-3 h-100">
                                <div className="image-wrapper">
                                    <img
                                        src="/kgypics/lansman.jpg"
                                        alt="Milano Tasarım Haftası"
                                        className="inner-grow-img"
                                    />
                                </div>
                                <h6 className="text-start mt-3 news-date">20.03.2025</h6>
                                <p className="text-start news-title">
                                    KGY Design, Milano Tasarım Haftası'nda Büyük İlgi
                                    Gördü
                                </p>
                                <p className="text-start">
                                    <a className="text-dark link-fade" href="#">
                                        Devamını oku »
                                    </a>
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-2 col-md-6">
                            <div className="news-card text-center p-4 rounded-3 h-100">
                                <div className="image-wrapper">
                                    <img
                                        src="/kgypics/ödül.webp"
                                        alt="Marka Deneyimi Ödülü"
                                        className="inner-grow-img"
                                    />
                                </div>
                                <h6 className="text-start mt-3 news-date">01.03.2025</h6>
                                <p className="text-start news-title">
                                    KGY Studio, "Yılın Marka Deneyimi" Ödülüne Layık
                                    Görüldü
                                </p>
                                <p className="text-start">
                                    <a className="text-dark link-fade" href="#">
                                        Devamını oku »
                                    </a>
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-2 col-md-6">
                            <div className="news-card text-center p-4 rounded-3 h-100">
                                <div className="image-wrapper">
                                    <img
                                        src="/kgypics/fabrika.jpg"
                                        alt="Organik Kozmetik"
                                        className="inner-grow-img"
                                    />
                                </div>
                                <h6 className="text-start mt-3 news-date">12.02.2025</h6>
                                <p className="text-start news-title">
                                    KGY Care, Organik Kozmetik Serisi ile Avrupa Pazarına
                                    Açılıyor
                                </p>
                                <p className="text-start">
                                    <a className="text-dark link-fade" href="#">
                                        Devamını oku »
                                    </a>
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-2 col-md-6">
                            <div className="news-card text-center p-4 rounded-3 h-100">
                                <div className="image-wrapper">
                                    <img
                                        src="/kgypics/sunum.jpeg"
                                        alt="Global Girişim Zirvesi"
                                        className="inner-grow-img"
                                    />
                                </div>
                                <h6 className="text-start mt-3 news-date">30.01.2025</h6>
                                <p className="text-start news-title">
                                    KGY Ventures, Berlin'de Düzenlenen Global Girişim
                                    Zirvesi'nde Türkiye'yi Temsil Etti
                                </p>
                                <p className="text-start">
                                    <a className="text-dark link-fade" href="#">
                                        Devamını oku »
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

              <div className="container px-4 py-5">
                <div className="row row-cols-1 row-cols-md-2 align-items-md-center g-5 py-5">
                  <div className="col d-flex flex-column align-items-start gap-2">
                    <div className="row g-3">

                    <div className="container px-4 py-5">
  <div className="row row-cols-1 row-cols-md-2 align-items-md-center g-5 py-5">
    <div className="col d-flex flex-column align-items-start gap-2">
      <div className="row g-3">
   

        {/* İşte buraya sadece form komponentini çağır */}
        <NewsletterForm />

      </div>
    </div>
  </div>
</div>

                    </div>
                  </div>

                  <div className="col">
                    <div className="media-section">
                      <div className="vertical-slider-container">
                        <div
                          className="swiper vertical-swiper reversed-slider"
                          ref={swiperRef}
                        >
                          <div className="swiper-wrapper">
                            <div className="swiper-slide media-slide my-auto">
                              <figure className="media-figure">
                                <img
                                  className="media-image"
                                  src="/kgypics/sectorventure.png"
                                  alt="Media 1"
                                />
                              </figure>
                            </div>
                              <div className="swiper-slide media-slide">
                              <figure className="media-figure">
                                <img
                                  className="media-image"
                                  src="/kgypics/sectoressence.png"
                                  alt="Media 1"
                                />
                              </figure>
                            </div>
                              <div className="swiper-slide media-slide">
                              <figure className="media-figure">
                                <img
                                  className="media-image"
                                  src="/kgypics/sectordesign.png"
                                  alt="Media 1"
                                />
                              </figure>
                            </div>
                            <div className="swiper-slide media-slide">
                              <figure className="media-figure">
                                <img
                                  className="media-image"
                                  src="/kgypics/sectorcare.png"
                                  alt="Media 2"
                                />
                              </figure>
                            </div>
                            <div className="swiper-slide media-slide">
                              <figure className="media-figure">
                                <img
                                  className="media-image"
                                  src="/kgypics/sectorbranding.png"
                                  alt="Media 3"
                                />
                              </figure>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Footer />
            </>
          }
        />

        <Route path="/about" element={<About />} />
        <Route path="/relations/whykgy" element={<KGYPage />} />
        <Route
          path="/relations/announcements"
          element={<AnnouncementsPage />}
        />
        <Route path="/relations" element={<Relations />} />
        <Route path="/relations/management" element={<CorporateManagement />} />

        
        <Route path="/about/whoweare" element={<WhoWeArePage />} />
        <Route path="/about/about" element={<About />} />
        <Route path="/about/tarihce" element={<Tarihce />} />
        <Route path="/about/yonetimkurulu" element={<YönetimKurulu />} />

        <Route path="/sectors" element={<Field />} />
        <Route path="/sectors/sectors" element={<SectorsPage />} />
        <Route path="/sectors/brands" element={<BrandsPage />} />
        <Route path="/sectors/companies" element={<CompaniesPage />} />
        <Route path="/sectors/partners" element={<PartnersPage />} />

         <Route path="/kgylife" element={<KgyLife/>} />
         <Route path="/contact" element={<Contact/>} />
      </Routes>
    </Router>
  );
};

export default HomePage;