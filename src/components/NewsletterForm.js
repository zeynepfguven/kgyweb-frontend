import React, { useState, useRef, useEffect } from "react";
import './NewsletterForm.css';

function NewsletterForm({ compact = false }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const captchaRef = useRef(null);
  const widgetIdRef = useRef(null);

  useEffect(() => {
    const renderCaptcha = () => {
      if (
        window.grecaptcha &&
        captchaRef.current &&
        !captchaRef.current.hasChildNodes()
      ) {
        widgetIdRef.current = window.grecaptcha.render(captchaRef.current, {
          sitekey: "6LfTBCYdAAAAAEU3qfqnQckngNmV60NEgGVNdO0n",
        });
      }
    };

    const loadScript = () => {
      if (!document.getElementById("recaptcha-script")) {
        const script = document.createElement("script");
        script.id = "recaptcha-script";
        script.src = "https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoadCallback&render=explicit";
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);
        window.onRecaptchaLoadCallback = renderCaptcha;
      } else {
        const interval = setInterval(() => {
          if (window.grecaptcha && window.grecaptcha.render) {
            renderCaptcha();
            clearInterval(interval);
          }
        }, 500);
      }
    };

    loadScript();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!consent) {
      setError('KVKK onayı gereklidir.');
      return;
    }

    const token = window.grecaptcha?.getResponse(widgetIdRef.current);
    if (!token) {
      setError('"Ben robot değilim" kutusunu işaretleyin.');
      return;
    }

    try {
      const response = await fetch('https://localhost:7086/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setSuccess('Abonelik başarılı! E-posta gönderildi.');
        setEmail('');
        setConsent(false);
        window.grecaptcha.reset(widgetIdRef.current);
      } else {
        const data = await response.json();
        setError(data.message || 'Bir hata oluştu.');
      }
    } catch (err) {
      console.error(err);
      setError('Sunucuya ulaşılamadı.');
    }
  };
  return (
    <div className={compact ? "" : "container px-4 py-5"}>
      <div className={compact ? "" : "row row-cols-1 row-cols-md-2 align-items-md-center g-5 py-5"}>
        <div className={compact ? "" : "col d-flex flex-column align-items-start gap-2"}>
          <div className="row g-3">
            {!compact && <h2>Haberdar Olun</h2>}

            <form className={compact ? "newsletter-compact-form" : "letter-form"} onSubmit={handleSubmit}>
              {!compact && <h4 className="form-title">Bültenimize Katılın</h4>}

              <div className="form-group">
                <input
                  type="email"
                  name="keyword"
                  placeholder="E-Posta Adresiniz"
                  maxLength="254"
                  required
                  className="email-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="submit-button">
                  Gönder
                </button>
              </div>

              {/* KVKK onayı sadece compact değilse gösterilir */}
              {!compact && (
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    name="kvkkConsent"
                    required
                    className="checkbox-input"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <p className="kvkk-text">
                    <a
                      href="https://cdn.koc.com.tr/cmscontainer/kocholding/media/koc/mailing/kh-bulten-uyeligi-aydinlatma-metni.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <b><u>Bülten Üyeliği Aydınlatma Metni</u></b>
                    </a>{" "}
                    kapsamında kimlik ve iletişim verilerimin KGY Holding A.Ş. tarafından <b>tanıtım ve bilgilendirme</b> amacıyla işlenmesini ve <b>ticari ileti gönderilmesini</b> kabul ediyorum.
                  </p>
                </div>
              )}

              <div className="captcha-wrapper">
  <div
    className="g-recaptcha"
    ref={captchaRef}
  ></div>
</div>


              {success && <p style={{ color: 'green', marginTop: '10px' }}>{success}</p>}
              {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsletterForm;
