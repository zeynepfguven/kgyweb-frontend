import React, { useState, useContext } from 'react';
import './Chatbot.css';
import { ChatbotContext } from '../context/ChatbotContext';

const Chatbot = () => {
  const { isChatbotOpen, toggleChatbot } = useContext(ChatbotContext);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('tr');
  const [suggestionsVisible, setSuggestionsVisible] = useState(true);

  const handleSend = (msg = input) => {
    if (!msg.trim()) return;
    const userMessage = { from: 'user', text: msg };
    setMessages((prev) => [...prev, userMessage]);
    const reply = getBotReply(msg, language);
    setInput('');
    setSuggestionsVisible(false);
    setTimeout(() => {
      const botMessage = { from: 'bot', text: reply };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  const getBotReply = (msg, lang) => {
    msg = msg.toLowerCase();

    const normalize = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '');
    msg = normalize(msg);

    if (lang === 'tr') {
      if (msg.includes("merhaba") || msg.includes("selam") || msg.includes("günaydın")) {
        return "Merhaba, KGY Holding'e hoş geldiniz! Size nasıl yardımcı olabilirim?";
      }
      if (msg.includes('faaliyet') || msg.includes('sektor') || msg.includes('faaliye')) return 'KGY Holding; ev dekorasyonu, kozmetik, tasarım, marka danışmanlığı ve yatırım gibi birçok sektörde faaliyet göstermektedir.';
      if (msg.includes('yatirim') || msg.includes('girisim') || msg.includes('yatırm')) return 'KGY Ventures; yaşam tarzı, teknoloji ve tasarım alanlarındaki girişimlere yatırım yapmaktadır.';
      if (msg.includes('marka') || msg.includes('markalar') || msg.includes('markaniz')) return 'KGY Design, KGY Living, KGY Care, KGY Essence, KGY Studio ve KGY Ventures markalarımız bulunmaktadır.';
      if (msg.includes('kurucu') || msg.includes('ceo')) return 'KGY Holding’in kurucusu ve CEO’su Hatice Elif Uzunoğlu’dur.';
      if (msg.includes('yonetim') || msg.includes('ekip')) return 'Yönetim kurulumuzda strateji, üretim, pazarlama, finans ve hukuk gibi alanlarda uzman kişiler yer almaktadır.';
      if (msg.includes('vizyon') || msg.includes('misyon')) return 'KGY Holding, sürdürülebilirlik, yenilik ve estetik odaklı bir vizyonla hareket etmektedir.';
      if (msg.includes('ortak') || msg.includes('uluslararasi') || msg.includes('yurtdisi')) return 'KGY Holding, Almanya, Fransa, Kore, İngiltere ve ABD gibi ülkelerde stratejik ortaklıklar kurmuştur.';
      if (msg.includes('iletisim') || msg.includes('ulasin')) return 'İletişim için info@kgyholding.com adresinden bize ulaşabilirsiniz.';
      if (msg.includes('neden kgy') || msg.includes('neden yatirim') || msg.includes('yatirimsiz')) return 'Yatırımcılara çok sektörlü yapı, şeffaf yönetim, uluslararası iş birlikleri ve sürdürülebilir büyüme stratejileriyle güvenilir bir yapı sunuyoruz.';
      if (msg.includes('sirketler')) return 'KGY Holding bünyesinde altı farklı şirket faaliyet göstermektedir: KGY Design, Living, Care, Essence, Studio ve Ventures.';
      if (msg.includes('kgyde hayat') || msg.includes('calisma kulturu')) return 'KGY’de çalışmak; yaratıcı, ilham verici ve kolektif bir ortamda üretmek anlamına gelir.';
      return 'Bu konuda yardımcı olamıyorum, lütfen daha açık ifade eder misiniz?';
    } else {
      if (msg.includes('hello') || msg.includes('hi') || msg.includes('good morning')) {
        return "Hello, welcome to KGY Holding! How can I assist you today?";
      }
      if (msg.includes('sectors') || msg.includes('operate')) return 'KGY Holding operates in home decor, cosmetics, branding, and venture investment.';
      if (msg.includes('investments') || msg.includes('ventures')) return 'KGY Ventures invests in lifestyle, technology, and design-based startups.';
      if (msg.includes('brands')) return 'Our brands include: KGY Design, KGY Living, KGY Care, KGY Essence, KGY Studio, and KGY Ventures.';
      if (msg.includes('founder') || msg.includes('ceo')) return 'The founder and CEO of KGY Holding is Hatice Elif Uzunoğlu.';
      if (msg.includes('team') || msg.includes('board')) return 'Our board consists of professionals in strategy, production, marketing, finance, and legal affairs.';
      if (msg.includes('vision')) return 'KGY Holding aims to shape the future with sustainability, innovation, and aesthetic solutions.';
      if (msg.includes('global') || msg.includes('partners')) return 'We have strategic partnerships in Germany, France, Korea, the UK, and the USA.';
      if (msg.includes('contact')) return 'Please contact us at info@kgyholding.com.';
      if (msg.includes('why invest') || msg.includes('why kgy')) return 'With our diversified sectors, international collaborations, and forward-thinking vision, KGY is a powerful partner for long-term investors.';
      if (msg.includes('companies')) return 'KGY Holding consists of KGY Design, Living, Care, Essence, Studio, and Ventures companies.';
      if (msg.includes('working at kgy') || msg.includes('culture')) return 'Life at KGY is creative, inspiring, and collaborative, built on values of innovation and trust.';
      return 'I’m not sure how to help with that. Could you please rephrase your question?';
    }
  };

  const suggestedQuestions = language === 'tr'
    ? ['Yatırımcılar için neden KGY?', 'Global ortaklık stratejiniz nedir?', 'Gelecek vizyonunuz nasıl?']
    : ['Why invest in KGY?', 'What is your global partnership strategy?', 'What is your future vision?'];

  return (
    <>
      {isChatbotOpen && (
        <div className="chatbot-container">
          <div className="chatbot-header">
            KGYBot
            <div className="lang-toggle">
              <button onClick={() => setLanguage('tr')}>🇹🇷</button>
              <button onClick={() => setLanguage('en')}>🇬🇧</button>
            </div>
            <button className="close-btn" onClick={toggleChatbot}>✖</button>
          </div>
          <div className="chatbot-body">
            {suggestionsVisible && (
              <div className="suggested-questions">
                {suggestedQuestions.map((q, i) => (
                  <div
                    key={i}
                    className="chat-message user suggestion-btn"
                    onClick={() => handleSend(q)}
                  >
                    {q}
                  </div>
                ))}
              </div>
            )}
            {messages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.from}`}>
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chatbot-footer">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={language === 'tr' ? 'Mesajınızı yazın...' : 'Type your message...'}
            />
            <button onClick={() => handleSend()}>{language === 'tr' ? 'Gönder' : 'Send'}</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;