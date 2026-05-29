import { isProd } from './env';

if (!isProd()) {
  import('vconsole').then(({ default: VConsole }) => {
    new VConsole();
  });
}
