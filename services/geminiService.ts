
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult, CheckinData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    fatigue: {
      type: Type.OBJECT,
      properties: {
        evaluation: { type: Type.STRING, description: "Avaliação do nível de cansaço (ex: 'Baixo', 'Moderado', 'Sinais evidentes')." },
        explanation: { type: Type.STRING, description: "Explicação baseada em indicadores visuais como olheiras, pálpebras caídas, etc." },
        contributingFactor: { type: Type.STRING, description: "Explicação detalhada de como os dados do check-in (estresse, sono) e os indicadores visuais se combinam para a avaliação desta categoria." },
        recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Pelo menos três recomendações acionáveis, incluindo dicas de autocuidado, exercícios leves ou técnicas de relaxamento." },
        isUrgent: { type: Type.BOOLEAN, description: "Defina como 'true' se a avaliação for 'Moderado' ou 'Sinais evidentes'."}
      },
      required: ["evaluation", "explanation", "contributingFactor", "recommendations", "isUrgent"]
    },
    anxiety: {
      type: Type.OBJECT,
      properties: {
        evaluation: { type: Type.STRING, description: "Avaliação do nível de ansiedade (ex: 'Baixo', 'Moderado', 'Sinais evidentes')." },
        explanation: { type: Type.STRING, description: "Explicação baseada em indicadores como tensão facial, testa franzida, etc." },
        contributingFactor: { type: Type.STRING, description: "Explicação detalhada de como os dados do check-in (estresse, sono) e os indicadores visuais se combinam para a avaliação desta categoria." },
        recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Pelo menos três recomendações acionáveis, incluindo dicas de autocuidado, exercícios leves ou técnicas de relaxamento." },
        isUrgent: { type: Type.BOOLEAN, description: "Defina como 'true' se a avaliação for 'Moderado' ou 'Sinais evidentes'."}
      },
      required: ["evaluation", "explanation", "contributingFactor", "recommendations", "isUrgent"]
    },
    skinHealth: {
      type: Type.OBJECT,
      properties: {
        evaluation: { type: Type.STRING, description: "Avaliação da saúde da pele (ex: 'Boa', 'Necessita de cuidados', 'Sinais de irritação')." },
        explanation: { type: Type.STRING, description: "Explicação baseada em acne, secura, tom irregular, etc." },
        contributingFactor: { type: Type.STRING, description: "Explicação detalhada de como os dados do check-in (estresse, sono) e os indicadores visuais se combinam para a avaliação desta categoria." },
        recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Pelo menos três recomendações acionáveis, incluindo dicas de autocuidado, exercícios leves ou técnicas de relaxamento." },
        isUrgent: { type: Type.BOOLEAN, description: "Defina como 'true' se a avaliação for 'Necessita de cuidados' ou 'Sinais de irritação'."}
      },
      required: ["evaluation", "explanation", "contributingFactor", "recommendations", "isUrgent"]
    },
    posture: {
      type: Type.OBJECT,
      properties: {
        evaluation: { type: Type.STRING, description: "Avaliação da postura (ex: 'Alinhada', 'Desvio leve', 'Desvio notável')." },
        explanation: { type: Type.STRING, description: "Explicação baseada na inclinação da cabeça, ombros desiguais, etc." },
        contributingFactor: { type: Type.STRING, description: "Explicação detalhada de como os dados do check-in (estresse, sono) e os indicadores visuais se combinam para a avaliação desta categoria." },
        posturalDeviations: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Uma lista de desvios posturais específicos observados (ex: 'Ombros caídos', 'Cabeça projetada para frente'). Se nenhum for observado, retorne um array vazio."
        },
        correctiveExercises: {
            type: Type.ARRAY,
            description: "Uma lista de exercícios corretivos específicos para os desvios posturais observados. Cada item deve ser um objeto com 'deviation' e 'exercise'. Ex: { deviation: 'Ombros caídos', exercise: 'Alongamento de peitoral no batente da porta.' }. Se nenhum exercício for aplicável, retorne um array vazio.",
            items: {
              type: Type.OBJECT,
              properties: {
                deviation: { type: Type.STRING },
                exercise: { type: Type.STRING }
              },
              required: ["deviation", "exercise"]
            }
        },
        recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Pelo menos três recomendações acionáveis, incluindo dicas de autocuidado, exercícios leves ou técnicas de relaxamento." },
        isUrgent: { type: Type.BOOLEAN, description: "Defina como 'true' se a avaliação for 'Desvio leve' ou 'Desvio notável'."}
      },
       required: ["evaluation", "explanation", "contributingFactor", "posturalDeviations", "correctiveExercises", "recommendations", "isUrgent"]
    },
    hydration: {
      type: Type.OBJECT,
      properties: {
        evaluation: { type: Type.STRING, description: "Avaliação do nível de hidratação (ex: 'Bom', 'Regular', 'Sinais de desidratação')." },
        explanation: { type: Type.STRING, description: "Explicação baseada em lábios ressecados, pele opaca, etc." },
        contributingFactor: { type: Type.STRING, description: "Explicação detalhada de como os dados do check-in (estresse, sono) e os indicadores visuais se combinam para a avaliação desta categoria." },
        recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Pelo menos três recomendações acionáveis, incluindo dicas de autocuidado, exercícios leves ou técnicas de relaxamento." },
        isUrgent: { type: Type.BOOLEAN, description: "Defina como 'true' se a avaliação for 'Regular' ou 'Sinais de desidratação'."}
      },
      required: ["evaluation", "explanation", "contributingFactor", "recommendations", "isUrgent"]
    },
    stress: {
      type: Type.OBJECT,
      properties: {
        evaluation: { type: Type.STRING, description: "Avaliação do nível de estresse (ex: 'Relaxado', 'Tensão moderada', 'Sinais de estresse')." },
        explanation: { type: Type.STRING, description: "Explicação baseada em tensão na mandíbula, testa franzida, etc." },
        contributingFactor: { type: Type.STRING, description: "Explicação detalhada de como os dados do check-in (estresse, sono) e os indicadores visuais se combinam para a avaliação desta categoria." },
        recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Pelo menos três recomendações acionáveis, incluindo dicas de autocuidado, exercícios leves ou técnicas de relaxamento." },
        isUrgent: { type: Type.BOOLEAN, description: "Defina como 'true' se a avaliação for 'Tensão moderada' ou 'Sinais de estresse'."}
      },
      required: ["evaluation", "explanation", "contributingFactor", "recommendations", "isUrgent"]
    },
    eyeHealth: {
      type: Type.OBJECT,
      properties: {
        evaluation: { type: Type.STRING, description: "Avaliação da saúde ocular (ex: 'Descansados', 'Cansaço visual', 'Sinais de irritação')." },
        explanation: { type: Type.STRING, description: "Explicação baseada em vermelhidão, inchaço, olheiras, etc." },
        contributingFactor: { type: Type.STRING, description: "Explicação detalhada de como os dados do check-in (estresse, sono) e os indicadores visuais se combinam para a avaliação desta categoria." },
        recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Pelo menos três recomendações acionáveis, incluindo dicas de autocuidado, exercícios leves ou técnicas de relaxamento." },
        isUrgent: { type: Type.BOOLEAN, description: "Defina como 'true' se a avaliação for 'Cansaço visual' ou 'Sinais de irritação'."}
      },
      required: ["evaluation", "explanation", "contributingFactor", "recommendations", "isUrgent"]
    },
    disclaimer: {
        type: Type.STRING,
        description: "Um aviso de que a análise não substitui um diagnóstico médico profissional."
    }
  },
  required: ["fatigue", "anxiety", "skinHealth", "posture", "hydration", "stress", "eyeHealth", "disclaimer"]
};

