import { createApp } from 'vue'
import './assets/style.css?v=warm-sunset-final-perfect'
import App from './App.vue'
import router from './router'
import { initI18n } from './i18n'

initI18n()

const app = createApp(App)
app.use(router)
app.mount('#app')
// 糖葫芦应用门户 - 暖金日落设计系统完美激活
