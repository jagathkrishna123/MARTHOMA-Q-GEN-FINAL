import React from 'react';

const Logo = ({ className = "w-12 h-12" }) => {
    return (
        <div className={`relative flex items-center justify-center ${className}`}>
            <svg
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-md"
            >
                {/* Background Circle with Gradient */}
                <defs>
                    <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2563eb" />
                        <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Document Shape */}
                <path
                    d="M30 20H60L75 35V80C75 82.7614 72.7614 85 70 85H30C27.2386 85 25 82.7614 25 80V25C25 22.2386 27.2386 20 30 20Z"
                    fill="white"
                    stroke="url(#logoGradient)"
                    strokeWidth="4"
                    strokeLinejoin="round"
                />

                {/* AI Sparkle/Star */}
                <path
                    d="M75 25L77.5 30L82.5 32.5L77.5 35L75 40L72.5 35L67.5 32.5L72.5 30L75 25Z"
                    fill="#facc15"
                    filter="url(#glow)"
                >
                    <animate
                        attributeName="opacity"
                        values="1;0.5;1"
                        dur="2s"
                        repeatCount="indefinite"
                    />
                </path>

                {/* Question Mark */}
                <path
                    d="M50 40C52.2091 40 54 41.7909 54 44C54 46.2091 52.2091 48 50 48C47.7909 48 46 49.7909 46 52H46M50 63H50.01"
                    stroke="url(#logoGradient)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                {/* Bottom Lines representing 'Notes' */}
                <line x1="35" y1="70" x2="65" y2="70" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
                <line x1="35" y1="75" x2="55" y2="75" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            </svg>
        </div>
    );
};

export default Logo;
