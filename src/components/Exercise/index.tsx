import React from 'react';
import styles from './styles.module.css';

interface ExerciseProps {
  title: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  objectives: string[];
  prerequisites?: string[];
  children: React.ReactNode;
}

const difficultyColors = {
  beginner: '#28a745',
  intermediate: '#ffc107',
  advanced: '#dc3545',
};

export default function Exercise({
  title,
  difficulty,
  duration,
  objectives,
  prerequisites = [],
  children,
}: ExerciseProps): JSX.Element {
  return (
    <div className={styles.exercise}>
      <div className={styles.exerciseHeader}>
        <h4>{title}</h4>
        <div className={styles.exerciseMeta}>
          <span
            className={styles.exerciseBadge}
            style={{ backgroundColor: difficultyColors[difficulty] }}
          >
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </span>
          <span className={styles.exerciseBadge}>
            <span role="img" aria-label="clock">⏱️</span> {duration}
          </span>
        </div>
      </div>
      <div className={styles.exerciseContent}>
        <div className={styles.exerciseObjectives}>
          <h5><span role="img" aria-label="target">🎯</span> What You'll Accomplish</h5>
          <ul>
            {objectives.map((objective, index) => (
              <li key={index}>{objective}</li>
            ))}
          </ul>
        </div>

        {prerequisites.length > 0 && (
          <div className={styles.exercisePrerequisites}>
            <h5><span role="img" aria-label="checklist">✅</span> Prerequisites</h5>
            <ul>
              {prerequisites.map((prereq, index) => (
                <li key={index}>{prereq}</li>
              ))}
            </ul>
          </div>
        )}

        <div className={styles.exerciseSteps}>
          {children}
        </div>
      </div>
    </div>
  );
}
