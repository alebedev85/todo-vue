// import './assets/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)   // создаём приложение
app.use(createPinia())       // подключаем Pinia
app.mount('#app')            // монтируем