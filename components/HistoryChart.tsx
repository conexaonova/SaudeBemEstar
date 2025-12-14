
import React from 'react';
import type { AnalysisResult } from '../types';

interface HistoryChartProps {
  history: AnalysisResult[];
}

const countUrgentIssues = (result: AnalysisResult): number => {
  return Object.values(result).filter(value => typeof value === 'object' && value.isUrgent).length;
};

export const HistoryChart: React.FC<HistoryChartProps> = ({ history }) => {
  if (history.length < 2) {
    return (
      <div className="text-center text-gray-500 p-8 bg-gray-50 rounded-lg">
        <p>Faça pelo menos duas análises para ver suas tendências de bem-estar.</p>
      </div>
    );
  }

  // Reverse history to show oldest first
  const chartData = history.slice(0, 10).reverse().map(result => ({
    date: new Date(result.timestamp).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    urgentCount: countUrgentIssues(result),
  }));

  const maxUrgentCount = Math.max(...chartData.map(d => d.urgentCount), 1);
  const chartHeight = 150;
  const barWidth = 30;
  const chartWidth = chartData.length * (barWidth + 20);

  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
        <h3 className="font-bold text-lg text-gray-800 mb-4">Tendência de Pontos de Atenção</h3>
        <div className="overflow-x-auto">
            <svg width={chartWidth} height={chartHeight + 30} aria-label="Gráfico de tendências de bem-estar">
                <g>
                {chartData.map((data, index) => {
                    const barHeight = data.urgentCount > 0 ? (data.urgentCount / maxUrgentCount) * chartHeight : 0;
                    const x = index * (barWidth + 20) + 10;
                    const y = chartHeight - barHeight;
                    return (
                    <g key={index}>
                        <rect
                            x={x}
                            y={y}
                            width={barWidth}
                            height={barHeight}
                            className="fill-rose-400 hover:fill-rose-600 transition-colors"
                            rx="4"
                        >
                             <title>{`${data.date}: ${data.urgentCount} ponto(s) de atenção`}</title>
                        </rect>
                        <text
                            x={x + barWidth / 2}
                            y={y - 5}
                            textAnchor="middle"
                            className="fill-gray-800 font-semibold text-sm"
                        >
                        {data.urgentCount}
                        </text>
                        <text
                            x={x + barWidth / 2}
                            y={chartHeight + 20}
                            textAnchor="middle"
                            className="fill-gray-500 text-xs"
                        >
                        {data.date}
                        </text>
                    </g>
                    );
                })}
                </g>
            </svg>
        </div>
    </div>
  );
};
