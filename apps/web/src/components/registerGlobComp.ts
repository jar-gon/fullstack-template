import type { App, Plugin } from 'vue';

import { SimpleForm } from './SimpleForm';
import { SimpleTable } from './SimpleTable';

const compList = [SimpleForm, SimpleTable];

export function registerGlobComp(app: App) {
  compList.forEach(comp => {
    app.use(comp as Plugin);
  });
}
