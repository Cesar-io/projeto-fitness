import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, Users, Award, TrendingUp, Dumbbell, Heart, Zap } from 'lucide-react';
import Button from '../../components/Button/Button';
import Card from '../../components/Card/Card';
import WorkoutModal from '../../components/WorkoutModal/WorkoutModal';
import './Home.css';

const Home = () => {
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const featuredWorkouts = [
    {
      id: 1,
      title: "Treino Push - Peito, Ombro e Tríceps",
      description: "Treino completo para desenvolver a musculatura do peitoral, deltoides e tríceps com exercícios fundamentais.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop",
      category: "Push",
      difficulty: "Intermediário",
      duration: "45-60 min"
    },
    {
      id: 2,
      title: "Treino Pull - Costas e Bíceps",
      description: "Desenvolva uma musculatura dorsal forte e bíceps definidos com este treino focado em movimentos de puxada.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=250&fit=crop",
      category: "Pull",
      difficulty: "Intermediário",
      duration: "45-60 min"
    },
    {
      id: 3,
      title: "Treino de Pernas - Quadríceps e Glúteos",
      description: "Fortaleça seus membros inferiores com exercícios que trabalham quadríceps, glúteos e panturrilhas.",
      image: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=400&h=250&fit=crop",
      category: "Legs",
      difficulty: "Avançado",
      duration: "60-75 min"
    }
  ];

  const stats = [
    { number: "500+", label: "Exercícios Disponíveis" },
    { number: "50+", label: "Treinos Completos" },
    { number: "10k+", label: "Pessoas Treinando" },
    { number: "95%", label: "Taxa de Satisfação" }
  ];

  const features = [
    {
      icon: <Target size={32} />,
      title: "Treinos Personalizados",
      description: "Programas adaptados ao seu nível de experiência e objetivos específicos."
    },
    {
      icon: <Users size={32} />,
      title: "Comunidade Ativa",
      description: "Conecte-se com outros praticantes e compartilhe sua jornada fitness."
    },
    {
      icon: <Award size={32} />,
      title: "Instrutores Certificados",
      description: "Conteúdo desenvolvido por profissionais qualificados em educação física."
    }
  ];

  const handleWorkoutClick = (workout) => {
    setSelectedWorkout(workout);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedWorkout(null);
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero__content fade-in">
            <h1 className="hero__title">
              Transforme Seu Corpo com
              <span className="hero__highlight"> Musculação</span>
            </h1>
            <p className="hero__subtitle">
              Descubra o poder da musculação com treinos científicos, técnicas corretas 
              e orientação profissional. Sua jornada fitness começa aqui.
            </p>
            <div className="hero__actions">
              <Button variant="secondary" size="large">
                Começar Agora
              </Button>
              <Link to="/treinos">
                <Button variant="outline" size="large">
                  Ver Treinos
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section">
        <div className="container">
          <div className="stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat fade-in">
                <span className="stat__number">{stat.number}</span>
                <span className="stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section section--light">
        <div className="container">
          <h2 className="section__title">Por que Escolher o FitStrong?</h2>
          <p className="section__subtitle">
            Oferecemos tudo que você precisa para alcançar seus objetivos na musculação
          </p>
          
          <div className="features">
            {features.map((feature, index) => (
              <div key={index} className="feature fade-in">
                <div className="feature__icon">
                  {feature.icon}
                </div>
                <h3 className="feature__title">{feature.title}</h3>
                <p className="feature__description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Workouts */}
      <section className="section">
        <div className="container">
          <h2 className="section__title">Treinos em Destaque</h2>
          <p className="section__subtitle">
            Experimente nossos treinos mais populares e eficazes
          </p>
          
          <div className="cards-grid">
            {featuredWorkouts.map((workout) => (
              <Card
                key={workout.id}
                title={workout.title}
                description={workout.description}
                image={workout.image}
                category={workout.category}
                difficulty={workout.difficulty}
                duration={workout.duration}
                onLearnMore={() => handleWorkoutClick(workout)}
                className="card--featured"
              />
            ))}
          </div>
          
          <div className="text-center" style={{ marginTop: '40px' }}>
            <Link to="/treinos">
              <Button variant="primary" size="large">
                Ver Todos os Treinos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section section--primary">
        <div className="container">
          <div className="cta-content text-center">
            <h2 className="section__title">Pronto para Começar?</h2>
            <p className="section__subtitle">
              Junte-se a milhares de pessoas que já transformaram seus corpos conosco
            </p>
            <div className="hero__actions">
              <Button variant="secondary" size="large">
                Criar Conta Grátis
              </Button>
              <Link to="/contato">
                <Button variant="outline" size="large">
                  Falar Conosco
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <WorkoutModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        workout={selectedWorkout}
      />
    </div>
  );
};

export default Home;
