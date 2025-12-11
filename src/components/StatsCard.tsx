import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  subtext?: string;
  color: "success" | "secondary" | "warning" | "accent";
  delay?: number;
}

const colorMap = {
  success: "bg-success/10 text-success border-success/30",
  secondary: "bg-secondary/30 text-secondary-foreground border-secondary/50",
  warning: "bg-warning/10 text-warning border-warning/30",
  accent: "bg-accent/30 text-accent-foreground border-accent/50",
};

const iconColorMap = {
  success: "text-success",
  secondary: "text-secondary-foreground",
  warning: "text-warning",
  accent: "text-primary",
};

const StatsCard = ({ icon: Icon, label, value, subtext, color, delay = 0 }: StatsCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.4, 
        delay,
        type: "spring",
        stiffness: 300,
        damping: 25
      }}
      whileHover={{ scale: 1.02, y: -2 }}
      className={`rounded-2xl p-5 border-2 ${colorMap[color]} transition-all cursor-default`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium opacity-70">{label}</p>
          <motion.p 
            className="text-3xl font-black"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.2, type: "spring", stiffness: 400 }}
          >
            {value}
          </motion.p>
          {subtext && (
            <p className="text-xs opacity-60">{subtext}</p>
          )}
        </div>
        <div className={`p-3 rounded-xl bg-background/50 ${iconColorMap[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;
