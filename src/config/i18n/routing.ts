import {defineRouting} from 'next-intl/routing';
import { LANGUAGES } from './languages';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: LANGUAGES.map((lang) => lang.code),

  // Used when no locale matches
  defaultLocale: LANGUAGES[0].code
});
