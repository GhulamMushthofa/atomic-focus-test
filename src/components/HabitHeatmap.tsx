import { motion } from "framer-motion";
import { Flame } from "lucide-react";

interface HabitHeatmapProps {
  activityData: number[]; // Array of 7 numbers representing activity levels (0-4) for last 7 days
  streak: number;
}

const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const getActivityColor = (level: number): string => {
  switch (level) {
    case 0: return 'bg-muted';
    case 1: return 'bg-primary/30';
    case 2: return 'bg-primary/50';
    case 3: return 'bg-primary/75';
    case 4: return 'bg-primary';
    default: return 'bg-muted';
  }
};

const getActivityLabel = (level: number): string => {
  switch (level) {
    case 0: return 'No activity';
    case 1: return 'Light activity';
    case 2: return 'Moderate activity';
    case 3: return 'Good activity';
    case 4: return 'Excellent activity';
    default: return 'No activity';
  }
};

export function HabitHeatmap({ activityData, streak }: HabitHeatmapProps) {
  // Get current day of week (0 = Sunday, need to adjust for Monday start)
  const today = new Date().getDay();
  const adjustedToday = today === 0 ? 6 : today - 1; // Convert to Monday = 0

  return (
    <motion.div
      className="bg-card rounded-3xl border-2 border-border/50 p-6 shadow-playful"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Flame className="w-6 h-6 text-streak" />
          <h2 className="text-xl font-bold text-foreground">Your Consistency</h2>
        </div>
        {streak > 0 && (
          <motion.div
            className="flex items-center gap-2 bg-streak/10 px-4 py-2 rounded-xl"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Flame className="w-5 h-5 text-streak" />
            <span className="font-bold text-streak">{streak} day streak!</span>
          </motion.div>
        )}
      </div>

      {/* Heatmap Grid */}
      <div className="grid grid-cols-7 gap-2">
        {activityData.map((level, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + index * 0.05 }}
          >
            <span className={`text-xs font-bold ${
              index === adjustedToday ? 'text-primary' : 'text-muted-foreground'
            }`}>
              {dayLabels[index]}
            </span>
            <motion.div
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${getActivityColor(level)} ${
                index === adjustedToday ? 'ring-2 ring-primary ring-offset-2 ring-offset-card' : ''
              }`}
              whileHover={{ scale: 1.15, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              title={getActivityLabel(level)}
            />
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-6 pt-4 border-t border-border/50">
        <span className="text-xs text-muted-foreground">Less</span>
        {[0, 1, 2, 3, 4].map(level => (
          <div
            key={level}
            className={`w-4 h-4 rounded-md ${getActivityColor(level)}`}
            title={getActivityLabel(level)}
          />
        ))}
        <span className="text-xs text-muted-foreground">More</span>
      </div>

      {/* Motivational Message */}
      <motion.p
        className="text-center text-sm font-bold text-primary mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {streak >= 7 
          ? "🔥 Incredible! You're on fire!" 
          : streak >= 3 
            ? "💪 Keep it up! The chain is growing!"
            : "🚀 Don't break the chain!"}
      </motion.p>
    </motion.div>
  );
}
