import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, Target, CheckCircle2, ArrowRight } from 'lucide-react';
import { learningPlan } from '../data/learning-plan';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export function LearningPlan() {
  const [openWeek, setOpenWeek] = useState<number>(1);
  const [completedDays, setCompletedDays] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('speakup-plan-progress');
      return saved ? new Set(JSON.parse(saved) as string[]) : new Set<string>();
    } catch { return new Set<string>(); }
  });

  const toggleDay = (weekNum: number, dayNum: number) => {
    const key = `${weekNum}-${dayNum}`;
    setCompletedDays(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key); else next.add(key);
      localStorage.setItem('speakup-plan-progress', JSON.stringify([...next]));
      return next;
    });
  };

  const totalDays = learningPlan.reduce((sum, w) => sum + w.days.length, 0);
  const completed = completedDays.size;
  const pct = Math.round((completed / totalDays) * 100);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl md:text-4xl font-bold text-text-dark mb-2">12-Week Learning Plan</h1>
      <p className="text-text-muted mb-2">Follow this structured plan. Each day has one focused task. Check off as you go.</p>

      {/* Overall progress */}
      <div className="bg-gradient-to-r from-accent/5 to-primary/5 rounded-2xl p-5 mb-8 border border-accent/10">
        <div className="flex items-center justify-between mb-3">
          <span className="font-semibold text-text-dark">Overall Progress</span>
          <span className="text-sm text-text-muted">{completed}/{totalDays} days</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
        <p className="text-xs text-text-muted mt-2">{pct}% complete — keep going!</p>
      </div>

      {/* Weeks */}
      <div className="space-y-3">
        {learningPlan.map(week => {
          const isOpen = openWeek === week.week;
          const weekCompleted = week.days.every(d => completedDays.has(`${week.week}-${d.day}`));
          const weekPct = Math.round((week.days.filter(d => completedDays.has(`${week.week}-${d.day}`)).length / week.days.length) * 100);

          return (
            <div key={week.week} className={`bg-white rounded-2xl border overflow-hidden transition-all ${isOpen ? 'border-accent/30 shadow-sm' : 'border-gray-100'}`}>
              {/* Week Header */}
              <button
                onClick={() => setOpenWeek(isOpen ? 0 : week.week)}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-gray-50/50 transition-colors"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                  weekCompleted ? 'bg-green-100 text-green-600' : 'bg-accent/10 text-accent'
                }`}>
                  {weekCompleted ? <CheckCircle2 size={20} /> : week.week}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-semibold text-text-dark">Week {week.week}: {week.title}</h3>
                    <Badge variant="outline" size="sm">{weekPct}%</Badge>
                  </div>
                  <p className="text-sm text-text-muted">{week.focus}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs text-text-muted hidden sm:inline">{week.topics.length} topics</span>
                  {isOpen ? <ChevronDown size={20} className="text-text-muted" /> : <ChevronRight size={20} className="text-text-muted" />}
                </div>
              </button>

              {/* Week Body */}
              {isOpen && (
                <div className="px-5 pb-5 border-t border-gray-50 animate-fade-in-up">
                  {/* Linked topics */}
                  <div className="flex flex-wrap gap-2 mt-4 mb-4">
                    {week.topics.map(tid => (
                      <Link key={tid} to={`/topics/${tid}`} className="px-3 py-1.5 rounded-lg bg-accent/5 text-accent text-xs font-medium hover:bg-accent/10 transition-colors flex items-center gap-1">
                        Study: {tid.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                        <ArrowRight size={12} />
                      </Link>
                    ))}
                  </div>

                  {/* Daily tasks */}
                  <div className="space-y-1">
                    {week.days.map(day => {
                      const key = `${week.week}-${day.day}`;
                      const done = completedDays.has(key);

                      return (
                        <button
                          key={day.day}
                          onClick={() => toggleDay(week.week, day.day)}
                          className={`w-full flex items-start gap-3 p-3 rounded-xl text-left transition-all ${
                            done ? 'bg-green-50' : 'hover:bg-gray-50'
                          }`}
                        >
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                            done ? 'bg-green-500 border-green-500' : 'border-gray-300'
                          }`}>
                            {done && <CheckCircle2 size={14} className="text-white" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium ${done ? 'text-green-700 line-through opacity-70' : 'text-text-dark'}`}>
                              Day {day.day}: {day.task}
                            </p>
                            <p className="text-xs text-text-muted mt-1">💡 {day.tip}</p>
                          </div>
                          <span className="text-xs text-text-muted flex-shrink-0 mt-1">
                            {done ? '✅' : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="text-center mt-12 pb-8">
        <Link to="/topics">
          <Button size="lg" icon={<Target size={20} />}>
            Start Learning Topics
          </Button>
        </Link>
      </div>
    </div>
  );
}
