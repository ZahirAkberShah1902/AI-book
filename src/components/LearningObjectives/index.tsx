import React from 'react';
import styles from './styles.module.css';

interface LearningObjectivesProps {
  objectives: string[];
}

export default function LearningObjectives({ objectives }: LearningObjectivesProps): JSX.Element {
  return (
    <div className={styles.learningObjectives}>
      <h3>
        <span role="img" aria-label="target">🎯</span> Learning Objectives
      </h3>
      <p>By the end of this lesson, you will be able to:</p>
      <ul>
        {objectives.map((objective, index) => (
          <li key={index}>{objective}</li>
        ))}
      </ul>
    </div>
  );
}
