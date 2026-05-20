import React, { useState, useEffect, useRef } from 'react';

// Integrated Song Dataset
const SONGS = {
  uzbek: [
    { title: "🇺🇿 Tohir Sodiqov — Yomg'irlar", url: "https://www.youtube.com/watch?v=-W0MuGvIVJU&list=RD-W0MuGvIVJU&start_radio=1" },
    { title: "🇺🇿 Benom — Eslamading", url: "https://www.youtube.com/watch?v=I1oQMjNbP00&list=RDI1oQMjNbP00&start_radio=1" },
    { title: "🍂 Bakhrom Nazarov — Ayrildim", url: "https://www.youtube.com/watch?v=ZneZaArmQww&list=RDZneZaArmQww&start_radio=1" },
    { title: "💔 Bakhrom Nazarov — Yuraksiz", url: "https://www.youtube.com/watch?v=rPkKgAJQEEc&list=RDrPkKgAJQEEc&start_radio=1" }
  ],
  english: [
    { title: "🇬🇧 Ed Sheeran — Perfect", url: "https://www.youtube.com/watch?v=cNGjD0VG4R8&list=RDcNGjD0VG4R8&start_radio=1" },
    { title: "🇬🇧 Billie Eilish — Ocean Eyes", url: "https://www.youtube.com/watch?v=HQitbbtPZz8&list=RDHQitbbtPZz8&start_radio=1" },
    { title: "🇬🇧 Tom Odell — Another Love", url: "https://www.youtube.com/watch?v=Jkj36B1YuDU&list=RDJkj36B1YuDU&start_radio=1" },
    { title: "🇬🇧 Bruno Mars — Talking to the Moon", url: "https://www.youtube.com/watch?v=P-FrQnI3slU&list=RDP-FrQnI3slU&start_radio=1" },
    { title: "✨ Indila — Love Story", url: "https://www.youtube.com/watch?v=2Bc9ET7XGDg&list=RD2Bc9ET7XGDg&start_radio=1" }
  ],
  russian: [
    { title: "🎵 Jah Khalib — Лиловая", url: "https://www.youtube.com/watch?v=F9gdk5PGdKc&list=RDF9gdk5PGdKc&start_radio=1" },
    { title: "🌙 Navai, MONA — Есенин", url: "https://www.youtube.com/watch?v=HbCyAz0uKOw&list=RDHbCyAz0uKOw&start_radio=1" }
  ]
};

// Full Stage Setup
const STAGES = [
  {
    type: "intro",
    text: "Welcome to our personal space. ❤️\nThis is a small journey through our memories. Are you ready to dive in?",
    options: [{ text: "Yes, let's start! ✨", isCorrect: true }]
  },
  {
    type: "question",
    text: "Stage 1: Remember where we had our very first real long conversation? What was the weather outside?",
    options: [
      { text: "It was raining heavily 🌧️", isCorrect: false },
      { text: "Sunny and clear sky ☀️", isCorrect: true },
      { text: "Freezing cold snow storm ❄️", isCorrect: false }
    ],
    rewardLanguage: "uzbek"
  },
  {
    type: "question",
    text: "Stage 2: What was the color of the shirt I wore on our first official date?",
    options: [
      { text: "Simple White ", isCorrect: true },
      { text: "Deep Navy Blue ", isCorrect: false },
      { text: "Dark Emerald Green ", isCorrect: false }
    ],
    rewardLanguage: "english"
  },
  {
    type: "question",
    text: "Stage 3: Who am i for u?",
    options: [
      { text: "Zo'r odam", isCorrect: false },
      { text: "Bo'magan odam", isCorrect: true },
      { text: "Prosto do'st", isCorrect: false }
    ],
    rewardLanguage: "russian"
  },
  {
    type: "final",
    text: "You've completed our journey! 🎉\nYou proved you remember every tiny chapter of us, Ms.Important❤️",
    options: []
  }
];

