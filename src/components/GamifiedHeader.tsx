import { motion } from "framer-motion";
import { Flame, Gem, Crown, Zap } from "lucide-react";

interface GamifiedHeaderProps {
  streak: number;
  diamonds: number;
  xp: number;
  level: number;
  crowns: number;
}

const levelTitles = [
  "Newcomer",
  "Task Rookie",
  "Focus Starter",
  "Habit Builder",
  "Consistency Apprentice",
  "Flow Seeker",
  "Productivity Pro",
  "Master of Focus",
  "Atomic Legend",
  "Time Wizard",
];

export function GamifiedHeader({ streak, diamonds, xp, level, crowns }: GamifiedHeaderProps) {
  const xpForNextLevel = level * 100;
  const progress = (xp % 100) / 100;
  const levelTitle = levelTitles[Math.min(level - 1, levelTitles.length - 1)];

  return (
    <header className="w-full bg-card border-b-2 border-border/50 shadow-playful">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          {/* Logo & Title */}
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <motion.div
              className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"
              whileHover={{ rotate: 10, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Zap className="w-6 h-6 text-primary-foreground" />
            </motion.div>
            <h1 className="text-xl font-extrabold text-foreground">
              Atomic<span className="text-primary">Focus</span>
            </h1>
          </motion.div>

          {/* Stats Row */}
          <div className="flex items-center gap-3 sm:gap-6">
            {/* Streak */}
            <motion.div
              className="flex items-center gap-2 bg-streak/10 px-3 py-2 rounded-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <motion.div
                animate={{ 
                  scale: streak > 0 ? [1, 1.2, 1] : 1,
                }}
                transition={{ 
                  duration: 0.5,
                  repeat: streak > 0 ? Infinity : 0,
                  repeatDelay: 2,
                }}
              >
                <Flame className={`w-6 h-6 ${streak > 0 ? 'text-streak' : 'text-muted-foreground'}`} />
              </motion.div>
              <span className="font-bold text-foreground">{streak}</span>
            </motion.div>

            {/* Diamonds */}
            <motion.div
              className="flex items-center gap-2 bg-gem/10 px-3 py-2 rounded-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Gem className="w-6 h-6 text-gem" />
              </motion.div>
              <span className="font-bold text-foreground">{diamonds}</span>
            </motion.div>

            {/* Crowns */}
            <motion.div
              className="flex items-center gap-2 bg-gold/10 px-3 py-2 rounded-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Crown className="w-6 h-6 text-gold" />
              <span className="font-bold text-foreground">{crowns}</span>
            </motion.div>
          </div>
        </div>

        {/* Level Progress Bar */}
        <motion.div
          className="mt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-muted-foreground">
              Level {level}: {levelTitle}
            </span>
            <span className="text-sm font-bold text-primary">
              {xp % 100} / 100 XP
            </span>
          </div>
          <div className="h-4 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-primary-glow rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </motion.div>
      </div>
    </header>
  );
}
