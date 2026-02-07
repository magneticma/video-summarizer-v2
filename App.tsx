
import React, { useState, useCallback } from 'react';
import { summarizeVideo } from './services/geminiService';
import VideoUpload from './components/VideoUpload';
import SummaryDisplay from './components/SummaryDisplay';
import Loader from './components/Loader';
import { FilmIcon } from './components/icons';

const App: React.FC = () => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleVideoSelect = useCallback((file: File) => {
    setVideoFile(file);
    setSummary(null);
    setError(null);
    const url = URL.createObjectURL(file);
    setVideoPreviewUrl(url);
  }, []);
  
  const handleSummarize = useCallback(async () => {
    if (!videoFile) {
      setError('Please select a video file first.');
      return;
    }

    setIsLoading(true);
    setSummary(null);
    setError(null);

    try {
      const prompt = "Αναλύστε αυτό το βίντεο και δώστε μου μια εξήγηση της «μεγάλης εικόνας». Αντί να παραθέσετε απλώς τα βασικά σημεία, παρακαλώ εξηγήστε το γενικό πλαίσιο, την κύρια αφήγηση ή το επιχείρημα και τη σημασία των πληροφοριών που παρουσιάζονται. Η απάντηση πρέπει να είναι μια συνεκτική παράγραφος ή δύο, στα Ελληνικά.";
      const result = await summarizeVideo(videoFile, prompt);
      setSummary(result);
    } catch (err) {
      console.error(err);
      setError('Failed to summarize the video. Please check the console for more details.');
    } finally {
      setIsLoading(false);
    }
  }, [videoFile]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex justify-center items-center gap-4 mb-4">
            <FilmIcon className="h-10 w-10 text-cyan-400" />
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Video Summarizer
            </h1>
          </div>
          <p className="text-slate-400 text-lg">
            Upload a video and get a contextual, big picture explanation, powered by Gemini.
          </p>
        </header>

        <main className="bg-slate-800/50 rounded-2xl shadow-2xl p-6 sm:p-8 border border-slate-700">
          <div className="space-y-6">
            <VideoUpload onVideoSelect={handleVideoSelect} videoPreviewUrl={videoPreviewUrl} />
            
            <div className="flex justify-center">
              <button
                onClick={handleSummarize}
                disabled={!videoFile || isLoading}
                className="w-full sm:w-auto px-8 py-3 text-lg font-semibold text-white bg-cyan-600 rounded-lg shadow-lg hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                {isLoading ? 'Analyzing...' : 'Get Big Picture Explanation'}
              </button>
            </div>
            
            <div className="mt-8">
              {isLoading && <Loader message="Analyzing video... This might take a few moments depending on the video length." />}
              <SummaryDisplay summary={summary} error={error} />
            </div>
          </div>
        </main>
        
        <footer className="text-center mt-8 text-slate-500 text-sm">
          <p>Built by a world-class senior frontend React engineer.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
