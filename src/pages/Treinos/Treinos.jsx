import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import WorkoutModal from '../../components/WorkoutModal/WorkoutModal';
import './Treinos.css';

const Treinos = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [selectedDifficulty, setSelectedDifficulty] = useState('todos');
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const workouts = [
    {
      id: 1,
      title: "Treino Push - Peito, Ombro e Tríceps",
      description: "Treino completo para desenvolver a musculatura do peitoral, deltoides e tríceps com exercícios fundamentais como supino, desenvolvimento e tríceps pulley.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop",
      category: "Push",
      difficulty: "Intermediário",
      duration: "45-60 min"
    },
    {
      id: 2,
      title: "Treino Pull - Costas e Bíceps",
      description: "Desenvolva uma musculatura dorsal forte e bíceps definidos com exercícios como puxada alta, remada e rosca direta.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=250&fit=crop",
      category: "Pull",
      difficulty: "Intermediário",
      duration: "45-60 min"
    },
    {
      id: 3,
      title: "Treino de Pernas - Quadríceps e Glúteos",
      description: "Fortaleça seus membros inferiores com agachamentos, leg press, stiff e exercícios para panturrilhas.",
      image: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=400&h=250&fit=crop",
      category: "Legs",
      difficulty: "Avançado",
      duration: "60-75 min"
    },
    {
      id: 4,
      title: "Treino Full Body para Iniciantes",
      description: "Treino completo para quem está começando, trabalhando todos os grupos musculares em uma única sessão.",
      image: "https://images.unsplash.com/photo-1549476464-37392f717541?w=400&h=250&fit=crop",
      category: "Full Body",
      difficulty: "Iniciante",
      duration: "30-45 min"
    },
    {
      id: 5,
      title: "Treino de Core e Abdômen",
      description: "Fortaleça seu core com exercícios específicos para abdômen, oblíquos e músculos estabilizadores.",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=250&fit=crop",
      category: "Core",
      difficulty: "Intermediário",
      duration: "20-30 min"
    },
    {
      id: 6,
      title: "Treino HIIT com Pesos",
      description: "Combine exercícios de musculação com alta intensidade para queimar gordura e ganhar massa muscular.",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=250&fit=crop",
      category: "HIIT",
      difficulty: "Avançado",
      duration: "25-35 min"
    },
    {
      id: 7,
      title: "Treino de Braços Completo",
      description: "Foque no desenvolvimento dos bíceps e tríceps com exercícios isolados e compostos.",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=250&fit=crop",
      category: "Braços",
      difficulty: "Intermediário",
      duration: "40-50 min"
    },
    {
      id: 8,
      title: "Treino de Ombros e Trapézio",
      description: "Desenvolva ombros largos e definidos com exercícios específicos para deltoides e trapézio.",
      image: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=400&h=250&fit=crop",
      category: "Ombros",
      difficulty: "Intermediário",
      duration: "35-45 min"
    },
    {
      id: 9,
      title: "Treino Funcional com Pesos Livres",
      description: "Movimentos funcionais usando halteres e kettlebells para melhorar força e coordenação.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=250&fit=crop",
      category: "Funcional",
      difficulty: "Avançado",
      duration: "50-60 min"
    }
  ];

  const categories = [
    { value: 'todos', label: 'Todos os Treinos' },
    { value: 'Push', label: 'Push (Empurrar)' },
    { value: 'Pull', label: 'Pull (Puxar)' },
    { value: 'Legs', label: 'Pernas' },
    { value: 'Full Body', label: 'Corpo Inteiro' },
    { value: 'Core', label: 'Core/Abdômen' },
    { value: 'HIIT', label: 'HIIT' },
    { value: 'Braços', label: 'Braços' },
    { value: 'Ombros', label: 'Ombros' },
    { value: 'Funcional', label: 'Funcional' }
  ];

  const difficulties = [
    { value: 'todos', label: 'Todos os Níveis' },
    { value: 'Iniciante', label: 'Iniciante' },
    { value: 'Intermediário', label: 'Intermediário' },
    { value: 'Avançado', label: 'Avançado' }
  ];

  const filteredWorkouts = workouts.filter(workout => {
    const matchesSearch = workout.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workout.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'todos' || workout.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'todos' || workout.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const handleWorkoutClick = (workout) => {
    setSelectedWorkout(workout);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedWorkout(null);
  };

  return (
    <div className="treinos">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero__content">
            <h1 className="hero__title">Biblioteca de Treinos</h1>
            <p className="hero__subtitle">
              Descubra treinos personalizados para todos os níveis. 
              Do iniciante ao avançado, temos o treino perfeito para você.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="filters-section">
        <div className="container">
          <div className="filters">
            {/* Search */}
            <div className="search-box">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Buscar treinos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            {/* Category Filter */}
            <div className="filter-group">
              <label className="filter-label">
                <Filter size={16} />
                Categoria
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div className="filter-group">
              <label className="filter-label">Nível</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="filter-select"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty.value} value={difficulty.value}>
                    {difficulty.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            <Button
              variant="ghost"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('todos');
                setSelectedDifficulty('todos');
              }}
            >
              Limpar Filtros
            </Button>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="results-section">
        <div className="container">
          <div className="results-header">
            <h2 className="results-title">
              {filteredWorkouts.length} treino{filteredWorkouts.length !== 1 ? 's' : ''} encontrado{filteredWorkouts.length !== 1 ? 's' : ''}
            </h2>
          </div>

          {filteredWorkouts.length > 0 ? (
            <div className="cards-grid">
              {filteredWorkouts.map((workout) => (
                <Card
                  key={workout.id}
                  title={workout.title}
                  description={workout.description}
                  image={workout.image}
                  category={workout.category}
                  difficulty={workout.difficulty}
                  duration={workout.duration}
                  onLearnMore={() => handleWorkoutClick(workout)}
                />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h3>Nenhum treino encontrado</h3>
              <p>Tente ajustar os filtros ou buscar por outros termos.</p>
              <Button
                variant="primary"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('todos');
                  setSelectedDifficulty('todos');
                }}
              >
                Ver Todos os Treinos
              </Button>
            </div>
          )}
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

export default Treinos;
