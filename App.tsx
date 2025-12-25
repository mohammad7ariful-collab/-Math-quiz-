import React, { useState } from 'react';
import { AppScreen, Difficulty, Question } from './types';
import { generateQuizQuestions } from './services/geminiService';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import LoadingSpinner from './components/LoadingSpinner';
import PracticeSetupScreen from './components/PracticeSetupScreen';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>('welcome');
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [topic, setTopic] = useState<string | undefined>(undefined);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [error, setError] = useState<string | null>(null);

  const startQuiz = async (selectedDifficulty: Difficulty, selectedTopic?: string) => {
    setDifficulty(selectedDifficulty);
    setTopic(selectedTopic);
    setScreen('loading');
    setError(null);

    try {
      const generatedQuestions = await generateQuizQuestions(selectedDifficulty, selectedTopic);
      setQuestions(generatedQuestions);
      setScreen('quiz');
    } catch (err) {
      setError("Failed to generate quiz. Please check your connection and try again.");
      setScreen('welcome');
    }
  };

  const finishQuiz = (answers: Record<number, string>) => {
    setUserAnswers(answers);
    setScreen('results');
  };

  const restartQuiz = () => {
    if (difficulty) {
      startQuiz(difficulty, topic);
    } else {
      setScreen('welcome');
    }
  };

  const goHome = () => {
    setDifficulty(null);
    setTopic(undefined);
    setQuestions([]);
    setUserAnswers({});
    setScreen('welcome');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-100">
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-64 bg-gradient-to-b from-indigo-50 to-transparent"></div>
      </div>

      <header className="py-6 px-4 md:px-8 border-b border-gray-200/50 backdrop-blur-sm sticky top-0 z-10 bg-white/70">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
           <div className="flex items-center gap-2 cursor-pointer" onClick={goHome}>
               <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">M</div>
               <span className="font-bold text-xl tracking-tight text-gray-800">MindSpark</span>
           </div>
           {screen === 'quiz' && difficulty && (
               <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wide flex items-center gap-1">
                   {topic ? topic : difficulty}
                   {topic && <span className="opacity-50">| {difficulty}</span>}
               </span>
           )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12 flex flex-col items-center justify-center min-h-[80vh]">
        {error && (
            <div className="mb-8 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 max-w-lg text-center animate-fade-in">
                {error}
                <button onClick={() => setError(null)} className="block mt-2 text-sm underline font-bold mx-auto">Dismiss</button>
            </div>
        )}

        {screen === 'welcome' && (
          <WelcomeScreen 
            onStart={(d) => startQuiz(d)} 
            onPracticeSetup={() => setScreen('practice-setup')}
          />
        )}

        {screen === 'practice-setup' && (
          <PracticeSetupScreen 
            onStart={startQuiz}
            onBack={goHome}
          />
        )}

        {screen === 'loading' && (
          <LoadingSpinner message={topic ? `Generating ${topic} problems...` : `Generating ${difficulty} math problems...`} />
        )}

        {screen === 'quiz' && (
          <QuizScreen 
            questions={questions} 
            onFinish={finishQuiz} 
          />
        )}

        {screen === 'results' && (
          <ResultsScreen 
            questions={questions} 
            userAnswers={userAnswers} 
            onRestart={restartQuiz}
            onHome={goHome}
          />
        )}
      </main>
      
      <footer className="py-6 text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} MindSpark Math. Powered by Gemini.</p>
      </footer>
    </div>
  );
};

export default App;
