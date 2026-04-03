/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Moon, 
  Sun, 
  Bookmark, 
  BookmarkCheck, 
  ChevronRight, 
  Trophy, 
  BookOpen, 
  GraduationCap,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Timer,
  LayoutGrid,
  Filter,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { shortcuts, Shortcut, Level, Category } from './data/shortcuts';
import { useLocalStorage } from './hooks/useLocalStorage';

// --- Components ---

const Key = ({ children }: { children: React.ReactNode; key?: React.Key }) => (
  <span className="inline-flex items-center justify-center px-2 py-1 min-w-[2.5rem] text-sm font-mono font-bold bg-white dark:bg-zinc-800 border-b-4 border-zinc-300 dark:border-zinc-950 rounded-md shadow-sm text-zinc-800 dark:text-zinc-200 mx-0.5">
    {children}
  </span>
);

const ShortcutCard = ({ 
  shortcut, 
  isBookmarked, 
  onToggleBookmark,
  isCompleted,
  onToggleComplete
}: { 
  shortcut: Shortcut; 
  isBookmarked: boolean; 
  onToggleBookmark: () => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
  key?: React.Key;
}) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          shortcut.level === 'Beginner' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
          shortcut.level === 'Intermediate' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
          'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
        }`}>
          {shortcut.level}
        </span>
        <div className="flex gap-2">
          <button 
            onClick={onToggleComplete}
            className={`p-2 rounded-full transition-colors ${isCompleted ? 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'}`}
          >
            <CheckCircle2 size={20} />
          </button>
          <button 
            onClick={onToggleBookmark}
            className={`p-2 rounded-full transition-colors ${isBookmarked ? 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'}`}
          >
            {isBookmarked ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {shortcut.keys.map((key, i) => (
          <React.Fragment key={i}>
            <Key>{key}</Key>
            {i < shortcut.keys.length - 1 && <span className="self-center text-zinc-400 font-bold">+</span>}
          </React.Fragment>
        ))}
      </div>

      <h3 className="text-zinc-800 dark:text-zinc-100 font-semibold text-lg leading-tight mb-2">
        {shortcut.description}
      </h3>
      
      <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 text-sm">
        <LayoutGrid size={14} />
        <span>{shortcut.category}</span>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [darkMode, setDarkMode] = useLocalStorage('dark-mode', false);
  const [activeTab, setActiveTab] = useState<'learn' | 'quiz' | 'bookmarks'>('learn');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<Level | 'All'>('All');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>('bookmarks', []);
  const [completed, setCompleted] = useLocalStorage<string[]>('completed', []);
  const [quizStats, setQuizStats] = useLocalStorage<{total: number, correct: number}>('quiz-stats', { total: 0, correct: 0 });

  // Quiz Mode State
  const [quizActive, setQuizActive] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizOptions, setQuizOptions] = useState<string[]>([]);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizSelectedOption, setQuizSelectedOption] = useState<string | null>(null);
  const [quizTime, setQuizTime] = useState(30);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const filteredShortcuts = useMemo(() => {
    return shortcuts.filter(s => {
      const matchesSearch = s.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           s.keys.join(' ').toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLevel = selectedLevel === 'All' || s.level === selectedLevel;
      const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
      return matchesSearch && matchesLevel && matchesCategory;
    });
  }, [searchQuery, selectedLevel, selectedCategory]);

  const bookmarkedShortcuts = useMemo(() => {
    return shortcuts.filter(s => bookmarks.includes(s.id));
  }, [bookmarks]);

  const toggleBookmark = (id: string) => {
    setBookmarks(prev => prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]);
  };

  const toggleComplete = (id: string) => {
    setCompleted(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
  };

  // Quiz Logic
  const generateQuizOptions = (correctShortcut: Shortcut) => {
    const others = shortcuts
      .filter(s => s.id !== correctShortcut.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    
    return [correctShortcut.description, ...others.map(o => o.description)]
      .sort(() => 0.5 - Math.random());
  };

  const startQuiz = () => {
    const firstShortcut = shortcuts[0];
    setQuizOptions(generateQuizOptions(firstShortcut));
    setQuizActive(true);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizAnswered(false);
    setQuizSelectedOption(null);
    setQuizTime(30);
  };

  const currentQuizShortcut = useMemo(() => {
    if (!quizActive) return null;
    return shortcuts[quizIndex % shortcuts.length];
  }, [quizActive, quizIndex]);

  useEffect(() => {
    if (quizActive && !quizAnswered) {
      const timer = setInterval(() => {
        setQuizTime(t => {
          if (t <= 1) {
            handleQuizSelect(null);
            return 30;
          }
          return t - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [quizActive, quizAnswered]);

  const handleQuizSelect = (option: string | null) => {
    if (quizAnswered) return;
    setQuizSelectedOption(option);
    setQuizAnswered(true);
    if (option === currentQuizShortcut?.description) {
      setQuizScore(s => s + 1);
    }
  };

  const nextQuizQuestion = () => {
    if (quizIndex >= 9) {
      setQuizActive(false);
      setQuizStats(prev => ({ total: prev.total + 10, correct: prev.correct + quizScore }));
    } else {
      const nextIndex = quizIndex + 1;
      const nextShortcut = shortcuts[nextIndex % shortcuts.length];
      setQuizOptions(generateQuizOptions(nextShortcut));
      setQuizIndex(nextIndex);
      setQuizAnswered(false);
      setQuizSelectedOption(null);
      setQuizTime(30);
    }
  };

  const progressPercentage = (completed.length / shortcuts.length) * 100;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 transition-colors duration-300 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-xl">
              <LayoutGrid className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight hidden sm:block">WinKeys Master</h1>
          </div>

          <div className="flex items-center gap-1 sm:gap-4">
            <div className="flex bg-zinc-100 dark:bg-zinc-800 rounded-full p-1">
              {(['learn', 'quiz', 'bookmarks'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    activeTab === tab 
                    ? 'bg-white dark:bg-zinc-700 shadow-sm text-blue-600 dark:text-blue-400' 
                    : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
            
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 px-4 py-2 pb-safe flex justify-around items-center">
        <button onClick={() => setActiveTab('learn')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'learn' ? 'text-blue-600' : 'text-zinc-400'}`}>
          <BookOpen size={20} />
          <span className="text-[10px] font-medium">Learn</span>
        </button>
        <button onClick={() => setActiveTab('quiz')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'quiz' ? 'text-blue-600' : 'text-zinc-400'}`}>
          <GraduationCap size={20} />
          <span className="text-[10px] font-medium">Quiz</span>
        </button>
        <button onClick={() => setActiveTab('bookmarks')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'bookmarks' ? 'text-blue-600' : 'text-zinc-400'}`}>
          <Bookmark size={20} />
          <span className="text-[10px] font-medium">Saved</span>
        </button>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8 pb-24 md:pb-8">
        <AnimatePresence mode="wait">
          {activeTab === 'learn' && (
            <motion.div
              key="learn"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {/* Header & Progress */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                <div className="lg:col-span-2">
                  <h2 className="text-3xl font-bold mb-2">Master the Keyboard</h2>
                  <p className="text-zinc-500 dark:text-zinc-400">Explore and learn Windows shortcuts categorized by difficulty and usage.</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-medium text-zinc-500">Overall Progress</span>
                    <span className="text-sm font-bold text-blue-600">{Math.round(progressPercentage)}%</span>
                  </div>
                  <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercentage}%` }}
                      className="h-full bg-blue-600"
                    />
                  </div>
                  <div className="mt-4 flex justify-between text-xs text-zinc-400">
                    <span>{completed.length} Completed</span>
                    <span>{shortcuts.length} Total</span>
                  </div>
                </div>
              </div>

              {/* Filters & Search */}
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                  <input 
                    type="text"
                    placeholder="Search shortcuts (e.g. 'copy', 'win+d')..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                  <select 
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value as Level | 'All')}
                    className="px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:outline-none text-sm font-medium"
                  >
                    <option value="All">All Levels</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                  <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value as Category | 'All')}
                    className="px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:outline-none text-sm font-medium"
                  >
                    <option value="All">All Categories</option>
                    <option value="Basic">Basic</option>
                    <option value="File Explorer">File Explorer</option>
                    <option value="Text Editing">Text Editing</option>
                    <option value="System">System</option>
                    <option value="Browser">Browser</option>
                    <option value="Windows Key">Windows Key</option>
                  </select>
                </div>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredShortcuts.map(s => (
                    <ShortcutCard 
                      key={s.id} 
                      shortcut={s} 
                      isBookmarked={bookmarks.includes(s.id)}
                      onToggleBookmark={() => toggleBookmark(s.id)}
                      isCompleted={completed.includes(s.id)}
                      onToggleComplete={() => toggleComplete(s.id)}
                    />
                  ))}
                </AnimatePresence>
              </div>
              
              {filteredShortcuts.length === 0 && (
                <div className="text-center py-20">
                  <div className="bg-zinc-100 dark:bg-zinc-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="text-zinc-400" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold">No shortcuts found</h3>
                  <p className="text-zinc-500">Try adjusting your filters or search query.</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto"
            >
              {!quizActive ? (
                <div className="text-center py-12 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-12 shadow-xl">
                  <div className="bg-blue-100 dark:bg-blue-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <GraduationCap className="text-blue-600" size={40} />
                  </div>
                  <h2 className="text-3xl font-bold mb-4">Ready for a Quiz?</h2>
                  <p className="text-zinc-500 mb-8">Test your knowledge with 10 random shortcuts. You have 30 seconds per question.</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-2xl">
                      <div className="text-2xl font-bold text-blue-600">{quizStats.total}</div>
                      <div className="text-xs text-zinc-400 uppercase font-bold tracking-wider">Questions Answered</div>
                    </div>
                    <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-2xl">
                      <div className="text-2xl font-bold text-emerald-600">
                        {quizStats.total > 0 ? Math.round((quizStats.correct / quizStats.total) * 100) : 0}%
                      </div>
                      <div className="text-xs text-zinc-400 uppercase font-bold tracking-wider">Accuracy</div>
                    </div>
                  </div>

                  <button 
                    onClick={startQuiz}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-blue-500/20 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Start Quiz
                  </button>
                </div>
              ) : (
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-xl">
                  <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                      <span className="text-sm font-bold text-blue-600">Q{quizIndex + 1}/10</span>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${quizTime < 10 ? 'bg-rose-100 text-rose-600 animate-pulse' : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'}`}>
                      <Timer size={16} />
                      <span className="text-sm font-bold">{quizTime}s</span>
                    </div>
                  </div>

                  <div className="mb-10">
                    <div className="flex flex-wrap gap-1 mb-6 justify-center">
                      {currentQuizShortcut?.keys.map((k, i) => (
                        <Key key={i}>{k}</Key>
                      ))}
                    </div>
                    <h3 className="text-2xl font-bold text-center leading-tight">
                      What does this shortcut do?
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {quizOptions.map((option, i) => {
                      const isCorrect = option === currentQuizShortcut?.description;
                      const isSelected = quizSelectedOption === option;
                      
                      let buttonClass = "w-full p-4 rounded-2xl border text-left transition-all flex justify-between items-center ";
                      if (!quizAnswered) {
                        buttonClass += "border-zinc-200 dark:border-zinc-800 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20";
                      } else {
                        if (isCorrect) buttonClass += "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400";
                        else if (isSelected) buttonClass += "border-rose-500 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-400";
                        else buttonClass += "border-zinc-200 dark:border-zinc-800 opacity-50";
                      }

                      return (
                        <button
                          key={i}
                          disabled={quizAnswered}
                          onClick={() => handleQuizSelect(option)}
                          className={buttonClass}
                        >
                          <span className="font-medium">{option}</span>
                          {quizAnswered && isCorrect && <CheckCircle2 size={20} />}
                          {quizAnswered && isSelected && !isCorrect && <XCircle size={20} />}
                        </button>
                      );
                    })}
                  </div>

                  {quizAnswered && (
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={nextQuizQuestion}
                      className="w-full mt-8 py-4 bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2"
                    >
                      {quizIndex === 9 ? 'Finish Quiz' : 'Next Question'}
                      <ChevronRight size={20} />
                    </motion.button>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'bookmarks' && (
            <motion.div
              key="bookmarks"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2">Saved Shortcuts</h2>
                <p className="text-zinc-500">Your personal collection of shortcuts to master.</p>
              </div>

              {bookmarkedShortcuts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {bookmarkedShortcuts.map(s => (
                    <ShortcutCard 
                      key={s.id} 
                      shortcut={s} 
                      isBookmarked={true}
                      onToggleBookmark={() => toggleBookmark(s.id)}
                      isCompleted={completed.includes(s.id)}
                      onToggleComplete={() => toggleComplete(s.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl">
                  <div className="bg-zinc-100 dark:bg-zinc-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bookmark className="text-zinc-400" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold">No saved shortcuts</h3>
                  <p className="text-zinc-500 mb-6">Click the bookmark icon on any shortcut to save it here.</p>
                  <button 
                    onClick={() => setActiveTab('learn')}
                    className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors"
                  >
                    Browse Shortcuts
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer / Info */}
      <footer className="max-w-7xl mx-auto px-4 py-12 border-t border-zinc-200 dark:border-zinc-800 text-center text-zinc-400 text-sm">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Info size={16} />
          <span>Tip: Use 'Win + Shift + S' to quickly take a screenshot in Windows.</span>
        </div>
        <p>© 2026 WinKeys Master. Built for power users.</p>
      </footer>
    </div>
  );
}
