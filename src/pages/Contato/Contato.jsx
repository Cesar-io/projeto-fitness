import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import Button from '../../components/Button/Button';
import './Contato.css';

const Contato = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envio do formulário
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Limpar status após 5 segundos
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: "Email",
      info: "contato@fitstrong.com",
      description: "Resposta em até 24 horas"
    },
    {
      icon: <Phone size={24} />,
      title: "Telefone",
      info: "(11) 99999-9999",
      description: "Seg-Sex: 8h às 18h"
    },
    {
      icon: <MapPin size={24} />,
      title: "Localização",
      info: "São Paulo, SP",
      description: "Brasil"
    },
    {
      icon: <Clock size={24} />,
      title: "Horário de Atendimento",
      info: "Segunda a Sexta",
      description: "8:00 - 18:00"
    }
  ];

  const faqs = [
    {
      question: "Como posso começar a treinar?",
      answer: "Recomendamos começar com nossos treinos para iniciantes e consultar um profissional de educação física."
    },
    {
      question: "Os treinos são gratuitos?",
      answer: "Sim! Oferecemos uma ampla biblioteca de treinos gratuitos para todos os níveis."
    },
    {
      question: "Preciso de equipamentos especiais?",
      answer: "Temos treinos para todos os cenários: academia completa, equipamentos básicos ou apenas peso corporal."
    },
    {
      question: "Como posso acompanhar meu progresso?",
      answer: "Recomendamos manter um diário de treinos e tirar fotos de progresso regularmente."
    }
  ];

  return (
    <div className="contato">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero__content">
            <h1 className="hero__title">Entre em Contato</h1>
            <p className="hero__subtitle">
              Tem dúvidas sobre treinos ou precisa de orientação? 
              Nossa equipe está aqui para ajudar você a alcançar seus objetivos.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section">
        <div className="container">
          <div className="contact-info-grid">
            {contactInfo.map((item, index) => (
              <div key={index} className="contact-info-card">
                <div className="contact-info-card__icon">
                  {item.icon}
                </div>
                <h3 className="contact-info-card__title">{item.title}</h3>
                <p className="contact-info-card__info">{item.info}</p>
                <p className="contact-info-card__description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section section--light">
        <div className="container">
          <div className="contact-content">
            <div className="contact-form-section">
              <h2 className="section__title">Envie sua Mensagem</h2>
              <p className="section__subtitle">
                Preencha o formulário abaixo e entraremos em contato o mais breve possível
              </p>

              {submitStatus === 'success' && (
                <div className="success-message">
                  <MessageCircle size={20} />
                  <span>Mensagem enviada com sucesso! Responderemos em breve.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Nome Completo</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Assunto</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="form-select"
                  >
                    <option value="">Selecione um assunto</option>
                    <option value="duvida-treino">Dúvida sobre Treino</option>
                    <option value="sugestao">Sugestão</option>
                    <option value="problema-tecnico">Problema Técnico</option>
                    <option value="parceria">Parceria</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Mensagem</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="6"
                    className="form-textarea"
                    placeholder="Descreva sua dúvida ou mensagem..."
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="large"
                  disabled={isSubmitting}
                  className="submit-button"
                >
                  {isSubmitting ? (
                    <>Enviando...</>
                  ) : (
                    <>
                      <Send size={20} />
                      Enviar Mensagem
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* FAQ Section */}
            <div className="faq-section">
              <h3 className="faq-title">Perguntas Frequentes</h3>
              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <div key={index} className="faq-item">
                    <h4 className="faq-question">{faq.question}</h4>
                    <p className="faq-answer">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section section--primary">
        <div className="container">
          <div className="cta-content text-center">
            <h2 className="section__title">Precisa de Ajuda Imediata?</h2>
            <p className="section__subtitle">
              Nossa comunidade no Discord está sempre ativa para tirar dúvidas e compartilhar experiências
            </p>
            <Button variant="secondary" size="large">
              Entrar no Discord
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contato;
