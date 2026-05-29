import 'element-plus/dist/index.css';
import './styles/main.scss';

import { createApp } from 'vue';
import store from './stores';
import router from './router';
import App from './App.vue';

import { registerGlobComp } from '@/components/registerGlobComp';

const app = createApp(App);

app.use(store);
app.use(router);

registerGlobComp(app);

app.mount('#app');
