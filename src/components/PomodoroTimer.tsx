import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, Crown, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";

interface PomodoroTimerProps {
  onSessionComplete: () => void;
}

const FOCUS_TIME = 25 * 60; // 25 minutes in seconds
const BREAK_TIME = 5 * 60; // 5 minutes in seconds

export function PomodoroTimer({ onSessionComplete }: PomodoroTimerProps) {
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessionPaused, setSessionPaused] = useState(false);
  const [showCrownReward, setShowCrownReward] = useState(false);

  const totalTime = isBreak ? BREAK_TIME : FOCUS_TIME;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleComplete = useCallback(() => {
    if (!isBreak && !sessionPaused) {
      // Focus session completed without pausing - Award crown!
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#FFD700', '#FFA500', '#58CC02', '#1CB0F6'],
      });
      
      setShowCrownReward(true);
      setTimeout(() => setShowCrownReward(false), 2000);
      onSessionComplete();
    }
    
    // Switch modes
    setIsBreak(prev => !prev);
    setTimeLeft(isBreak ? FOCUS_TIME : BREAK_TIME);
    setIsRunning(false);
    setSessionPaused(false);
  }, [isBreak, sessionPaused, onSessionComplete]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleComplete();
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, handleComplete]);

  const toggleTimer = () => {
    if (isRunning) {
      setSessionPaused(true);
    }
    setIsRunning(prev => !prev);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(isBreak ? BREAK_TIME : FOCUS_TIME);
    setSessionPaused(false);
  };

  // Circle dimensions
  const size = 240;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      className="bg-card rounded-3xl border-2 border-border/50 p-8 shadow-playful-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex flex-col items-center">
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          {isBreak ? (
            <>
              <Coffee className="w-6 h-6 text-secondary" />
              <h2 className="text-xl font-bold text-foreground">Break Time</h2>
            </>
          ) : (
            <>
              <motion.div
                animate={isRunning ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 1, repeat: Infinity }}
              >
                🎯
              </motion.div>
              <h2 className="text-xl font-bold text-foreground">Focus Mode</h2>
            </>
          )}
        </div>

        {/* Timer Circle */}
        <div className="relative">
          <svg width={size} height={size} className="transform -rotate-90">
            {/* Background circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth={strokeWidth}
            />
            {/* Progress circle */}
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={isBreak ? "hsl(var(--secondary))" : "hsl(var(--primary))"}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={isRunning && !isBreak ? "drop-shadow-[0_0_10px_hsl(var(--primary-glow))]" : ""}
            />
          </svg>

          {/* Time Display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              className="text-5xl font-extrabold text-foreground tabular-nums"
              key={timeLeft}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.1 }}
            >
              {formatTime(timeLeft)}
            </motion.span>
            {sessionPaused && !isBreak && (
              <span className="text-sm text-muted-foreground mt-1">
                (Paused - no crown)
              </span>
            )}
          </div>
        </div>

        {/* Crown Reward Animation */}
        <AnimatePresence>
          {showCrownReward && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="bg-gold/20 backdrop-blur-sm rounded-3xl p-8 flex flex-col items-center">
                <motion.div
                  animate={{ rotate: [0, -10, 10, 0], y: [0, -5, 0] }}
                  transition={{ duration: 0.5, repeat: 2 }}
                >
                  <Crown className="w-16 h-16 text-gold" />
                </motion.div>
                <span className="text-2xl font-bold text-gold mt-2">
                  +1 Focus Crown!
                </span>
                <span className="text-lg font-bold text-xp">+50 XP</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center gap-4 mt-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={resetTimer}
            className="text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="w-6 h-6" />
          </Button>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={toggleTimer}
              variant={isBreak ? "secondary" : "default"}
              size="lg"
              className="min-w-[160px]"
            >
              {isRunning ? (
                <>
                  <Pause className="w-5 h-5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  {timeLeft === totalTime ? "Start Focus" : "Resume"}
                </>
              )}
            </Button>
          </motion.div>

          <div className="w-12" /> {/* Spacer for symmetry */}
        </div>

        {/* Tip */}
        <p className="text-sm text-muted-foreground mt-6 text-center max-w-xs">
          {isBreak 
            ? "Take a well-deserved break! Stretch, hydrate, relax." 
            : "Complete a full session without pausing to earn a Focus Crown! 👑"
          }
        </p>
      </div>
    </motion.div>
  );
}
