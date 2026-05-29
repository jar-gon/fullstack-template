import type { App, Plugin } from 'vue';

import { SimpleForm } from './SimpleForm';
import { SimpleList } from './SimpleList';

const CustomComp = [SimpleForm, SimpleList];

export function registerGlobComp(app: App) {
  CustomComp.forEach(comp => {
    if (typeof comp === 'function') {
      app.component(comp.displayName || comp.name || 'Component', comp);
    } else {
      app.use(comp as Plugin);
    }
  });
}
