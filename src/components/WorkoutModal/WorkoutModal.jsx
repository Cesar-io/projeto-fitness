import React from 'react';
import { Clock, Target, Users, CheckCircle, Play, Download } from 'lucide-react';
import Modal from '../Modal/Modal';
import Button from '../Button/Button';
import './WorkoutModal.css';

const WorkoutModal = ({ isOpen, onClose, workout }) => {
  if (!workout) return null;

  const workoutDetails = {
    1: {
      exercises: [
        { name: "Supino Reto com Barra", sets: "4x8-10", rest: "2-3 min", tips: "Mantenha os pés firmes no chão e controle a descida" },
        { name: "Supino Inclinado com Halteres", sets: "3x10-12", rest: "2 min", tips: "Foque na contração do peitoral superior" },
        { name: "Desenvolvimento com Halteres", sets: "4x8-10", rest: "2-3 min", tips: "Não desça muito os cotovelos" },
        { name: "Elevação Lateral", sets: "3x12-15", rest: "1-2 min", tips: "Movimento controlado, sem balançar o corpo" },
        { name: "Tríceps Pulley", sets: "3x10-12", rest: "1-2 min", tips: "Mantenha os cotovelos fixos" },
        { name: "Tríceps Francês", sets: "3x10-12", rest: "1-2 min", tips: "Cuidado com a articulação do cotovelo" }
      ],
      warmup: "5-10 minutos de aquecimento geral + mobilidade articular",
      cooldown: "Alongamento dos músculos trabalhados por 10 minutos",
      notes: "Treino focado em movimentos de empurrar. Ideal para desenvolvimento do peitoral, ombros e tríceps."
    },
    2: {
      exercises: [
        { name: "Puxada Alta", sets: "4x8-10", rest: "2-3 min", tips: "Puxe até o peito, não atrás da nuca" },
        { name: "Remada Curvada", sets: "4x8-10", rest: "2-3 min", tips: "Mantenha as costas retas" },
        { name: "Remada Unilateral", sets: "3x10-12", rest: "2 min", tips: "Foque na contração das costas" },
        { name: "Pulldown", sets: "3x10-12", rest: "2 min", tips: "Movimento controlado na descida" },
        { name: "Rosca Direta", sets: "3x10-12", rest: "1-2 min", tips: "Não balance o corpo" },
        { name: "Rosca Martelo", sets: "3x10-12", rest: "1-2 min", tips: "Mantenha os cotovelos fixos" }
      ],
      warmup: "5-10 minutos de aquecimento + mobilidade dos ombros",
      cooldown: "Alongamento das costas e bíceps por 10 minutos",
      notes: "Treino focado em movimentos de puxar. Desenvolve a musculatura das costas e bíceps."
    }
  };

  const details = workoutDetails[workout.id] || {
    exercises: [],
    warmup: "Aquecimento adequado antes do treino",
    cooldown: "Alongamento após o treino",
    notes: "Detalhes do treino não disponíveis."
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={workout.title}
      size="large"
    >
      <div className="workout-modal">
        {/* Header com imagem e info básica */}
        <div className="workout-modal__header">
          <div className="workout-modal__image">
            <img src={workout.image} alt={workout.title} />
            <div className="workout-modal__category">{workout.category}</div>
          </div>
          <div className="workout-modal__info">
            <div className="workout-modal__meta">
              <div className="meta-item">
                <Clock size={16} />
                <span>{workout.duration}</span>
              </div>
              <div className="meta-item">
                <Target size={16} />
                <span className={`difficulty difficulty--${workout.difficulty.toLowerCase()}`}>
                  {workout.difficulty}
                </span>
              </div>
              <div className="meta-item">
                <Users size={16} />
                <span>Academia</span>
              </div>
            </div>
            <p className="workout-modal__description">{workout.description}</p>
          </div>
        </div>

        {/* Aquecimento */}
        <div className="workout-section">
          <h3 className="workout-section__title">
            <Play size={20} />
            Aquecimento
          </h3>
          <p className="workout-section__content">{details.warmup}</p>
        </div>

        {/* Lista de Exercícios */}
        <div className="workout-section">
          <h3 className="workout-section__title">
            <CheckCircle size={20} />
            Exercícios ({details.exercises.length})
          </h3>
          <div className="exercises-list">
            {details.exercises.map((exercise, index) => (
              <div key={index} className="exercise-item">
                <div className="exercise-item__header">
                  <span className="exercise-number">{index + 1}</span>
                  <h4 className="exercise-name">{exercise.name}</h4>
                  <span className="exercise-sets">{exercise.sets}</span>
                </div>
                <div className="exercise-item__details">
                  <div className="exercise-rest">
                    <Clock size={14} />
                    <span>Descanso: {exercise.rest}</span>
                  </div>
                  <p className="exercise-tips">💡 {exercise.tips}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Finalização */}
        <div className="workout-section">
          <h3 className="workout-section__title">
            <Target size={20} />
            Finalização
          </h3>
          <p className="workout-section__content">{details.cooldown}</p>
        </div>

        {/* Notas */}
        <div className="workout-section">
          <h3 className="workout-section__title">Observações</h3>
          <p className="workout-section__content">{details.notes}</p>
        </div>

        {/* Actions */}
        <div className="workout-modal__actions">
          <Button variant="primary" size="large">
            <Play size={20} />
            Iniciar Treino
          </Button>
          <Button variant="outline" size="large">
            <Download size={20} />
            Baixar PDF
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default WorkoutModal;
