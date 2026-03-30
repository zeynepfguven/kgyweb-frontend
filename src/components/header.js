import React, { useContext } from 'react';
import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import "./header.css";
import { ChatbotContext } from '../context/ChatbotContext';
import { searchData } from "../api/api";


function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [phoneModalOpen, setPhoneModalOpen] = useState(false);
  const searchInputRef = useRef(null);
  const { toggleChatbot } = useContext(ChatbotContext);

  // Telefon numaraları
  const phoneNumbers = [
    {
      department: "Genel Merkez",
      number: "+90 212 123 45 67",
      extension: "Santral",
    },
    {
      department: "Yatırımcı İlişkileri",
      number: "+90 212 123 45 68",
      extension: "Dahili 101",
    },
    {
      department: "İnsan Kaynakları",
      number: "+90 212 123 45 69",
      extension: "Dahili 102",
    },
    {
      department: "Müşteri Hizmetleri",
      number: "+90 212 123 45 70",
      extension: "Dahili 103",
    },
  ];


  // Arama fonksiyonu
 const handleSearch = async (query) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      const results = await searchData(query);
      setSearchResults(results);
    } catch (error) {
      console.error("Arama hatası:", error);
      setSearchResults([]);
    }
  };
  // Arama kutusunu aç/kapat
 
  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
    if (!searchOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    } else {
      setSearchQuery("");
      setSearchResults([]);
    }
  };

  // Telefon modalını aç/kapat
  const togglePhoneModal = () => {
    setPhoneModalOpen(!phoneModalOpen);
  };

  // Telefon numarasını ara
  const handlePhoneCall = (phoneNumber) => {
    // Telefon numarasındaki boşlukları ve özel karakterleri temizle
    const cleanNumber = phoneNumber.replace(/[\s\-\(\)]/g, "");

    // tel: protokolü ile arama başlat
    window.location.href = `tel:${cleanNumber}`;

    // Modal'ı kapat
    setPhoneModalOpen(false);
  };

  // Numarayı panoya kopyala
  const copyToClipboard = (phoneNumber) => {
    navigator.clipboard
      .writeText(phoneNumber)
      .then(() => {
        // Başarılı kopyalama bildirimi (isteğe bağlı)
        console.log("Telefon numarası panoya kopyalandı");
      })
      .catch((err) => {
        console.error("Kopyalama hatası:", err);
      });
  };

  // Arama sonucuna tıklama
   const handleResultClick = () => {
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  };
  // Dış tıklama ile modal ve arama kutusunu kapat
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchOpen && !event.target.closest(".search-container")) {
        setSearchOpen(false);
        setSearchQuery("");
        setSearchResults([]);
      }

      if (
        phoneModalOpen &&
        !event.target.closest(".phone-modal") &&
        !event.target.closest(".phone-btn")
      ) {
        setPhoneModalOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchOpen, phoneModalOpen]);

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-sm shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-8 relative">
        <header className="flex flex-wrap items-center justify-between py-3 relative">
          {/* Logo Section */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="inline-flex items-center text-decoration-none"
            >
              <img
                src="/kgypics/logokgy1.png"
                className="h-16 w-auto"
                alt="KGY Logo"
                width="130"
                height="70"
              />
            </Link>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 flex justify-center">
            <ul className="flex items-center space-x-8 text-sm font-bold">
              {/* Hakkında Dropdown */}
              <li className="relative group">
                <Link to="/about/about" className="nav-link hover-effect">
                  Hakkında
                </Link>

                <div className="mega-menu  mega-menu-about">
                  <div className="mega-menu-container">
                    <div className="mega-menu-image">
                      <Link
                        to="/about/about"
                        className="mega-menu-card"
                        style={{
                          backgroundImage: "url('/kgypics/menu1.png')",
                        }}
                      >
                        <div className="mega-menu-overlay">
                          <h5 className="text-lg font-semibold mb-2">
                            Hakkında
                          </h5>
                          <span className="text-sm">
                            Daha fazla bilgi{" "}
                            <i className="fas fa-arrow-right ml-1"></i>
                          </span>
                        </div>
                      </Link>
                    </div>

                    <div className="mega-menu-links">
                      <div className="grid grid-cols-3 gap-8">
                        <div>
                          <ul className="space-y-2">
                            <li>
                              <Link
                                to="/about/whoweare"
                                className="dropdown-link"
                              >
                                Biz Kimiz?
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <ul className="space-y-2">
                            <li>
                              <Link
                                to="/about/tarihce"
                                className="dropdown-link"
                              >
                                Tarihçe
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <ul className="space-y-2">
                            <li>
                              <Link
                                to="/about/yonetimkurulu"
                                className="dropdown-link"
                              >
                                Yönetim Kurulu
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>

              {/* Faaliyet Alanları Dropdown */}
              <li className="relative group">
                <Link to="/sectors" className="nav-link hover-effect">
                  Faaliyet Alanları
                </Link>

                <div className="mega-menu mega-menu-sectors">
                  <div className="mega-menu-container">
                    <div className="mega-menu-image">
                      <Link
                        to="/sectors/sectors"
                        className="mega-menu-card"
                        style={{
                          backgroundImage: "url('/kgypics/menu2.png')",
                        }}
                      >
                        <div className="mega-menu-overlay">
                          <h5 className="text-lg font-semibold mb-2">
                            Faaliyet Alanları
                          </h5>
                          <span className="text-sm">
                            Daha fazla bilgi{" "}
                            <i className="fas fa-arrow-right ml-1"></i>
                          </span>
                        </div>
                      </Link>
                    </div>

                    <div className="mega-menu-links">
                      <div className="grid grid-cols-2 gap-8">
                        <div>
                          <ul className="space-y-2">
                            <li>
                              <Link
                                to="/sectors/sectors"
                                className="dropdown-link"
                              >
                                Sektörler
                              </Link>
                            </li>
                            <li>
                              <Link
                                to="/sectors/companies"
                                className="dropdown-link"
                              >
                                Şirketler
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <ul className="space-y-2">
                            <li>
                              <Link
                                to="/sectors/brands"
                                className="dropdown-link"
                              >
                                Markalar
                              </Link>
                            </li>
                            <li>
                              <Link
                                to="/sectors/partners"
                                className="dropdown-link"
                              >
                                Yabancı Ortaklar
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>

              {/* Yatırımcı İlişkileri Dropdown */}
              <li className="relative group">
                <Link to="/relations" className="nav-link hover-effect">
                  Yatırımcı İlişkileri
                </Link>

                <div className="mega-menu mega-menu-relations">
                  <div className="mega-menu-container">
                    <div className="mega-menu-image">
                      <Link
                        to="/relations/whykgy"
                        className="mega-menu-card"
                        style={{
                          backgroundImage: "url('/kgypics/menu3.png')",
                        }}
                      >
                        <div className="mega-menu-overlay">
                          <h5 className="text-lg font-semibold mb-2">
                            Yatırımcı İlişkileri
                          </h5>
                          <span className="text-sm">
                            Daha fazla bilgi{" "}
                            <i className="fas fa-arrow-right ml-1"></i>
                          </span>
                        </div>
                      </Link>
                    </div>

                    <div className="mega-menu-links">
                      <div className="grid grid-cols-3 gap-8">
                        <div>
                          <ul className="space-y-2">
                            <li>
                              <Link
                                to="/relations/whykgy"
                                className="dropdown-link"
                              >
                                Neden KGY Holding?
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <ul className="space-y-2">
                            <li>
                              <Link
                                to="/relations/announcements"
                                className="dropdown-link"
                              >
                                Duyuru ve Yayınlar
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <ul className="space-y-2">
                            <li>
                              <Link
                                to="/relations/management"
                                className="dropdown-link"
                              >
                                Kurumsal Yönetim
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>

              {/* Regular Menu Items */}
              <li>
                <a href="/kgylife" className="nav-link hover-effect">
                  KGY'de Hayat
                </a>
              </li>
              <li>
                <a href="/contact" className="nav-link hover-effect">
                  İletişim
                </a>
              </li>
            </ul>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <div className="search-container relative">
              <button type="button" className="action-btn" onClick={toggleSearch}>
                <i className="fas fa-search"></i>
              </button>
              
              {searchOpen && (
                <div className="search-dropdown">
                  <div className="search-input-container">
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Sayfa ara..."
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        handleSearch(e.target.value);
                      }}
                      className="search-input"
                    />
                    <button onClick={toggleSearch} className="search-close-btn">
                      <i className="fas fa-times"></i>
                    </button>
                  </div>

                  {/* 🔍 Arama Sonuçları */}
                  {searchResults.length > 0 && (
                    <ul className="search-results">
                      {searchResults.map((result, index) => (
                        <li key={index}>
                          <Link to={result.url} onClick={handleResultClick}>
                            {result.title} <small>({result.type})</small>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* ❌ Sonuç Yok */}
                  {searchQuery && searchResults.length === 0 && (
                    <div className="search-no-results">
                      <i className="fas fa-search mr-2"></i>
                      Arama için sonuç bulunamadı
                    </div>
                  )}
                </div>
              )}
            </div>

            <button type="button" className="action-btn" onClick={toggleChatbot}>
              <i className="fas fa-robot"></i>
            </button>

            {/* Telefon Butonu */}
            <div className="relative">
              <button
                type="button"
                className="action-btn phone-btn"
                onClick={togglePhoneModal}
              >
                <i className="fas fa-phone-alt"></i>
              </button>

              {/* Telefon Modal */}
              {phoneModalOpen && (
                <div className="phone-modal">
                  <div className="phone-modal-header">
                    <h3 className="phone-modal-title">
                      <i className="fas fa-phone mr-2"></i>
                      İletişim Numaraları
                    </h3>
                    <button
                      onClick={togglePhoneModal}
                      className="phone-modal-close"
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>

                  <div className="phone-numbers-list">
                    {phoneNumbers.map((phone, index) => (
                      <div key={index} className="phone-item">
                        <div className="phone-info">
                          <div className="phone-department">
                            {phone.department}
                          </div>
                          <div className="phone-number">{phone.number}</div>
                          <div className="phone-extension">
                            {phone.extension}
                          </div>
                        </div>
                        <div className="phone-actions">
                          <button
                            onClick={() => handlePhoneCall(phone.number)}
                            className="phone-call-btn"
                            title="Ara"
                          >
                            <i className="fas fa-phone"></i>
                          </button>
                          <button
                            onClick={() => copyToClipboard(phone.number)}
                            className="phone-copy-btn"
                            title="Kopyala"
                          >
                            <i className="fas fa-copy"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="phone-modal-footer">
                    <p className="phone-modal-note">
                      <i className="fas fa-info-circle mr-1"></i>
                      Numaraya tıklayarak doğrudan arayabilir veya
                      kopyalayabilirsiniz.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>
      </div>

      <style jsx>{`
        .nav-link {
          color: #0a0908;
          text-decoration: none;
          padding: 0.5rem 1rem;
          font-weight: 700;
          transition: color 0.3s ease;
          position: relative;
        }

        .hover-effect:hover {
          color: rgb(148, 142, 136);
        }

        .action-btn {
          padding: 0.5rem;
          background: transparent;
          border: none;
          color: #0a0908;
          transition: color 0.3s ease;
          cursor: pointer;
        }

        .action-btn:hover {
          color: rgb(148, 142, 136);
        }

        /* Arama Stilleri */
        .search-container {
          position: relative;
        }

        .search-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          width: 320px;
          background: white;
          border-radius: 0.5rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
          border: 1px solid #e5e7eb;
          z-index: 1000;
          overflow: hidden;
        }

        .search-input-container {
          display: flex;
          align-items: center;
          padding: 0.75rem;
          border-bottom: 1px solid #e5e7eb;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 0.875rem;
          padding: 0.5rem 0;
          background: transparent;
        }

        .search-input::placeholder {
          color: #9ca3af;
        }

        .search-close-btn {
          background: transparent;
          border: none;
          color: #6b7280;
          cursor: pointer;
          padding: 0.25rem;
          margin-left: 0.5rem;
        }

        .search-close-btn:hover {
          color: #374151;
        }

        .search-results {
          max-height: 300px;
          overflow-y: auto;
        }

        .search-result-item {
          display: flex;
          align-items: center;
          padding: 0.75rem;
          color: #374151;
          text-decoration: none;
          font-size: 0.875rem;
          transition: background-color 0.2s ease;
          border-bottom: 1px solid #f3f4f6;
        }

        .search-result-item:last-child {
          border-bottom: none;
        }

        .search-result-item:hover {
          background-color: #f9fafb;
          color: rgb(148, 142, 136);
        }

        .search-no-results {
          padding: 1rem;
          text-align: center;
          color: #6b7280;
          font-size: 0.875rem;
        }

        /* Telefon Modal Stilleri */
        .phone-modal {
          position: absolute;
          top: 100%;
          right: 0;
          width: 350px;
          background: white;
          border-radius: 0.5rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
          border: 1px solid #e5e7eb;
          z-index: 1000;
          overflow: hidden;
        }

        .phone-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          border-bottom: 1px solid #e5e7eb;
          background: #f8fafc;
        }

        .phone-modal-title {
          font-size: 1rem;
          font-weight: 600;
          color: #374151;
          margin: 0;
          display: flex;
          align-items: center;
        }

        .phone-modal-close {
          background: transparent;
          border: none;
          color: #6b7280;
          cursor: pointer;
          padding: 0.25rem;
          border-radius: 0.25rem;
          transition: all 0.2s ease;
        }

        .phone-modal-close:hover {
          color: #374151;
          background: #e5e7eb;
        }

        .phone-numbers-list {
          max-height: 300px;
          overflow-y: auto;
        }

        .phone-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          border-bottom: 1px solid #f3f4f6;
          transition: background-color 0.2s ease;
        }

        .phone-item:last-child {
          border-bottom: none;
        }

        .phone-item:hover {
          background-color: #f9fafb;
        }

        .phone-info {
          flex: 1;
        }

        .phone-department {
          font-weight: 600;
          color: #374151;
          font-size: 0.875rem;
          margin-bottom: 0.25rem;
        }

        .phone-number {
          color: #0f766e;
          font-weight: 500;
          font-size: 0.875rem;
          margin-bottom: 0.125rem;
        }

        .phone-extension {
          color: #6b7280;
          font-size: 0.75rem;
        }

        .phone-actions {
          display: flex;
          gap: 0.5rem;
          margin-left: 1rem;
        }

        .phone-call-btn,
        .phone-copy-btn {
          padding: 0.5rem;
          border: none;
          border-radius: 0.375rem;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 0.875rem;
        }

        .phone-call-btn {
          background: #0f766e;
          color: white;
        }

        .phone-call-btn:hover {
          background: #0d9488;
          transform: translateY(-1px);
        }

        .phone-copy-btn {
          background: #e5e7eb;
          color: #6b7280;
        }

        .phone-copy-btn:hover {
          background: #d1d5db;
          color: #374151;
          transform: translateY(-1px);
        }

        .phone-modal-footer {
          padding: 0.75rem 1rem;
          background: #f8fafc;
          border-top: 1px solid #e5e7eb;
        }

        .phone-modal-note {
          margin: 0;
          font-size: 0.75rem;
          color: #6b7280;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mega-menu {
          position: fixed;
          top: 104px; /* Header yüksekliğine göre ayarlayın */
          left: 0;
          right: 0;
          width: 100vw;
          background-color: rgba(255, 255, 255, 0.8);
          border-radius: 0;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 2rem 0;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          z-index: 1000;
          border-top: 1px solid rgba(255, 255, 255, 0.8);
        }
        .group:hover .mega-menu {
          opacity: 1;
          visibility: visible;
        }

        .mega-menu-container {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 2rem;
          align-items: start;
          width: 100%;
          padding: 0 2rem;
          box-sizing: border-box;
        }

        @media (max-width: 1024px) {
          .mega-menu-container {
            padding: 0 1rem;
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .mega-menu-container {
            padding: 0 1rem;
          }

          .mega-menu {
            padding: 1.5rem 0;
          }
        }
        @media (max-width: 1024px) {
          .mega-menu-container {
            padding: 0 1.5rem;
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .mega-menu-links .grid {
            width: 100%;
            gap: 4rem; /* Daha geniş boşluk */
          }
        }

        @media (max-width: 768px) {
          .mega-menu-container {
            padding: 0 1rem;
          }

          .mega-menu-links .grid.grid-cols-3 {
            grid-template-columns: 1fr 1fr 1fr;
            justify-content: space-between;
          }
          .mega-menu-links .grid.grid-cols-2 {
            grid-template-columns: 1fr 1fr;
            justify-content: space-between;
          }
          .mega-menu-links .grid > div {
            width: 100%;
          }
          .dropdown-link {
            padding: 0.5rem 0;
            font-size: 0.9rem;
          }
        }

        .mega-menu-image {
          height: 300px;
        }

        .mega-menu-card {
          display: block;
          height: 100%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          border-radius: 0.5rem;
          overflow: hidden;
          text-decoration: none;
          position: relative;
        }

        .mega-menu-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
          color: white;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          height: 100%;
        }

        .mega-menu-links {
          padding-top: 1rem;
          width: 100%;
        }

        .mega-menu-links ul {
          width: 100%;
        }

        .dropdown-link {
          color: #0a0908;
          text-decoration: none;
          padding: 0.75rem 0; /* Daha fazla padding */
          display: block;
          font-weight: 500;
          transition: color 0.3s ease;
          font-size: 1rem; /* Biraz daha büyük font */
        }

        .dropdown-link:hover {
          color: rgb(148, 142, 136);
        }

        /* Responsive adjustments */
        @media (max-width: 1024px) {
          .mega-menu {
            width: 95vw;
          }

          .mega-menu-container {
            grid-template-columns: 1fr;
          }

          .mega-menu-image {
            height: 200px;
          }

          .search-dropdown {
            width: 280px;
          }

          .phone-modal {
            width: 300px;
          }
        }

        @media (max-width: 768px) {
          nav {
            display: none;
          }

          .flex {
            justify-content: space-between;
          }

          .mega-menu {
            width: 95vw;
            padding: 1rem;
          }

          .search-dropdown {
            width: 250px;
            right: -20px;
          }

          .phone-modal {
            width: 280px;
            right: -30px;
          }

          .phone-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }

          .phone-actions {
            margin-left: 0;
            width: 100%;
            justify-content: flex-end;
          }
        }

        @media (max-width: 480px) {
          .search-dropdown {
            width: 220px;
            right: -40px;
          }

          .phone-modal {
            width: 260px;
            right: -50px;
          }
        }
      `}</style>
    </div>
  );
}

export default Header;
