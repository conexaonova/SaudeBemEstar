
import React, { useState } from 'react';
import type { AnalysisResult } from '../types';
import { AnalysisResultView } from './AnalysisResultView';
import { HistoryChart } from './HistoryChart';
import { ChevronLeftIcon, TrashIcon, AlertIcon } from './Icons';

interface HistoryViewProps {
  history: AnalysisResult[];
  onBack: () => void;
  onClearHistory: () => void;
}

const countUrgentIssues = (result: AnalysisResult): number => {
  return Object.values(result).filter(value => typeof value === 'object' && value.isUrgent).length;
};

export const HistoryView: React.FC<HistoryViewProps> = ({ history, onBack, onClearHistory }) => {
  const [selectedResult, setSelectedResult] = useState<AnalysisResult | null>(null);

  if (selectedResult) {
    return (
      <AnalysisResultView
        result={selectedResult}
        actions={
          <button
            onClick={() => setSelectedResult(null)}
            className="bg-gray-200 text-gray-800 font-bold py-3 px-8 rounded-full hover:bg-gray-300 transition-colors duration-300 text-lg flex items-center justify-center"
          >
            <ChevronLeftIcon className="h-6 w-6 mr-2" />
            Voltar ao Histórico
          </button>
        }
      />
    );
  }

  return (
    <div className="flex flex-col items-center w-full">
        <div className="w-full flex justify-between items-center mb-6">
             <button
                onClick={onBack}
                className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-full hover:bg-gray-300 transition-colors duration-300 flex items-center justify-center"
            >
                <ChevronLeftIcon className="h-5 w-5 mr-1" />
                Menu Principal
            </button>
            <h2 className="text-3xl font-bold text-gray-800 text-center">Seu Histórico</h2>
            <button
                onClick={() => {
                    if(window.confirm("Tem certeza que deseja apagar todo o seu histórico? Esta ação não pode ser desfeita.")) {
                        onClearHistory();
                    }
                }}
                className="bg-red-100 text-red-700 font-bold py-2 px-4 rounded-full hover:bg-red-200 transition-colors duration-300 flex items-center justify-center"
                aria-label="Limpar histórico"
            >
                <TrashIcon className="h-5 w-5 mr-1" />
                Limpar
            </button>
        </div>

      {history.length === 0 ? (
        <div className="text-center py-16">
            <p className="text-gray-500 text-lg">Seu histórico de análises está vazio.</p>
            <p className="text-gray-400">Faça uma nova análise para começar a acompanhar seu progresso.</p>
        </div>
      ) : (
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="lg:col-span-2">
                <HistoryChart history={history} />
            </div>
            <div className="lg:col-span-2">
                <h3 className="font-bold text-lg text-gray-800 mb-4">Análises Recentes</h3>
                <ul className="space-y-3">
                    {history.map(result => {
                        const urgentCount = countUrgentIssues(result);
                        return (
                            <li key={result.id}>
                                <button 
                                    onClick={() => setSelectedResult(result)}
                                    className="w-full text-left p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200 flex justify-between items-center"
                                >
                                    <div>
                                        <p className="font-semibold text-gray-800">
                                            Análise de {new Date(result.timestamp).toLocaleString('pt-BR', { dateStyle: 'long', timeStyle: 'short' })}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        {urgentCount > 0 ? (
                                            <span className="flex items-center text-sm font-semibold text-rose-600 bg-rose-100 px-3 py-1 rounded-full">
                                                <AlertIcon className="h-4 w-4 mr-1.5" />
                                                {urgentCount} Ponto{urgentCount > 1 ? 's' : ''} de Atenção
                                            </span>
                                        ) : (
                                            <span className="text-sm font-semibold text-green-600">Tudo Certo</span>
                                        )}
                                    </div>
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>
      )}
    </div>
  );
};