export default function App() {
  const [currentStep, setCurrentStep] = useState(0); 
  const [score, setScore] = useState(0);
  const [isWrongAnswerMode, setIsWrongAnswerMode] = useState(false);
  const [unlockedSong, setUnlockedSong] = useState(null);
  const [fadeState, setFadeState] = useState("fade-in");
  
  const canvasRef = useRef(null);
  const currentStageData = STAGES[currentStep];

  // Dynamic Background: HTML5 Canvas Floating Hearts and Stars
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Particle blueprints
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height + canvas.height,
      size: Math.random() * 12 + 6,
      speedY: Math.random() * 0.6 + 0.2,
      speedX: Math.sin(Math.random() * 2) * 0.3,
      alpha: Math.random() * 0.5 + 0.2,
      type: Math.random() > 0.4 ? "heart" : "star"
    }));

    const drawHeart = (ctx, x, y, size) => {
      ctx.beginPath();
      ctx.moveTo(x, y + size / 4);
      ctx.quadraticCurveTo(x, y, x + size / 2, y);
      ctx.quadraticCurveTo(x + size, y, x + size, y + size / 3);
      ctx.quadraticCurveTo(x + size, y + (size * 2) / 3, x + size / 2, y + size);
      ctx.quadraticCurveTo(x, y + (size * 2) / 3, x, y + size / 3);
      ctx.quadraticCurveTo(x, y, x, y + size / 4);
      ctx.closePath();
      ctx.fill();
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        ctx.fillStyle = `rgba(255, 65, 108, ${p.alpha})`;
        p.y -= p.speedY;
        p.x += p.speedX;

        // Recycled floating loop
        if (p.y < -20) {
          p.y = canvas.height + 20;
          p.x = Math.random() * canvas.width;
        }

        if (p.type === "heart") {
          drawHeart(ctx, p.x, p.y, p.size);
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size / 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Soft View Transition Wrapper
  const transitionTo = (action) => {
    setFadeState("fade-out");
    setTimeout(() => {
      action();
      setFadeState("fade-in");
    }, 300);
  };

  const handleOptionClick = (option, rewardLang) => {
    transitionTo(() => {
      if (option.isCorrect) {
        setScore(prev => prev + 1);
        setIsWrongAnswerMode(false);
        
        if (rewardLang && SONGS[rewardLang]) {
          const pool = SONGS[rewardLang];
          const randomTrack = pool[Math.floor(Math.random() * pool.length)];
          setUnlockedSong(randomTrack);
        } else {
          setCurrentStep(prev => prev + 1);
        }
      } else {
        setIsWrongAnswerMode(true);
      }
    });
  };

  const handleNextStage = () => {
    transitionTo(() => {
      setUnlockedSong(null);
      setCurrentStep(prev => prev + 1);
    });
  };

  const handleRestart = () => {
    transitionTo(() => {
      setCurrentStep(0);
      setScore(0);
      setIsWrongAnswerMode(false);
      setUnlockedSong(null);
    });
  };

  return (
    <div className="web-app-container">
      {/* Background canvas element */}
      <canvas ref={canvasRef} className="particles-canvas" />

      <div className="progress-container">
        <div 
          className="progress-bar" 
          style={{ width: `${(currentStep / (STAGES.length - 1)) * 100}%` }}
        />
      </div>

      <div className={`glass-card ${fadeState}`}>
        {unlockedSong ? (
          <div className="reward-layout">
            <div className="pulse-icon">🎵</div>
            <h2 className="glow-text">Correct Answer!</h2>
            <p className="reward-subtext">You unlocked a track dedicated to this memory:</p>
            
            <a href={unlockedSong.url} target="_blank" rel="noopener noreferrer" className="youtube-link-btn">
              🚀 Open Track on YouTube
            </a>
            
            <span className="song-title-display">{unlockedSong.title}</span>
            
            <button className="next-step-btn" onClick={handleNextStage}>
              Continue Journey ➔
            </button>
          </div>
        ) : isWrongAnswerMode ? (
          <div className="error-layout">
            <div className="shake-icon">❌</div>
            <h2>Not quite right...</h2>
            <p>That doesn't match up with my memory notes. Think carefully and try again!</p>
            <button className="retry-btn" onClick={() => transitionTo(() => setIsWrongAnswerMode(false))}>
              🔄 Try Again
            </button>
          </div>
        ) : (
          <div className="gameplay-layout">
            {currentStageData.type === "final" && <div className="heart-icon">💖</div>}
            
            <p className="stage-description-text">{currentStageData.text}</p>
            
            {currentStageData.type !== "intro" && currentStageData.type !== "final" && (
              <div className="score-badge">Current Score: {score} pts</div>
            )}

            <div className="options-vertical-group">
              {currentStageData.options.map((option, index) => (
                <button
                  key={index}
                  className="interactive-option-tile"
                  onClick={() => handleOptionClick(option, currentStageData.rewardLanguage)}
                >
                  {option.text}
                </button>
              ))}
            </div>

            {currentStageData.type === "final" && (
              <button className="restart-btn" onClick={handleRestart}>
                🔄 Replay Our Journey
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}