import type { Preview } from '@storybook/react-vite';
import '../src/styles.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'canvas',
      values: [
        { name: 'canvas', value: '#0a0d12' },
        { name: 'surface', value: '#111722' },
        { name: 'card', value: '#161e2b' },
      ],
    },
    a11y: {
      element: '#storybook-root',
      config: {},
      options: {},
    },
    layout: 'centered',
  },
  globalTypes: {},
};

export default preview;
