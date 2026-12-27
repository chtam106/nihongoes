import { CssBaseline, ThemeProvider } from '@mui/material';
import type { Decorator, Preview } from '@storybook/react-vite';
import { NextIntlClientProvider } from 'next-intl';
import '@/index.css';
import { messagesIn } from '@/i18n/messages/index.ts';
import { appTheme } from '@/theme/app-theme.ts';
import { __setStorybookPathname } from './next-navigation-mock.ts';

const withProviders: Decorator = (Story) => {
  __setStorybookPathname('/');

  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <NextIntlClientProvider locale="vi" messages={messagesIn('vi')}>
        <Story />
      </NextIntlClientProvider>
    </ThemeProvider>
  );
};

const preview: Preview = {
  decorators: [withProviders],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  }
};

export default preview;
