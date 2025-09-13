import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          {/* Logo e Descrição */}
          <div className="footer__section">
            <div className="footer__logo">
              <Dumbbell className="footer__logo-icon" />
              <span className="footer__logo-text">FitStrong</span>
            </div>
            <p className="footer__description">
              Seu guia completo para musculação. Aprenda técnicas corretas, 
              descubra treinos eficazes e transforme seu corpo com segurança.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="footer__social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="footer__social-link" aria-label="YouTube">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div className="footer__section">
            <h3 className="footer__title">Links Rápidos</h3>
            <ul className="footer__links">
              <li><Link to="/" className="footer__link">Home</Link></li>
              <li><Link to="/sobre" className="footer__link">Sobre</Link></li>
              <li><Link to="/treinos" className="footer__link">Treinos</Link></li>
              <li><Link to="/contato" className="footer__link">Contato</Link></li>
            </ul>
          </div>

          {/* Categorias */}
          <div className="footer__section">
            <h3 className="footer__title">Categorias</h3>
            <ul className="footer__links">
              <li><a href="#" className="footer__link">Treino para Iniciantes</a></li>
              <li><a href="#" className="footer__link">Treino Intermediário</a></li>
              <li><a href="#" className="footer__link">Treino Avançado</a></li>
              <li><a href="#" className="footer__link">Nutrição</a></li>
            </ul>
          </div>

          {/* Contato */}
          <div className="footer__section">
            <h3 className="footer__title">Contato</h3>
            <div className="footer__contact">
              <div className="footer__contact-item">
                <Mail size={16} />
                <span>contato@fitstrong.com</span>
              </div>
              <div className="footer__contact-item">
                <Phone size={16} />
                <span>(11) 99999-9999</span>
              </div>
              <div className="footer__contact-item">
                <MapPin size={16} />
                <span>São Paulo, SP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer__bottom">
          <div className="footer__copyright">
            <p>&copy; {currentYear} FitStrong. Todos os direitos reservados.</p>
          </div>
          <div className="footer__legal">
            <a href="#" className="footer__legal-link">Política de Privacidade</a>
            <a href="#" className="footer__legal-link">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
