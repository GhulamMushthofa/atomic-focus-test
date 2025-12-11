import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TaskInputProps {
  onAddTask: (task: string) => void;
}

export function TaskInput({ onAddTask }: TaskInputProps) {
  const [task, setTask] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (task.trim()) {
      onAddTask(task.trim());
      setTask("");
    }
  };

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex items-center gap-2 mb-2">
          <Target className="w-5 h-5 text-primary" />
          <label className="text-lg font-bold text-foreground">
            What's your main quest today?
          </label>
        </div>
        
        <div className="flex gap-3">
          <motion.div 
            className="flex-1 relative"
            animate={{ 
              scale: isFocused ? 1.02 : 1,
            }}
            transition={{ duration: 0.2 }}
          >
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Enter your focus task..."
              className={`w-full h-12 px-5 rounded-2xl border-2 bg-card text-foreground placeholder:text-muted-foreground font-medium transition-all duration-200 outline-none ${
                isFocused 
                  ? 'border-primary shadow-[0_0_0_4px_hsl(var(--primary)/0.1)]' 
                  : 'border-border hover:border-primary/50'
              }`}
            />
          </motion.div>
          
          <Button
            type="submit"
            disabled={!task.trim()}
            className="min-w-[120px]"
          >
            <Plus className="w-5 h-5" />
            Add Quest
          </Button>
        </div>
      </form>
    </motion.div>
  );
}
