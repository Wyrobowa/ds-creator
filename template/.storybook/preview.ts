import { createElement } from 'react';
import type { Preview } from '@storybook/react-vite';

// Design system styles (tokens + themes)
import '../src/styles/index.css';

const preview: Preview = {
  parameters: {
    a11y: {
      disable: false,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },

  initialGlobals: {
    theme: 'light',
  },

  globalTypes: {
    theme: {
      name: 'Theme',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
      },
    },
  },

  decorators: [
    (Story, context) => {
      const theme = context.globals.theme as 'light' | 'dark';
      const root = document.documentElement;

      if (theme === 'light') {
        delete root.dataset.theme;
      } else {
        root.dataset.theme = theme;
      }

      // The page around a story belongs to the theme too.
      document.body.style.backgroundColor = 'var(--ds-surface-0)';
      document.body.style.color = 'var(--ds-text-1)';

      return createElement(Story);
    },
  ],
};

export default preview;
