
import React, { useState, useCallback, useEffect } from 'react';
import { CameraView } from './components/CameraView';
import { CheckinView } from './components/CheckinView';
import { AnalysisResultView } from './components/AnalysisResultView';
import { HistoryView } from './components/HistoryView';
import { analyzeImage } from './services/geminiService';
import { saveHistory, loadHistory, clearHistory } from './services/storageService';
import type { AnalysisResult, CheckinData } from './types';
import { FaceIcon, LoaderIcon, HeartPulseIcon, HistoryIcon } from './components/Icons';

type AppState = 'IDLE' | 'CHECKIN' | 'CAMERA_ACTIVE' | 'ANALYZING' | 'SHOWING_RESULT' | 'SHOWING_HISTORY';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('IDLE');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [checkinData, setCheckinData] = useState<CheckinData | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const handleStart = () => {
    setError(null);
    setAnalysisResult(null);
    setCheckinData(null);
    setAppState('CHECKIN');
  };

  const handleCheckinSubmit = (data: CheckinData) => {
    setCheckinData(data);
    setAppState('CAMERA_ACTIVE');
  };

  const handleReset = () => {
    setAppState('IDLE');
    setAnalysisResult(null);
    setCheckinData(null);
    setError(null);
  };
  
  const handleCancelCamera = () => {
    setAppState('CHECKIN');
  };

  const handleShowHistory = () => {
    setAppState('SHOWING_HISTORY');
  };

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
  }

  const handleCapture = useCallback(async (imageDataUrl: string) => {
    if (!checkinData) {
        setError('Dados de check-in não encontrados. Por favor, reinicie o processo.');
        setAppState('IDLE');
        return;
    }
    setAppState('ANALYZING');
    try {
      const base64Data = imageDataUrl.split(',')[1];
      const resultData = await analyzeImage(base64Data, checkinData);
      
      const newResult: AnalysisResult = {
          ...resultData,
          id: `analysis-${Date.now()}`,
          timestamp: Date.now(),
          checkinData: checkinData,
      };

      setAnalysisResult(newResult);
      const newHistory = [newResult, ...history];
      setHistory(newHistory);
      saveHistory(newHistory);

      setAppState('SHOWING_RESULT');
    } catch (err) {
      console.error(err);
      setError('Ocorreu um erro ao analisar a imagem. Por favor, tente novamente.');
      setAppState('IDLE');
    }
  }, [history, checkinData]);

  const renderContent = () => {
    switch (appState) {
      case 'IDLE':
        return (
          <div className="text-center">
            <div className="mb-8">
              <HeartPulseIcon className="h-24 w-24 mx-auto text-rose-500" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Analisador de Bem-Estar</h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Use sua câmera para uma análise facial e postural. Obtenha insights sobre cansaço, ansiedade, saúde da pele e postura.
            </p>
            {error && <p className="text-red-500 bg-red-100 p-3 rounded-md mb-6">{error}</p>}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleStart}
                className="bg-rose-500 text-white font-bold py-3 px-8 rounded-full hover:bg-rose-600 transition-colors duration-300 text-lg shadow-lg flex items-center justify-center w-full sm:w-auto"
              >
                <FaceIcon className="h-6 w-6 mr-3" />
                Iniciar Análise
              </button>
              {history.length > 0 && (
                 <button
                  onClick={handleShowHistory}
                  className="bg-gray-200 text-gray-800 font-bold py-3 px-8 rounded-full hover:bg-gray-300 transition-colors duration-300 text-lg flex items-center justify-center w-full sm:w-auto"
                >
                  <HistoryIcon className="h-6 w-6 mr-3" />
                  Ver Histórico
                </button>
              )}
            </div>
             <p className="text-xs text-gray-400 mt-8 max-w-md mx-auto">
              Aviso: Esta ferramenta fornece uma avaliação preliminar e não substitui um diagnóstico médico profissional.
            </p>
          </div>
        );
      case 'CHECKIN':
        return <CheckinView onSubmit={handleCheckinSubmit} onCancel={handleReset} />;
      case 'CAMERA_ACTIVE':
        return <CameraView onCapture={handleCapture} onCancel={handleCancelCamera} />;
      case 'ANALYZING':
        return (
          <div className="text-center">
            <LoaderIcon className="h-16 w-16 mx-auto text-rose-500 animate-spin mb-4" />
            <h2 className="text-2xl font-semibold text-gray-700">Analisando sua imagem...</h2>
            <p className="text-gray-500">Nosso sistema especialista está cruzando seus dados com os indicadores visuais. Isso pode levar alguns segundos.</p>
          </div>
        );
      case 'SHOWING_RESULT':
        return analysisResult ? (
            <AnalysisResultView 
                result={analysisResult} 
                actions={
                     <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
                        <button
                            onClick={handleReset}
                            className="bg-rose-500 text-white font-bold py-3 px-8 rounded-full hover:bg-rose-600 transition-colors duration-300 text-lg shadow-lg w-full sm:w-auto"
                        >
                            Analisar Novamente
                        </button>
                         <button
                            onClick={handleShowHistory}
                            className="bg-gray-200 text-gray-800 font-bold py-3 px-8 rounded-full hover:bg-gray-300 transition-colors duration-300 text-lg w-full sm:w-auto"
                        >
                            Ver Histórico
                        </button>
                    </div>
                }
            />
        ) : null;
      case 'SHOWING_HISTORY':
        return <HistoryView history={history} onBack={handleReset} onClearHistory={handleClearHistory} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-10 transition-all duration-500">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
