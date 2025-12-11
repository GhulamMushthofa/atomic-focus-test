import { motion } from "framer-motion";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

// Generate mock data for the last 4 months (realistic productive pattern)
const generateMockData = () => {
  const data: { date: string; level: number; tasks: number; pomodoros: number }[] = [];
  const today = new Date();
  
  for (let i = 119; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Create realistic patterns - more active on weekdays, occasional breaks
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const random = Math.random();
    
    let level = 0;
    let tasks = 0;
    let pomodoros = 0;
    
    // Recent days are more active
    const recency = 1 - (i / 120);
    const activityBoost = recency * 0.3;
    
    if (random > 0.15 - activityBoost) {
      if (isWeekend) {
        // Lower activity on weekends
        if (random > 0.5) {
          level = random > 0.8 ? 2 : 1;
          tasks = level === 2 ? Math.floor(Math.random() * 3) + 2 : Math.floor(Math.random() * 2) + 1;
          pomodoros = level === 2 ? Math.floor(Math.random() * 2) + 1 : 0;
        }
      } else {
        // Higher activity on weekdays
        if (random > 0.7 + activityBoost) {
          level = 3;
          tasks = Math.floor(Math.random() * 4) + 4;
          pomodoros = Math.floor(Math.random() * 3) + 2;
        } else if (random > 0.4) {
          level = 2;
          tasks = Math.floor(Math.random() * 3) + 2;
          pomodoros = Math.floor(Math.random() * 2) + 1;
        } else if (random > 0.2) {
          level = 1;
          tasks = Math.floor(Math.random() * 2) + 1;
          pomodoros = 0;
        }
      }
    }
    
    data.push({
      date: date.toISOString().split('T')[0],
      level,
      tasks,
      pomodoros,
    });
  }
  
  // Ensure recent streak (last 12 days are active)
  for (let i = data.length - 12; i < data.length; i++) {
    if (data[i]) {
      data[i].level = Math.max(data[i].level, Math.floor(Math.random() * 2) + 2);
      data[i].tasks = data[i].level === 3 ? Math.floor(Math.random() * 3) + 4 : Math.floor(Math.random() * 2) + 2;
      data[i].pomodoros = Math.floor(Math.random() * 2) + 1;
    }
  }
  
  return data;
};

const mockData = generateMockData();

const getLevelColor = (level: number) => {
  switch (level) {
    case 0: return "bg-muted/50";
    case 1: return "bg-success/30";
    case 2: return "bg-success/60";
    case 3: return "bg-success";
    default: return "bg-muted/50";
  }
};

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  });
};

const ConsistencyGrid = () => {
  // Organize data into weeks (columns)
  const weeks: typeof mockData[] = [];
  for (let i = 0; i < mockData.length; i += 7) {
    weeks.push(mockData.slice(i, i + 7));
  }
  
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-card rounded-3xl p-6 shadow-playful border-2 border-border"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground">Consistency Grid</h3>
        <p className="text-sm text-muted-foreground">Last 4 months</p>
      </div>
      
      <div className="flex gap-2">
        {/* Day labels */}
        <div className="flex flex-col gap-[3px] mr-1 pt-0">
          {dayLabels.map((day, idx) => (
            <span 
              key={day} 
              className={`text-[10px] text-muted-foreground h-[14px] flex items-center ${
                idx % 2 === 1 ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {day}
            </span>
          ))}
        </div>
        
        {/* Grid */}
        <div className="flex gap-[3px] overflow-x-auto pb-2">
          {weeks.map((week, weekIdx) => (
            <div key={weekIdx} className="flex flex-col gap-[3px]">
              {week.map((day, dayIdx) => (
                <Tooltip key={day.date}>
                  <TooltipTrigger asChild>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ 
                        delay: weekIdx * 0.02 + dayIdx * 0.01,
                        type: "spring",
                        stiffness: 500,
                        damping: 30
                      }}
                      whileHover={{ scale: 1.3, zIndex: 10 }}
                      className={`w-[14px] h-[14px] rounded-sm cursor-pointer transition-colors ${getLevelColor(day.level)}`}
                    />
                  </TooltipTrigger>
                  <TooltipContent 
                    side="top" 
                    className="bg-foreground text-background rounded-xl px-3 py-2"
                  >
                    <p className="font-bold">{formatDate(day.date)}</p>
                    {day.level === 0 ? (
                      <p className="text-xs opacity-70">No activity</p>
                    ) : (
                      <div className="text-xs space-y-1 mt-1">
                        <p>🎯 {day.tasks} tasks completed</p>
                        {day.pomodoros > 0 && <p>🍅 {day.pomodoros} focus sessions</p>}
                      </div>
                    )}
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          ))}
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-4">
        <span className="text-xs text-muted-foreground">Less</span>
        <div className="flex gap-1">
          {[0, 1, 2, 3].map((level) => (
            <div
              key={level}
              className={`w-[14px] h-[14px] rounded-sm ${getLevelColor(level)}`}
            />
          ))}
        </div>
        <span className="text-xs text-muted-foreground">More</span>
      </div>
    </motion.div>
  );
};

export default ConsistencyGrid;
