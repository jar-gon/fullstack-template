import type { App, Component } from 'vue';

export * from './_lodash';
export * from './date';
export * from './env';
export { default as request } from './request';

type Recordable = Record<string, unknown>;

type ComponentWithInstall<T extends Component> = T & {
  install?: (app: App) => void;
  displayName?: string;
  name?: string;
};

export function getPopupContainer(node?: HTMLElement | null): HTMLElement {
  return node?.parentElement ?? document.body;
}

export function valuesTrim(values: Recordable) {
  const params: Recordable = {};
  Object.keys(values).forEach(
    x => (params[x] = typeof values[x] === 'string' ? (values[x] as string).trim() : values[x])
  );
  return params;
}

export const withInstall = <T extends Component>(component: T, alias?: string) => {
  const comp = component as ComponentWithInstall<T>;
  comp.install = app => {
    app.component(comp.name || comp.displayName || 'Component', component);
    if (alias) {
      app.config.globalProperties[alias] = component;
    }
  };
  return component as ComponentWithInstall<T>;
};
