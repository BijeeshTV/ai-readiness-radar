import React from 'react';

function WelcomeScreen({ onStart }) {
    return (
        <div className="glass-container" style={{ textAlign: 'center' }}>
            <h1>AI Readiness Radar</h1>
            <p>
                Discover your AI Literacy Level. Complete this 10-question self-assessment
                to see if you are a Beginner, Practitioner, or Leader in the world of
                Artificial Intelligence.
            </p>
            <button className="btn" onClick={onStart}>
                Start Assessment
            </button>
        </div>
    );
}

export default WelcomeScreen;
