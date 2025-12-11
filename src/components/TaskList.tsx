import { motion, AnimatePresence } from "framer-motion";
import { Check, Trash2, Sword, Star } from "lucide-react";
import confetti from "canvas-confetti";

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  xpReward: number;
  diamondReward: number;
}

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onCompleteReward: (xp: number, diamonds: number) => void;
}

interface FloatingReward {
  id: string;
  xp: number;
  diamonds: number;
}

import { useState } from "react";

export function TaskList({ tasks, onToggleTask, onDeleteTask, onCompleteReward }: TaskListProps) {
  const [floatingRewards, setFloatingRewards] = useState<FloatingReward[]>([]);

  const handleComplete = (task: Task) => {
    if (task.completed) return;

    // Trigger confetti
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#58CC02', '#1CB0F6', '#FF9600', '#CE82FF'],
    });

    // Add floating reward
    const rewardId = `reward-${Date.now()}`;
    setFloatingRewards(prev => [...prev, { 
      id: rewardId, 
      xp: task.xpReward, 
      diamonds: task.diamondReward 
    }]);

    // Remove floating reward after animation
    setTimeout(() => {
      setFloatingRewards(prev => prev.filter(r => r.id !== rewardId));
    }, 1000);

    // Call the handlers
    onCompleteReward(task.xpReward, task.diamondReward);
    onToggleTask(task.id);
  };

  if (tasks.length === 0) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center py-16 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <motion.div
          className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6"
          animate={{ 
            y: [0, -10, 0],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Sword className="w-12 h-12 text-primary" />
        </motion.div>
        <h3 className="text-xl font-bold text-foreground mb-2">
          Ready to build your system?
        </h3>
        <p className="text-muted-foreground max-w-sm">
          Add your first quest above and start your journey to atomic productivity!
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3 relative">
      {/* Floating Rewards */}
      <AnimatePresence>
        {floatingRewards.map(reward => (
          <motion.div
            key={reward.id}
            className="absolute left-1/2 top-0 z-50 pointer-events-none flex gap-3"
            initial={{ opacity: 1, y: 0, x: "-50%" }}
            animate={{ opacity: 0, y: -60 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="text-lg font-bold text-xp bg-xp/20 px-3 py-1 rounded-full">
              +{reward.xp} XP
            </span>
            <span className="text-lg font-bold text-gem bg-gem/20 px-3 py-1 rounded-full">
              +{reward.diamonds} 💎
            </span>
          </motion.div>
        ))}
      </AnimatePresence>

      <AnimatePresence mode="popLayout">
        {tasks.map((task, index) => (
          <motion.div
            key={task.id}
            layout
            initial={{ opacity: 0, x: -20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            transition={{ 
              duration: 0.3,
              delay: index * 0.05,
              layout: { duration: 0.3 }
            }}
            className={`group relative bg-card rounded-2xl border-2 p-4 transition-all duration-200 ${
              task.completed 
                ? 'border-primary/30 bg-primary/5' 
                : 'border-border hover:border-primary/50 hover:shadow-playful'
            }`}
          >
            <div className="flex items-center gap-4">
              {/* Checkbox */}
              <motion.button
                onClick={() => handleComplete(task)}
                className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all ${
                  task.completed
                    ? 'bg-primary border-primary'
                    : 'border-muted-foreground/30 hover:border-primary hover:bg-primary/10'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {task.completed && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  >
                    <Check className="w-5 h-5 text-primary-foreground" />
                  </motion.div>
                )}
              </motion.button>

              {/* Task Content */}
              <div className="flex-1">
                <p className={`font-bold text-lg transition-all ${
                  task.completed 
                    ? 'text-muted-foreground line-through' 
                    : 'text-foreground'
                }`}>
                  {task.text}
                </p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs font-bold text-xp/80 flex items-center gap-1">
                    <Star className="w-3 h-3" /> +{task.xpReward} XP
                  </span>
                  <span className="text-xs font-bold text-gem/80">
                    +{task.diamondReward} 💎
                  </span>
                </div>
              </div>

              {/* Delete Button */}
              <motion.button
                onClick={() => onDeleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Trash2 className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
