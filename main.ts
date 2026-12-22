import type { StorybookConfig } from '@storybook/react-vite';
import { fileURLToPath } from 'node:url';

export default {
  stories: ['./*.stories.tsx'],
  framework: '@storybook/react-vite',
  // The config lives at the repository root. Keep the builder rooted here too.
  viteFinal: (config) => ({ ...config, root: fileURLToPath(new URL('.', import.meta.url)) }),
} satisfies StorybookConfig;
