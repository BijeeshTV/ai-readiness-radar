import React from 'react';

function QuizScreen({ question, currentIndex, totalQuestions, onAnswer }) {
    const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;

    return (
        <div className="glass-container">
            <div className="question-counter">
                Question {currentIndex + 1} of {totalQuestions}
            </div>
            <div className="progress-container">
                <div className="progress-bar" style={{ width: `${progressPercent}%` }}></div>
            </div>

            <h2>{question.text}</h2>

            <div className="options-container">
                {question.options.map((option, index) => (
                    <button
                        key={index}
                        className="option-btn"
                        onClick={() => onAnswer(option.isCorrect)}
                    >
                        {option.text}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default QuizScreen;
