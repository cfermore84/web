import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { router } from './router'
import './styles/colors.css'
import './styles/typography.css'
import './styles/style.css'
import App from './App.vue'

createApp(App)
    .use(createPinia())
    .use(router)
    .mount('#app')
