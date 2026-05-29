import { type Component, computed, defineComponent, h } from 'vue';
import { useRoute } from 'vue-router';

import LayoutDefault from '@/layouts/default.vue';
import LayoutAdmin from '@/layouts/admin.vue';

const layoutMap: Record<string, Component> = {
  default: LayoutDefault,
  admin: LayoutAdmin,
};

const LayoutWrapper = defineComponent({
  name: 'LayoutWrapper',
  setup(_, { slots }) {
    const route = useRoute();
    const layoutName = computed(() => (route.meta.layout as string) || 'default');
    const layoutComponent = computed(() => layoutMap[layoutName.value] || LayoutDefault);

    return () => h(layoutComponent.value, null, { default: () => slots.default?.() });
  },
});

export default LayoutWrapper;
