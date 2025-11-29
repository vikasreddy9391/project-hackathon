import React from 'react';

const CircularProgress = ({
    percentage,
    size = 60,
    strokeWidth = 6,
    color = 'var(--primary-color)',
    trackColor = '#e2e8f0',
    showText = true,
    fontSize = '0.85rem'
}) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div
            className="circular-progress-container"
            style={{
                width: size,
                height: size,
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                style={{ transform: 'rotate(-90deg)' }}
            >
                {/* Track Circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={trackColor}
                    strokeWidth={strokeWidth}
                />
                {/* Progress Circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                />
            </svg>
            {showText && (
                <div
                    className="circular-progress-text"
                    style={{
                        position: 'absolute',
                        fontSize: fontSize,
                        fontWeight: '600',
                        color: 'var(--text-primary)'
                    }}
                >
                    {Math.round(percentage)}%
                </div>
            )}
        </div>
    );
};

export default CircularProgress;
