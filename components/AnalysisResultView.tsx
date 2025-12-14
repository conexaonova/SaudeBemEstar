
import React from 'react';
import type { AnalysisResult, AnalysisCategory, PostureAnalysisCategory, CorrectiveExercise } from '../types';
import { 
  FatigueIcon, AnxietyIcon, SkinIcon, PostureIcon, AlertIcon, CheckCircleIcon, 
  HydrationIcon, StressIcon, EyeHealthIcon, LightBulbIcon
} from './Icons';

interface AnalysisResultViewProps {
  result: AnalysisResult;
  actions: React.ReactNode;
}

const CheckinSummary: React.FC<{ checkinData: AnalysisResult['checkinData'] }> = ({ checkinData }) => {
    if (!checkinData) return null;

    return (
        <div className="w-full max-w-4xl bg-gray-100 p-4 rounded-lg mb-6 text-center">
            <p className="text-gray-700">
                <span className="font-semibold">Seu check-in:</span> Estresse <span className="font-bold text-rose-600">{checkinData.stressLevel}/5</span> | 
                Sono <span className="font-bold text-rose-600">{checkinData.sleepHours}h</span> | 
                Objetivo: <span className="font-bold text-rose-600">"{checkinData.mainGoal}"</span>
            </p>
        </div>
    );
}

const getIconForCategory = (title: string) => {
    switch(title.toLowerCase()){
        case 'cansaço':
            return <FatigueIcon className="h-8 w-8 text-white" />;
        case 'ansiedade':
            return <AnxietyIcon className="h-8 w-8 text-white" />;
        case 'saúde da pele':
            return <SkinIcon className="h-8 w-8 text-white" />;
        case 'postura':
            return <PostureIcon className="h-8 w-8 text-white" />;
        case 'hidratação':
            return <HydrationIcon className="h-8 w-8 text-white" />;
        case 'estresse':
            return <StressIcon className="h-8 w-8 text-white" />;
        case 'saúde ocular':
            return <EyeHealthIcon className="h-8 w-8 text-white" />;
        default:
            return null;
    }
};

const getBackgroundColor = (title: string) => {
     switch(title.toLowerCase()){
        case 'cansaço': return "bg-blue-500";
        case 'ansiedade': return "bg-purple-500";
        case 'saúde da pele': return "bg-pink-500";
        case 'postura': return "bg-green-500";
        case 'hidratação': return "bg-cyan-500";
        case 'estresse': return "bg-indigo-500";
        case 'saúde ocular': return "bg-sky-500";
        default: return "bg-gray-500";
    }
}

const NutritionalTip: React.FC<{ title: string }> = ({ title }) => {
  let tip: string | null = null;

  switch (title.toLowerCase()) {
    case 'saúde da pele':
      tip = "Considere alimentos ricos em antioxidantes (frutas vermelhas) e gorduras saudáveis (abacate, nozes) para apoiar a vitalidade da pele.";
      break;
    case 'hidratação':
      tip = "Além de água, alimentos como melancia, pepino e laranja são ricos em água e ajudam a manter a hidratação.";
      break;
    case 'cansaço':
      tip = "Para energia sustentada, opte por carboidratos complexos (aveia) e proteínas magras. Evite excesso de açúcar.";
      break;
    default:
      return null;
  }

  return (
    <div className="mt-4 pt-4 border-t border-gray-200">
      <h4 className="font-semibold text-gray-800 mb-2">Dica Nutricional</h4>
      <div className="flex items-start text-sm text-gray-600 bg-emerald-50 p-3 rounded-md">
        <CheckCircleIcon className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0 text-emerald-500" />
        <p>{tip}</p>
      </div>
    </div>
  );
};

