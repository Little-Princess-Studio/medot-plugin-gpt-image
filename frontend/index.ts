import { pluginRegistry } from '@core/plugins/core/PluginRegistry';
import { registerGenerationAdapters } from '@core/modelManagement/generationRegistry';
import { GPT_IMAGE_MODEL_CONTRIBUTIONS } from './modelContributions';

export default async function registerGptImagePlugin(): Promise<boolean> {
  const registered = await pluginRegistry.register({
    id: 'generation-gpt-image',
    name: 'OpenAI GPT-Image',
    version: '0.1.0',
    author: 'Medot Team',
    category: 'custom',
    contributes: { models: [...GPT_IMAGE_MODEL_CONTRIBUTIONS] }
  }, new Map(), new Map());
  if (registered) {
    registerGenerationAdapters('generation-gpt-image', [
      { id: 'gpt-image-2.6-sunburst', provider: 'openai', model: 'gpt-image-2.6-sunburst', defaultForProvider: true, sizes: ['1024x1024'], referenceCount: 0 },
      { id: 'gpt-image-2.6-flare', provider: 'openai', model: 'gpt-image-2.6-flare', sizes: ['1024x1024'], referenceCount: 0 }
    ]);
  }
  return registered;
}
