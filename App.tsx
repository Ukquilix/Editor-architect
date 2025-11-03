import React, { useState, useCallback } from 'react';
import { analyzeText } from './services/geminiService';
import Header from './components/Header';
import ReportDisplay from './components/ReportDisplay';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';

const App: React.FC = () => {
  const [textToAnalyze, setTextToAnalyze] = useState<string>('');
  const [requestRewrite, setRequestRewrite] = useState<boolean>(false);
  const [report, setReport] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyzeClick = useCallback(async () => {
    if (!textToAnalyze.trim()) {
      setError('Please enter some text to analyze.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setReport(null);

    try {
      const result = await analyzeText(textToAnalyze, requestRewrite);
      setReport(result);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to get analysis. ${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [textToAnalyze, requestRewrite]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-12">
          
          {/* Left Column: Input */}
          <div className="flex flex-col space-y-6">
            <Header />
            <div>
              <label htmlFor="text-input" className="block text-sm font-medium text-slate-400 mb-2">
                Paste your text below
              </label>
              <textarea
                id="text-input"
                value={textToAnalyze}
                onChange={(e) => setTextToAnalyze(e.target.value)}
                placeholder="From novels to research papers to mythic-technical manuscripts..."
                className="w-full h-80 bg-slate-800 border border-slate-700 rounded-md p-4 text-slate-300 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-200 resize-y"
                disabled={isLoading}
              />
            </div>
            
            <div className="flex items-center space-x-3">
              <input
                id="rewrite-toggle"
                type="checkbox"
                checked={requestRewrite}
                onChange={(e) => setRequestRewrite(e.target.checked)}
                className="h-5 w-5 rounded bg-slate-700 border-slate-600 text-cyan-600 focus:ring-cyan-500 cursor-pointer"
                disabled={isLoading}
              />
              <label htmlFor="rewrite-toggle" className="font-medium text-slate-300 cursor-pointer">
                Request a short rewritten excerpt
              </label>
            </div>

            <button
              onClick={handleAnalyzeClick}
              disabled={isLoading || !textToAnalyze.trim()}
              className="w-full bg-cyan-600 text-white font-bold py-3 px-4 rounded-md hover:bg-cyan-700 transition-all duration-200 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </>
              ) : (
                'Analyze Text'
              )}
            </button>
          </div>

          {/* Right Column: Output */}
          <div className="mt-8 lg:mt-0 bg-slate-800/50 border border-slate-700 rounded-lg p-6 min-h-[calc(100vh-4rem)]">
            <h2 className="text-xl font-bold text-slate-200 mb-4 font-lora">Editorial Report</h2>
            <div className="h-px bg-slate-700 mb-6"></div>
            <div className="relative">
              {isLoading && <Loader />}
              {error && <ErrorMessage message={error} />}
              {report && <ReportDisplay report={report} />}
              {!isLoading && !error && !report && (
                <div className="text-center text-slate-500 py-16">
                  <p className="text-lg">Your comprehensive analysis will appear here.</p>
                  <p className="mt-2">Ready when you are.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
