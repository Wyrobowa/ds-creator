import { createElement } from 'react';
import type { Preview } from '@storybook/react-vite';

// Design system styles (tokens + themes)
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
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

  globalTypes: {
    theme: {
      name: 'Theme',
      defaultValue: 'light',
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

      return createElement(Story);
    },
  ],
};

export default preview;
