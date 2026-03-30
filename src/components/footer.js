import NewsletterForm from '../components/NewsletterForm';

function Footer() {
  return (
    <footer className="py-5 w-100" 
            style={{ 
              background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #f1f5f9 100%)',
              color: '#334155',
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
              borderTop: '1px solid rgba(148, 163, 184, 0.1)'
            }}>
      
      <div className="px-4 px-md-5">
        <div className="row g-5 align-items-start mx-0">
          
          {/* Company Info */}
          <div className="col-lg-4 col-md-6">
            <h5 className="mb-4 fw-bold" 
                style={{ 
                  fontSize: '1.75rem',
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  color: '#0f172a',
                  letterSpacing: '-0.025em'
                }}>
              KGY Holding
            </h5>
            <p className="mb-4" style={{ 
              color: '#64748b', 
              lineHeight: '1.7', 
              fontSize: '0.95rem',
              fontFamily: "'Inter', sans-serif",
              fontWeight: '400',
              maxWidth: '280px'
            }}>
              Sürdürülebilir çözümler üreten, yeniliğe açık ve geleceği şekillendiren yatırım grubu.
            </p>
            
            {/* Social Media */}
            <div className="d-flex gap-3">
              <a href="#" className="text-decoration-none d-flex align-items-center justify-content-center rounded-3"
                 style={{ 
                   width: '44px', 
                   height: '44px', 
                   backgroundColor: '#ffffff',
                   boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                   border: '1px solid rgba(148, 163, 184, 0.1)',
                   color: '#64748b',
                   transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                 }}
                 onMouseEnter={(e) => {
                   e.target.style.color = '#0f172a';
                   e.target.style.transform = 'translateY(-2px)';
                   e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.12)';
                 }}
                 onMouseLeave={(e) => {
                   e.target.style.color = '#64748b';
                   e.target.style.transform = 'translateY(0)';
                   e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
                 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="text-decoration-none d-flex align-items-center justify-content-center rounded-3"
                 style={{ 
                   width: '44px', 
                   height: '44px', 
                   backgroundColor: '#ffffff',
                   boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                   border: '1px solid rgba(148, 163, 184, 0.1)',
                   color: '#64748b',
                   transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                 }}
                 onMouseEnter={(e) => {
                   e.target.style.color = '#0f172a';
                   e.target.style.transform = 'translateY(-2px)';
                   e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.12)';
                 }}
                 onMouseLeave={(e) => {
                   e.target.style.color = '#64748b';
                   e.target.style.transform = 'translateY(0)';
                   e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
                 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="text-decoration-none d-flex align-items-center justify-content-center rounded-3"
                 style={{ 
                   width: '44px', 
                   height: '44px', 
                   backgroundColor: '#ffffff',
                   boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                   border: '1px solid rgba(148, 163, 184, 0.1)',
                   color: '#64748b',
                   transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                 }}
                 onMouseEnter={(e) => {
                   e.target.style.color = '#0f172a';
                   e.target.style.transform = 'translateY(-2px)';
                   e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.12)';
                 }}
                 onMouseLeave={(e) => {
                   e.target.style.color = '#64748b';
                   e.target.style.transform = 'translateY(0)';
                   e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
                 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-5 col-md-6">
            <div className="row g-4">
              <div className="col-4">
                <h6 className="fw-semibold mb-3" style={{ 
                  color: '#0f172a', 
                  fontSize: '0.9rem', 
                  letterSpacing: '0.025em',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  textTransform: 'uppercase'
                }}>
                  Kurumsal
                </h6>
                <ul className="list-unstyled mb-0">
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none"
                       style={{ 
                         color: '#64748b', 
                         fontSize: '0.9rem',
                         transition: 'all 0.2s ease',
                         fontFamily: "'Inter', sans-serif",
                         fontWeight: 400
                       }}
                       onMouseEnter={(e) => {
                         e.target.style.color = '#0f172a';
                         e.target.style.paddingLeft = '4px';
                       }}
                       onMouseLeave={(e) => {
                         e.target.style.color = '#64748b';
                         e.target.style.paddingLeft = '0';
                       }}>
                      Biz Kimiz?
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none"
                       style={{ 
                         color: '#64748b', 
                         fontSize: '0.9rem',
                         transition: 'all 0.2s ease',
                         fontFamily: "'Inter', sans-serif",
                         fontWeight: 400
                       }}
                       onMouseEnter={(e) => {
                         e.target.style.color = '#0f172a';
                         e.target.style.paddingLeft = '4px';
                       }}
                       onMouseLeave={(e) => {
                         e.target.style.color = '#64748b';
                         e.target.style.paddingLeft = '0';
                       }}>
                      Sektörler
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none"
                       style={{ 
                         color: '#64748b', 
                         fontSize: '0.9rem',
                         transition: 'all 0.2s ease',
                         fontFamily: "'Inter', sans-serif",
                         fontWeight: 400
                       }}
                       onMouseEnter={(e) => {
                         e.target.style.color = '#0f172a';
                         e.target.style.paddingLeft = '4px';
                       }}
                       onMouseLeave={(e) => {
                         e.target.style.color = '#64748b';
                         e.target.style.paddingLeft = '0';
                       }}>
                      Şirketler
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-4">
                <h6 className="fw-semibold mb-3" style={{ 
                  color: '#0f172a', 
                  fontSize: '0.9rem', 
                  letterSpacing: '0.025em',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  textTransform: 'uppercase'
                }}>
                  İş Dünyası
                </h6>
                <ul className="list-unstyled mb-0">
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none"
                       style={{ 
                         color: '#64748b', 
                         fontSize: '0.9rem',
                         transition: 'all 0.2s ease',
                         fontFamily: "'Inter', sans-serif",
                         fontWeight: 400
                       }}
                       onMouseEnter={(e) => {
                         e.target.style.color = '#0f172a';
                         e.target.style.paddingLeft = '4px';
                       }}
                       onMouseLeave={(e) => {
                         e.target.style.color = '#64748b';
                         e.target.style.paddingLeft = '0';
                       }}>
                      Markalar
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none"
                       style={{ 
                         color: '#64748b', 
                         fontSize: '0.9rem',
                         transition: 'all 0.2s ease',
                         fontFamily: "'Inter', sans-serif",
                         fontWeight: '400'
                       }}
                       onMouseEnter={(e) => {
                         e.target.style.color = '#0f172a';
                         e.target.style.paddingLeft = '4px';
                       }}
                       onMouseLeave={(e) => {
                         e.target.style.color = '#64748b';
                         e.target.style.paddingLeft = '0';
                       }}>
                      KGY'de Hayat
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none"
                       style={{ 
                         color: '#64748b', 
                         fontSize: '0.9rem',
                         transition: 'all 0.2s ease',
                         fontFamily: "'Inter', sans-serif",
                         fontWeight: 400
                       }}
                       onMouseEnter={(e) => {
                         e.target.style.color = '#0f172a';
                         e.target.style.paddingLeft = '4px';
                       }}
                       onMouseLeave={(e) => {
                         e.target.style.color = '#64748b';
                         e.target.style.paddingLeft = '0';
                       }}>
                      İletişim
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-4">
                <h6 className="fw-semibold mb-3" style={{ 
                  color: '#0f172a', 
                  fontSize: '0.9rem', 
                  letterSpacing: '0.025em',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  textTransform: 'uppercase'
                }}>
                  Dijital
                </h6>
                <ul className="list-unstyled mb-0">
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none"
                       style={{ 
                         color: '#64748b', 
                         fontSize: '0.9rem',
                         transition: 'all 0.2s ease',
                         fontFamily: "'Inter', sans-serif",
                         fontWeight: 400
                       }}
                       onMouseEnter={(e) => {
                         e.target.style.color = '#0f172a';
                         e.target.style.paddingLeft = '4px';
                       }}
                       onMouseLeave={(e) => {
                         e.target.style.color = '#64748b';
                         e.target.style.paddingLeft = '0';
                       }}>
                      KGYBot
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none"
                       style={{ 
                         color: '#64748b', 
                         fontSize: '0.9rem',
                         transition: 'all 0.2s ease',
                         fontFamily: "'Inter', sans-serif",
                         fontWeight: 400
                       }}
                       onMouseEnter={(e) => {
                         e.target.style.color = '#0f172a';
                         e.target.style.paddingLeft = '4px';
                       }}
                       onMouseLeave={(e) => {
                         e.target.style.color = '#64748b';
                         e.target.style.paddingLeft = '0';
                       }}>
                      KVKK
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3 col-md-12">
            <h6 className="fw-semibold mb-3" style={{ 
              color: '#0f172a', 
              fontSize: '0.9rem', 
              letterSpacing: '0.025em',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              textTransform: 'uppercase'
            }}>
              Bülten Aboneliği
            </h6>
            <p className="mb-3" style={{ 
              color: '#64748b', 
              fontSize: '0.85rem',
              lineHeight: '1.6',
              fontFamily: "'Inter', sans-serif"
            }}>
              Yeniliklerimizden haberdar olun.
            </p>
      
           <NewsletterForm compact={true} />

          </div>
        </div>

        {/* Copyright */}
        <div className="pt-4 mt-5 text-center"
             style={{ 
               borderTop: '1px solid rgba(148, 163, 184, 0.15)'
             }}>
          <p className="mb-0" style={{ 
            color: '#64748b', 
            fontSize: '0.85rem',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400
          }}>
            © 2025 KGY Holding A.Ş. Tüm hakları saklıdır. | Designed with precision & passion
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;