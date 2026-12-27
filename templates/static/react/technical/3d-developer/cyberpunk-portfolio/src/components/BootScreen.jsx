import React, { useState, useEffect } from 'react';
const BootScreen = ({ onComplete }) => {
    const [lines, setLines] = useState([]);
    const [showCursor, setShowCursor] = useState(true);
    const bootSequence = [
        "INITIALIZING CORE SYSTEMS...",
        "LOADING NEURAL NETWORKS...",
        "ESTABLISHING UPLINK...",
        "BYPASSING SECURITY PROTOCOLS...",
        "ACCESS GRANTED.",
        "WELCOME TO COMMAND CENTER."
    ];
    useEffect(() => {
        let currentLine = 0;
        const interval = setInterval(() => {
            if (currentLine < bootSequence.length) {
                setLines(prev => [...prev, bootSequence[currentLine]]);
                currentLine++;
            } else {
                clearInterval(interval);
                setTimeout(onComplete, 1000);
            }
        }, 500);
        return () => clearInterval(interval);
    }, [onComplete]);
    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 400);
        return () => clearInterval(cursorInterval);
    }, []);
    return (
        <div className="fixed inset-0 z-50 flex flex-col p-8 font-mono text-green-500 bg-black">
            {lines.map((line, i) => (
                <div key={i} className="mb-2 text-glow">{`> ${line}`}</div>
            ))}
            <div className={`mt-2 ${showCursor ? 'opacity-100' : 'opacity-0'}`}>_</div>
        </div>
    );
};
export default BootScreen;
