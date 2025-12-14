
import React, { useState } from 'react';
import type { CheckinData } from '../types';
import { HeartPulseIcon } from './Icons';

interface CheckinViewProps {
  onSubmit: (data: CheckinData) => void;
  onCancel: () => void;
}

export const CheckinView: React.FC<CheckinViewProps> = ({ onSubmit, onCancel }) => {
  const [stressLevel, setStressLevel] = useState<number>(3);
  const [sleepHours, setSleepHours] = useState<number>(7);
  const [mainGoal, setMainGoal] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mainGoal.trim() === '') {
        alert('Por favor, defina seu principal objetivo para hoje.');
        return;
    }
    onSubmit({ stressLevel, sleepHours, mainGoal });
  };

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto">
      <div className="mb-6 text-center">
        <HeartPulseIcon className="h-16 w-16 mx-auto text-rose-500" />
        <h2 className="text-3xl font-bold text-gray-800 mt-2">Check-in Rápido</h2>
        <p className="text-gray-600 mt-2">Forneça um pouco de contexto para uma análise mais precisa e personalizada.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="w-full space-y-6">
        {/* Stress Level */}
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-2 text-center">Como está seu nível de estresse agora?</label>
          <div className="flex justify-center items-center space-x-2 bg-gray-100 p-2 rounded-full">
            {[1, 2, 3, 4, 5].map(level => (
              <button
                key={level}
                type="button"
                onClick={() => setStressLevel(level)}
                className={`w-12 h-12 rounded-full text-lg font-bold transition-all duration-200 ${
                  stressLevel === level 
                    ? 'bg-rose-500 text-white scale-110 shadow-lg' 
                    : 'bg-white text-gray-700 hover:bg-rose-100'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
           <div className="flex justify-between text-sm text-gray-500 px-2 mt-1">
            <span>Baixo</span>
            <span>Alto</span>
          </div>
        </div>

        {/* Sleep Hours */}
        <div>
          <label htmlFor="sleep-hours" className="block text-lg font-semibold text-gray-700 mb-2 text-center">Quantas horas você dormiu na noite passada?</label>
          <input
            id="sleep-hours"
            type="number"
            value={sleepHours}
            onChange={(e) => setSleepHours(Number(e.target.value))}
            min="0"
            max="24"
            step="0.5"
            className="w-full p-3 text-center text-xl font-semibold border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition"
          />
        </div>

        {/* Main Goal */}
        <div>
          <label htmlFor="main-goal" className="block text-lg font-semibold text-gray-700 mb-2 text-center">Qual é seu principal objetivo de bem-estar para hoje?</label>
          <input
            id="main-goal"
            type="text"
            value={mainGoal}
            onChange={(e) => setMainGoal(e.target.value)}
            placeholder="Ex: Ter mais energia, me sentir mais calmo(a)..."
            required
            className="w-full p-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition"
          />
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row-reverse gap-4 pt-4">
          <button
            type="submit"
            className="w-full bg-rose-500 text-white font-bold py-3 px-8 rounded-full hover:bg-rose-600 transition-colors duration-300 text-lg shadow-lg"
          >
            Continuar para a Câmera
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="w-full bg-gray-200 text-gray-800 font-bold py-3 px-6 rounded-full hover:bg-gray-300 transition-colors duration-300"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};
