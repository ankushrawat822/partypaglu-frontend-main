import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
