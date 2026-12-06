import type { ModelContribution } from '@core/modelManagement/contracts';

export const GPT_IMAGE_MODEL_CONTRIBUTIONS: readonly ModelContribution[] = [
  {
    id: 'image.openai.gpt-image-2.6-sunburst',
    groupId: 'image.gpt-image',
    groupLabel: 'GPT-Image 2.6',
    label: 'GPT-Image 2.6 Sunburst',
    capability: 'image',
    connection: 'official-api',
    provider: 'openai',
    model: 'gpt-image-2.6-sunburst',
    execution: 'available',
    defaultSize: '1024x1024',
    documentationUrl: 'https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst'
  },
  {
    id: 'image.openai.gpt-image-2.6-flare',
    groupId: 'image.gpt-image',
    groupLabel: 'GPT-Image 2.6',
    label: 'GPT-Image 2.6 Flare',
    capability: 'image',
    connection: 'official-api',
    provider: 'openai',
    model: 'gpt-image-2.6-flare',
    execution: 'available',
    defaultSize: '1024x1024',
    documentationUrl: 'https://developers.openai.com/api/docs/models/gpt-image-2.6-flare'
  }
];