export const analyzeImage = async (base64ImageData: string, checkinData: CheckinData): Promise<AnalysisResult> => {
  const model = "gemini-2.5-flash";
  const prompt = `
    Você é um sistema especialista em análise de bem-estar e fisiologia, agindo como um conselheiro empático e experiente. Sua função é analisar uma imagem e dados de um check-in de bem-estar para fornecer uma avaliação contextualizada, personalizada e acionável.

    **Dados de Entrada:**
    1.  **Imagem:** Rosto e tronco de uma pessoa.
    2.  **Check-in do Usuário:**
        *   Nível de estresse (1-5): ${checkinData.stressLevel}
        *   Horas de sono: ${checkinData.sleepHours}
        *   Principal objetivo do dia: "${checkinData.mainGoal}"

    **Sua Tarefa:**
    Analise a imagem e **CRUZE** as informações visuais com os dados do check-in do usuário para cada categoria. A explicação e as recomendações devem ser **diretamente influenciadas** por esse contexto.

    **Instruções por Categoria:**
    *   **Fator Contribuinte (NOVO E OBRIGATÓRIO):** Para cada categoria, preencha o campo 'contributingFactor'. Neste campo, explique de forma clara como a sua avaliação é uma combinação dos dados visuais da foto e dos dados do check-in. Exemplo: "Seus sinais de cansaço visual, como olheiras leves, combinados com as ${checkinData.sleepHours} horas de sono que você reportou, sugerem que a principal causa do seu cansaço hoje é a falta de descanso."
    *   **Cansaço:** Correlacione indicadores visuais (olheiras, pálpebras) com as horas de sono reportadas.
    *   **Ansiedade/Estresse:** Compare a tensão facial observada com o nível de estresse auto-reportado. Valide o sentimento do usuário (ex: "Sua expressão facial reflete o nível de estresse que você reportou...").
    *   **Saúde da Pele e Hidratação:** Avalie os sinais visuais. Se relevante, conecte a aparência da pele com o possível impacto do estresse ou falta de sono.
    *   **Postura:** Analise a postura como de costume. Se houver desvios, sugira que podem ser exacerbados por estresse ou cansaço. Para cada desvio postural encontrado, forneça um exercício corretivo específico e simples na lista 'correctiveExercises'. Por exemplo, para 'Ombros caídos', sugira 'Alongamento de peitoral no batente da porta'.
    *   **Saúde Ocular:** Conecte sinais de cansaço visual com a falta de sono e o estresse.
    *   **Recomendações:** ESSA É A PARTE MAIS IMPORTANTE. Forneça **pelo menos três recomendações** acionáveis e diversificadas para cada categoria. As recomendações devem ser **personalizadas** para ajudar o usuário a alcançar seu **principal objetivo do dia: "${checkinData.mainGoal}"**. Inclua uma mistura de:
        *   **Ações Imediatas:** Dicas práticas que podem ser feitas agora.
        *   **Autocuidado:** Sugestões para bem-estar e relaxamento.
        *   **Exercícios Leves:** Alongamentos simples ou atividades físicas de baixa intensidade.
        *   **Técnicas de Relaxamento:** Como respiração profunda ou pausas conscientes.
      Por exemplo, se o objetivo é "ter mais energia", as recomendações para cansaço devem focar em ações energizantes (ex: um alongamento, beber um copo de água gelada, ouvir uma música animada), não apenas "durma mais".

    **Regras de Saída:**
    *   Para cada categoria, defina 'isUrgent' como 'true' se a avaliação indicar um nível de preocupação (Moderado, Sinais evidentes, etc.).
    *   Para 'Postura', liste os desvios observados em 'posturalDeviations' e preencha 'correctiveExercises' com exemplos práticos.
    *   Responda estritamente no formato JSON, aderindo ao esquema fornecido. O aviso (disclaimer) deve estar em português e ser claro sobre a natureza não-médica da análise.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64ImageData,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    if (!response.text) {
      throw new Error("API response is empty.");
    }

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);

    return result as AnalysisResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to analyze image with Gemini API.");
  }
};
