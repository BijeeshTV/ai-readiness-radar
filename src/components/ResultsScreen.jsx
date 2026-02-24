import React from 'react';

function ResultsScreen({ score, totalQuestions, resultData, onRestart }) {
    const { level, description, color } = resultData;

    return (
        <div className="glass-container results-header">
            <h2>Assessment Complete!</h2>
            <p>Your Final Score</p>

            <div className="score-display">
                {score}/{totalQuestions}
            </div>

            <div
                className="level-badge"
                style={{
                    backgroundColor: `${color}20`, // 20% opacity background
                    color: color,
                    border: `1px solid ${color}`
                }}
            >
                Rank: {level}
            </div>

            <p style={{ marginTop: '1rem', marginBottom: '2.5rem', fontSize: '1.25rem' }}>
                {description}
            </p>

            <button className="btn" onClick={onRestart}>
                Retake Assessment
            </button>
        </div>
    );
}

export default ResultsScreen;
