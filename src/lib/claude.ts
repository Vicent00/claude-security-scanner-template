import Anthropic from '@anthropic-ai/sdk';

// Inicializar cliente de Anthropic
export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Configuración del modelo
export const MODEL_CONFIG = {
  model: 'claude-sonnet-4-20250514' as const,
  maxTokens: 4096,
  temperature: 0.2, // Baja temperatura para respuestas consistentes
};

// Función helper para analizar contratos
export async function analyzeContract(code: string, prompt: string) {
  try {
    const response = await anthropic.messages.create({
      model: MODEL_CONFIG.model,
      max_tokens: MODEL_CONFIG.maxTokens,
      temperature: MODEL_CONFIG.temperature,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    // Extraer el texto de la respuesta
    const content = response.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Claude');
    }

    return content.text;
  } catch (error) {
    console.error('Error calling Claude API:', error);
    throw error;
  }
}
