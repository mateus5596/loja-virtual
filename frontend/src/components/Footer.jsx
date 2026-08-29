import React from 'react';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/logo.jpg" alt="ElectroStore Logomarca" className="brand-logo-badge" />
            <span className="footer-logo-text">ElectroStore</span>
          </div>
          <p className="footer-desc">
            Sua loja de eletrônicos premium. Os melhores produtos de tecnologia mundial com nota fiscal, procedência e garantia oficial.
          </p>
        </div>
        
        <div className="footer-section">
          <h4>Navegação</h4>
          <ul>
            <li><a href="#">Início</a></li>
            <li><a href="#catalogo">Produtos</a></li>
            <li><a href="#">Ofertas da Semana</a></li>
            <li><a href="#">Lançamentos 2026</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Suporte</h4>
          <ul>
            <li><a href="#">Central de Atendimento</a></li>
            <li><a href="#">Rastrear Pedido</a></li>
            <li><a href="#">Trocas e Devoluções</a></li>
            <li><a href="#">Garantia e Assistência</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contato</h4>
          <ul>
            <li className="footer-contact-item">
              <Mail size={14} />
              <span>suporte@electrostore.com</span>
            </li>
            <li className="footer-contact-item">
              <Phone size={14} />
              <span>(11) 4002-8922</span>
            </li>
            <li className="footer-contact-item">
              <MapPin size={14} />
              <span>São Paulo, SP - Brasil</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 ElectroStore Oficial. Todos os direitos reservados.</p>
        <div className="footer-socials">
          {/* Instagram SVG */}
          <a href="#" className="social-link" aria-label="Instagram">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          {/* X / Twitter SVG */}
          <a href="#" className="social-link" aria-label="Twitter X">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          {/* YouTube SVG */}
          <a href="#" className="social-link" aria-label="YouTube">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor"></polygon>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
