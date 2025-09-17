<template>
  <div class="login-page">
    <div class="login-container">
      <h1>用户登录</h1>
      
      <!-- 显示重定向信息 -->
      <div v-if="redirectPath" class="redirect-info">
        <p>登录后将跳转到: <strong>{{ redirectPath }}</strong></p>
      </div>
      
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label for="username">用户名:</label>
          <input 
            id="username"
            v-model="form.username" 
            type="text" 
            required
            placeholder="请输入用户名"
          />
        </div>
        
        <div class="form-group">
          <label for="password">密码:</label>
          <input 
            id="password"
            v-model="form.password" 
            type="password" 
            required
            placeholder="请输入密码"
          />
        </div>
        
        <div class="form-group">
          <label class="checkbox-label">
            <input 
              v-model="form.remember" 
              type="checkbox"
            />
            记住我
          </label>
        </div>
        
        <button 
          type="submit" 
          :disabled="loading"
          class="login-btn"
        >
          {{ loading ? '登录中...' : '登录' }}
        </button>
      </form>
      
      <!-- 演示账号信息 -->
      <div class="demo-accounts">
        <h3>演示账号:</h3>
        <div class="account-list">
          <div class="account-item" @click="fillAccount('user', 'user123')">
            <strong>普通用户:</strong> user / user123
          </div>
          <div class="account-item" @click="fillAccount('admin', 'admin123')">
            <strong>管理员:</strong> admin / admin123
          </div>
        </div>
      </div>
      
      <!-- 导航链接 -->
      <div class="nav-links">
        <router-link to="/" class="nav-link">返回首页</router-link>
        <router-link to="/blog" class="nav-link">浏览博客</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Login',
  
  data() {
    return {
      loading: false,
      form: {
        username: '',
        password: '',
        remember: false
      }
    }
  },
  
  computed: {
    // 获取重定向路径
    redirectPath() {
      return this.$route.query.redirect || null
    }
  },
  
  methods: {
    // 处理登录
    async handleLogin() {
      if (!this.form.username || !this.form.password) {
        this.$message.error('请输入用户名和密码')
        return
      }
      
      this.loading = true
      
      try {
        // 模拟登录 API 调用
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // 简单的账号验证
        const validAccounts = {
          'user': { password: 'user123', role: 'user', userId: '123' },
          'admin': { password: 'admin123', role: 'admin', userId: '1' }
        }
        
        const account = validAccounts[this.form.username]
        
        if (account && account.password === this.form.password) {
          // 登录成功，保存用户信息
          localStorage.setItem('userToken', 'fake-jwt-token')
          localStorage.setItem('userRole', account.role)
          localStorage.setItem('userId', account.userId)
          
          if (this.form.remember) {
            localStorage.setItem('rememberMe', 'true')
          }
          
          this.$message.success('登录成功！')
          
          // 跳转到重定向路径或首页
          const redirectTo = this.redirectPath || '/'
          this.$router.push(redirectTo)
          
        } else {
          throw new Error('用户名或密码错误')
        }
        
      } catch (error) {
        this.$message.error(error.message || '登录失败，请重试')
      } finally {
        this.loading = false
      }
    },
    
    // 填充演示账号
    fillAccount(username, password) {
      this.form.username = username
      this.form.password = password
    }
  },
  
  // 组件创建时检查是否已登录
  created() {
    // 如果已经登录，直接跳转
    if (localStorage.getItem('userToken')) {
      this.$router.push(this.redirectPath || '/')
    }
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1rem;
}

.login-container {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  width: 100%;
  max-width: 400px;
}

.login-container h1 {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #2c3e50;
}

.redirect-info {
  background-color: #e8f4f8;
  padding: 1rem;
  border-radius: 6px;
  margin-bottom: 1.5rem;
  text-align: center;
}

.redirect-info p {
  margin: 0;
  color: #2c3e50;
  font-size: 0.9rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 0.5rem;
  font-weight: bold;
  color: #495057;
}

.form-group input[type="text"],
.form-group input[type="password"] {
  padding: 0.75rem;
  border: 1px solid #ced4da;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group input[type="text"]:focus,
.form-group input[type="password"]:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.checkbox-label {
  display: flex !important;
  flex-direction: row !important;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  margin: 0;
}

.login-btn {
  padding: 0.75rem;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 0.5rem;
}

.login-btn:hover:not(:disabled) {
  background-color: #2980b9;
}

.login-btn:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
}

.demo-accounts {
  margin-top: 2rem;
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 6px;
}

.demo-accounts h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
  font-size: 1rem;
}

.account-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.account-item {
  padding: 0.5rem;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
  font-size: 0.9rem;
}

.account-item:hover {
  background-color: #e9ecef;
}

.nav-links {
  display: flex;
  justify-content: space-between;
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid #e9ecef;
}

.nav-link {
  color: #3498db;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s;
}

.nav-link:hover {
  color: #2980b9;
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 480px) {
  .login-container {
    padding: 1.5rem;
  }
  
  .nav-links {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }
}
</style>
