import React from 'react';
import { Heart, Target, Users, Award, CheckCircle, Zap } from 'lucide-react';
import Button from '../../components/Button/Button';
import './Sobre.css';

const Sobre = () => {
  const benefits = [
    "Aumento da força e resistência muscular",
    "Melhora da composição corporal",
    "Fortalecimento dos ossos e articulações",
    "Redução do risco de doenças crônicas",
    "Melhora da autoestima e confiança",
    "Aumento do metabolismo basal"
  ];

  const values = [
    {
      icon: <Heart size={32} />,
      title: "Paixão pelo Fitness",
      description: "Acreditamos que a musculação é mais que exercício - é um estilo de vida que transforma corpo e mente."
    },
    {
      icon: <Target size={32} />,
      title: "Foco em Resultados",
      description: "Cada treino é desenvolvido com base científica para garantir máxima eficiência e resultados reais."
    },
    {
      icon: <Users size={32} />,
      title: "Comunidade Forte",
      description: "Construímos uma comunidade onde todos se apoiam mutuamente na jornada fitness."
    },
    {
      icon: <Award size={32} />,
      title: "Excelência",
      description: "Buscamos sempre a excelência em tudo que fazemos, desde o conteúdo até o atendimento."
    }
  ];

  const team = [
    {
      name: "Dr. Carlos Silva",
      role: "Educador Físico - CREF 123456",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face",
      description: "Especialista em musculação com 15 anos de experiência em treinamento de força."
    },
    {
      name: "Dra. Ana Santos",
      role: "Nutricionista Esportiva - CRN 78910",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
      description: "Especializada em nutrição esportiva e suplementação para atletas e praticantes."
    },
    {
      name: "Prof. Miguel Costa",
      role: "Personal Trainer - CREF 456789",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      description: "Personal trainer certificado com foco em treinos funcionais e musculação."
    }
  ];

  return (
    <div className="sobre">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero__content">
            <h1 className="hero__title">Sobre o FitStrong</h1>
            <p className="hero__subtitle">
              Somos apaixonados por transformar vidas através da musculação. 
              Nossa missão é democratizar o acesso ao conhecimento fitness de qualidade.
            </p>
          </div>
        </div>
      </section>

      {/* Nossa História */}
      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section__title">Nossa História</h2>
              <p>
                O FitStrong nasceu da paixão por musculação e do desejo de compartilhar 
                conhecimento de qualidade com pessoas que buscam transformar seus corpos 
                e suas vidas através do treinamento de força.
              </p>
              <p>
                Fundado em 2020 por uma equipe de profissionais experientes em educação 
                física e nutrição, o FitStrong rapidamente se tornou referência em 
                conteúdo educacional sobre musculação no Brasil.
              </p>
              <p>
                Hoje, ajudamos milhares de pessoas a alcançarem seus objetivos fitness 
                através de treinos cientificamente embasados, orientação nutricional 
                e uma comunidade engajada e motivadora.
              </p>
            </div>
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop" 
                alt="Academia moderna com equipamentos de musculação"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nossos Valores */}
      <section className="section section--light">
        <div className="container">
          <h2 className="section__title">Nossos Valores</h2>
          <p className="section__subtitle">
            Os princípios que guiam nossa missão de transformar vidas
          </p>
          
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-card__icon">
                  {value.icon}
                </div>
                <h3 className="value-card__title">{value.title}</h3>
                <p className="value-card__description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios da Musculação */}
      <section className="section">
        <div className="container">
          <div className="benefits-content">
            <div className="benefits-text">
              <h2 className="section__title">Benefícios da Musculação</h2>
              <p className="section__subtitle">
                A musculação oferece benefícios que vão muito além da estética
              </p>
              
              <div className="benefits-list">
                {benefits.map((benefit, index) => (
                  <div key={index} className="benefit-item">
                    <CheckCircle className="benefit-icon" size={20} />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
              
              <Button variant="primary" size="large" className="benefits-cta">
                Comece Sua Jornada
              </Button>
            </div>
            <div className="benefits-image">
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=500&fit=crop" 
                alt="Pessoa treinando com halteres"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nossa Equipe */}
      <section className="section section--light">
        <div className="container">
          <h2 className="section__title">Nossa Equipe</h2>
          <p className="section__subtitle">
            Profissionais qualificados dedicados ao seu sucesso
          </p>
          
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-card__image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-card__content">
                  <h3 className="team-card__name">{member.name}</h3>
                  <p className="team-card__role">{member.role}</p>
                  <p className="team-card__description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="section section--primary">
        <div className="container">
          <div className="cta-content text-center">
            <Zap size={64} className="cta-icon" />
            <h2 className="section__title">Pronto para Transformar sua Vida?</h2>
            <p className="section__subtitle">
              Junte-se a nossa comunidade e comece sua jornada de transformação hoje mesmo
            </p>
            <Button variant="secondary" size="large">
              Começar Agora
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sobre;
