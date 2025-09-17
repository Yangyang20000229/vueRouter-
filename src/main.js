import Vue from 'vue'
import App from './App.vue'
import router from './router'

// 模拟消息提示组件
Vue.prototype.$message = {
  success: (message) => alert(`✅ ${message}`),
  error: (message) => alert(`❌ ${message}`),
  info: (message) => alert(`ℹ️ ${message}`)
}

Vue.config.productionTip = false

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
