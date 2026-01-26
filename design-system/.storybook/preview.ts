import type { Preview } from '@storybook/react-vite';

// Global styles
import '../src/styles/ds.css';
import '../src/index.css';

const preview: Preview = {
  parameters: {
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

      // <html data-theme="dark"> ... </html>
      const root = document.documentElement;
      if (theme === 'dark') {
        root.dataset.theme = 'dark';
      } else {
        delete root.dataset.theme;
      }

      return Story();
    },
  ],
};

export default preview;
