import {routing} from '@/config/i18n/routing';
import {formats} from '@/config/i18n/request';
import messages_en from './shared/translates/en.json';
import messages_ru from './shared/translates/ru.json';

declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages_en | typeof messages_ru;
    Formats: typeof formats;
  }
}
