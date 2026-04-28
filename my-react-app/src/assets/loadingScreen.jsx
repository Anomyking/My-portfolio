import React from 'react';

function LoadingScreen({ isLoading }) {
    return (
        <div className={`loading-screen ${!isLoading ? 'slide-up' : ''}`}>
            <div className="loader-content">
                <h1 className="loader-title">Aiensley's Portfolio</h1>
                <div className="spinner"></div>
            </div>
        </div>
    );
}

export default LoadingScreen;
