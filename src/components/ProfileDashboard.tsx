import { motion } from "framer-motion";
import { Flame, Clock, Target, TrendingUp, Award, Crown, Gem } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import ConsistencyGrid from "./ConsistencyGrid";
import StatsCard from "./StatsCard";

interface ProfileDashboardProps {
  crowns: number;
  diamonds: number;
  streak: number;
}

const ProfileDashboard = ({ crowns, diamonds, streak }: ProfileDashboardProps) => {
  // Mock stats data
  const stats = {
    currentStreak: streak,
    totalFocusHours: 45.5,
    tasksCrushed: 128,
    completionRate: 92,
    currentXP: 750,
    nextLevelXP: 1000,
    level: 5,
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* User Identity Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-gradient-to-br from-primary/20 via-card to-success/10 rounded-3xl p-6 shadow-playful border-2 border-border"
      >
        <div className="flex items-center gap-5">
          {/* Avatar */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.1 }}
            className="relative"
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-success flex items-center justify-center text-3xl font-black text-primary-foreground shadow-lg">
              G
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-1 -right-1 bg-warning rounded-full p-1.5 shadow-lg"
            >
              <Crown className="w-4 h-4 text-warning-foreground" />
            </motion.div>
          </motion.div>

          {/* User Info */}
          <div className="flex-1">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="text-2xl font-black text-foreground"
            >
              Ghulam
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground font-semibold flex items-center gap-2"
            >
              <Award className="w-4 h-4 text-primary" />
              Level {stats.level} Fullstack Apprentice
            </motion.p>

            {/* XP Progress */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-3 space-y-1"
            >
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Progress to Level {stats.level + 1}</span>
                <span className="font-bold text-primary">
                  {stats.currentXP}/{stats.nextLevelXP} XP
                </span>
              </div>
              <Progress 
                value={(stats.currentXP / stats.nextLevelXP) * 100} 
                className="h-3 bg-muted"
              />
            </motion.div>
          </div>
        </div>

        {/* Quick Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4 mt-5 pt-5 border-t border-border/50"
        >
          <div className="flex items-center gap-2 bg-background/50 rounded-xl px-4 py-2">
            <Flame className="w-5 h-5 text-warning" />
            <span className="font-black text-foreground">{streak}</span>
            <span className="text-xs text-muted-foreground">day streak</span>
          </div>
          <div className="flex items-center gap-2 bg-background/50 rounded-xl px-4 py-2">
            <Crown className="w-5 h-5 text-warning" />
            <span className="font-black text-foreground">{crowns}</span>
            <span className="text-xs text-muted-foreground">crowns</span>
          </div>
          <div className="flex items-center gap-2 bg-background/50 rounded-xl px-4 py-2">
            <Gem className="w-5 h-5 text-secondary" />
            <span className="font-black text-foreground">{diamonds}</span>
            <span className="text-xs text-muted-foreground">gems</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <StatsCard
          icon={Flame}
          label="Current Streak"
          value={`${stats.currentStreak} Days`}
          subtext="Keep it going! 🔥"
          color="warning"
          delay={0.1}
        />
        <StatsCard
          icon={Clock}
          label="Total Focus Hours"
          value={`${stats.totalFocusHours}h`}
          subtext="Deep work time"
          color="accent"
          delay={0.15}
        />
        <StatsCard
          icon={Target}
          label="Tasks Crushed"
          value={stats.tasksCrushed}
          subtext="You're unstoppable!"
          color="success"
          delay={0.2}
        />
        <StatsCard
          icon={TrendingUp}
          label="Completion Rate"
          value={`${stats.completionRate}%`}
          subtext="Excellent consistency"
          color="secondary"
          delay={0.25}
        />
      </div>

      {/* Consistency Grid */}
      <ConsistencyGrid />

      {/* Motivational Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center py-4"
      >
        <p className="text-muted-foreground text-sm font-medium">
          "Every day you don't break the chain, you become stronger." 💪
        </p>
      </motion.div>
    </motion.div>
  );
};

export default ProfileDashboard;
