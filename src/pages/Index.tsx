import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GamifiedHeader } from "@/components/GamifiedHeader";
import { TaskInput } from "@/components/TaskInput";
import { TaskList, Task } from "@/components/TaskList";
import { PomodoroTimer } from "@/components/PomodoroTimer";
import { HabitHeatmap } from "@/components/HabitHeatmap";
import ProfileDashboard from "@/components/ProfileDashboard";
import BottomNavigation from "@/components/BottomNavigation";

// Initial demo data
const initialTasks: Task[] = [
  { id: "1", text: "Complete project proposal", completed: false, xpReward: 15, diamondReward: 8 },
  { id: "2", text: "Review team feedback", completed: false, xpReward: 10, diamondReward: 5 },
];

type Tab = "focus" | "profile";

const Index = () => {
  // Navigation state
  const [activeTab, setActiveTab] = useState<Tab>("focus");
  
  // Game state
  const [streak, setStreak] = useState(12);
  const [diamonds, setDiamonds] = useState(125);
  const [xp, setXp] = useState(340);
  const [level, setLevel] = useState(5);
  const [crowns, setCrowns] = useState(3);
  
  // Task state
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  
  // Activity data for heatmap (last 7 days, 0-4 scale)
  const [activityData, setActivityData] = useState([2, 3, 4, 2, 3, 0, 0]);

  // Calculate level based on XP
  const calculateLevel = useCallback((totalXp: number) => {
    return Math.floor(totalXp / 100) + 1;
  }, []);

  const handleAddTask = useCallback((text: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      completed: false,
      xpReward: Math.floor(Math.random() * 10) + 10, // 10-20 XP
      diamondReward: Math.floor(Math.random() * 5) + 5, // 5-10 diamonds
    };
    setTasks(prev => [newTask, ...prev]);
  }, []);

  const handleToggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }, []);

  const handleDeleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, []);

  const handleCompleteReward = useCallback((taskXp: number, taskDiamonds: number) => {
    setXp(prev => {
      const newXp = prev + taskXp;
      const newLevel = calculateLevel(newXp);
      if (newLevel > level) {
        setLevel(newLevel);
      }
      return newXp;
    });
    setDiamonds(prev => prev + taskDiamonds);
    
    // Update today's activity
    const today = new Date().getDay();
    const adjustedToday = today === 0 ? 6 : today - 1;
    setActivityData(prev => {
      const updated = [...prev];
      updated[adjustedToday] = Math.min(4, updated[adjustedToday] + 1);
      return updated;
    });
  }, [calculateLevel, level]);

  const handlePomodoroComplete = useCallback(() => {
    setCrowns(prev => prev + 1);
    setXp(prev => {
      const newXp = prev + 50;
      const newLevel = calculateLevel(newXp);
      if (newLevel > level) {
        setLevel(newLevel);
      }
      return newXp;
    });
    setDiamonds(prev => prev + 25);
    
    // Boost today's activity
    const today = new Date().getDay();
    const adjustedToday = today === 0 ? 6 : today - 1;
    setActivityData(prev => {
      const updated = [...prev];
      updated[adjustedToday] = Math.min(4, updated[adjustedToday] + 2);
      return updated;
    });
  }, [calculateLevel, level]);

  return (
    <div className="min-h-screen bg-background pb-24">
      <GamifiedHeader
        streak={streak}
        diamonds={diamonds}
        xp={xp}
        level={level}
        crowns={crowns}
      />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === "focus" ? (
            <motion.div
              key="focus"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <div className="grid gap-8 lg:grid-cols-2">
                {/* Left Column - Tasks */}
                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="bg-card rounded-3xl border-2 border-border/50 p-6 shadow-playful">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl">⚔️</span>
                      <h2 className="text-xl font-bold text-foreground">Quest Log</h2>
                    </div>
                    
                    <TaskInput onAddTask={handleAddTask} />
                    
                    <div className="mt-6">
                      <TaskList
                        tasks={tasks}
                        onToggleTask={handleToggleTask}
                        onDeleteTask={handleDeleteTask}
                        onCompleteReward={handleCompleteReward}
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Right Column - Timer */}
                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <PomodoroTimer onSessionComplete={handlePomodoroComplete} />
                </motion.div>
              </div>

              {/* Bottom - Heatmap */}
              <div className="mt-8">
                <HabitHeatmap activityData={activityData} streak={streak} />
              </div>

              {/* Footer */}
              <motion.footer
                className="mt-12 text-center text-sm text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <p className="font-medium">
                  Built with 💚 for atomic productivity
                </p>
                <p className="mt-1">
                  "Small habits, big results" — James Clear
                </p>
              </motion.footer>
            </motion.div>
          ) : (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <ProfileDashboard 
                crowns={crowns} 
                diamonds={diamonds} 
                streak={streak} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;