const CorrectiveExercises: React.FC<{ exercises?: CorrectiveExercise[] }> = ({ exercises }) => {
  if (!exercises || exercises.length === 0) {
    return null;
  }

  return (
    <div className="mb-4">
      <h4 className="font-semibold text-gray-800 mb-2">Exercícios Corretivos Sugeridos:</h4>
      <ul className="space-y-3">
        {exercises.map((item, index) => (
          <li key={index} className="bg-green-50 p-3 rounded-lg border border-green-200">
            <p className="font-semibold text-green-800">{item.deviation}:</p>
            <p className="text-gray-700">{item.exercise}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

const ContributingFactor: React.FC<{ factor?: string }> = ({ factor }) => {
  if (!factor) {
    return null;
  }

  return (
    <div className="mt-4 mb-4 p-3 bg-sky-50 rounded-lg border border-sky-200">
      <div className="flex items-start">
        <LightBulbIcon className="h-6 w-6 mr-3 text-sky-500 flex-shrink-0" />
        <div>
          <h4 className="font-semibold text-sky-800 mb-1">Fator Contribuinte</h4>
          <p className="text-sm text-sky-900">{factor}</p>
        </div>
      </div>
    </div>
  );
};

const ResultCard: React.FC<{ title: string; data: AnalysisCategory | PostureAnalysisCategory }> = ({ title, data }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
    <div className={`p-4 flex items-center space-x-4 ${getBackgroundColor(title)}`}>
      {getIconForCategory(title)}
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
    <div className="p-6">
      <p className="text-lg font-semibold text-gray-700 mb-2">
        Avaliação: <span className={`font-bold ${data.isUrgent ? 'text-rose-600' : 'text-gray-900'}`}>{data.evaluation}</span>
      </p>
      <p className="text-gray-600">{data.explanation}</p>

      <ContributingFactor factor={data.contributingFactor} />

      {title === 'Postura' && (data as PostureAnalysisCategory).posturalDeviations && (data as PostureAnalysisCategory).posturalDeviations.length > 0 && (
        <div className="my-4">
          <h4 className="font-semibold text-gray-800 mb-2">Desvios Observados:</h4>
          <div className="flex flex-wrap gap-2">
            {(data as PostureAnalysisCategory).posturalDeviations.map((deviation, index) => (
              <span key={index} className="bg-orange-100 text-orange-800 text-sm font-medium px-3 py-1 rounded-full">
                {deviation}
              </span>
            ))}
          </div>
        </div>
      )}

      {title === 'Postura' && <CorrectiveExercises exercises={(data as PostureAnalysisCategory).correctiveExercises} />}

      <div>
        <h4 className="font-semibold text-gray-800 mb-2 mt-4">Recomendações:</h4>
        <ul className="space-y-2">
          {data.recommendations.map((rec, index) => (
            <li
              key={index}
              className={`flex items-start p-2 rounded-md transition-colors duration-200 ${
                data.isUrgent ? 'bg-rose-50' : ''
              }`}
            >
              <CheckCircleIcon
                className={`h-5 w-5 mr-2 mt-0.5 flex-shrink-0 ${
                  data.isUrgent ? 'text-rose-500' : 'text-green-500'
                }`}
              />
              <span className={data.isUrgent ? 'text-rose-900 font-semibold' : 'text-gray-600'}>
                {rec}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <NutritionalTip title={title} />
    </div>
  </div>
);

export const AnalysisResultView: React.FC<AnalysisResultViewProps> = ({ result, actions }) => {
  return (
    <div className="flex flex-col items-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Resultados da sua Análise de Bem-Estar</h2>
       <p className="text-gray-500 mb-4 text-center">
        Realizada em: {new Date(result.timestamp).toLocaleString('pt-BR')}
      </p>
      
      <CheckinSummary checkinData={result.checkinData} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-8">
        <ResultCard title="Cansaço" data={result.fatigue} />
        <ResultCard title="Ansiedade" data={result.anxiety} />
        <ResultCard title="Estresse" data={result.stress} />
        <ResultCard title="Saúde da Pele" data={result.skinHealth} />
        <ResultCard title="Hidratação" data={result.hydration} />
        <ResultCard title="Saúde Ocular" data={result.eyeHealth} />
        <ResultCard title="Postura" data={result.posture} />
      </div>

      <div className="w-full max-w-4xl bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md mb-8 flex items-start">
        <AlertIcon className="h-6 w-6 mr-3 flex-shrink-0" />
        <div>
           <p className="font-bold">Aviso Importante</p>
           <p>{result.disclaimer}</p>
        </div>
      </div>
      
      <div className="w-full flex justify-center mt-4">
        {actions}
      </div>

    </div>
  );
};
