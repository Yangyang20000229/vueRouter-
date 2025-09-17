<template>
  <div class="home">
    <h1>欢迎来到我的博客</h1>
    <p>这里是首页内容</p>
    
    <div class="quick-links">
      <h2>快速导航</h2>
      <div class="link-grid">
        <router-link to="/blog" class="quick-link">
          <h3>📝 博客文章</h3>
          <p>查看所有博客文章</p>
        </router-link>
        
        <router-link to="/about" class="quick-link">
          <h3>ℹ️ 关于我们</h3>
          <p>了解更多信息</p>
        </router-link>
        
        <router-link 
          v-if="isLoggedIn" 
          :to="`/user/${currentUserId}`" 
          class="quick-link"
        >
          <h3>👤 个人中心</h3>
          <p>管理您的账户</p>
        </router-link>
        
        <router-link 
          v-else 
          to="/login" 
          class="quick-link"
        >
          <h3>🔑 登录</h3>
          <p>登录您的账户</p>
        </router-link>
      </div>
    </div>
    
    <!-- 编程式导航示例 -->
    <div class="navigation-examples">
      <h2>编程式导航示例</h2>
      <div class="button-group">
        <button @click="goToBlog">跳转到博客</button>
        <button @click="goToRandomPost">随机文章</button>
        <button @click="goBack">返回上一页</button>
        <button @click="goForward">前进一页</button>
        <button @click="replaceRoute">替换当前路由</button>
      </div>
    </div>
    
    <!-- 路由信息展示 -->
    <div class="route-info">
      <h2>当前路由信息</h2>
      <pre>{{ routeInfo }}</pre>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
  
  data() {
    return {
      currentUserId: '123'
    }
  },
  
  computed: {
    isLoggedIn() {
      return localStorage.getItem('userToken') !== null
    },
    
    // 显示当前路由信息
    routeInfo() {
      return {
        path: this.$route.path,
        name: this.$route.name,
        params: this.$route.params,
        query: this.$route.query,
        hash: this.$route.hash,
        fullPath: this.$route.fullPath,
        meta: this.$route.meta
      }
    }
  },
  
  methods: {
    // 编程式导航示例
    goToBlog() {
      // 使用 push 方法导航
      this.$router.push('/blog')
    },
    
    goToRandomPost() {
      const randomId = Math.floor(Math.random() * 100) + 1
      // 使用对象形式导航
      this.$router.push({
        name: 'BlogPost',
        params: { id: randomId },
        query: { from: 'home' }
      })
    },
    
    goBack() {
      // 返回上一页
      this.$router.go(-1)
    },
    
    goForward() {
      // 前进一页
      this.$router.go(1)
    },
    
    replaceRoute() {
      // 替换当前路由（不会在历史记录中留下记录）
      this.$router.replace({
        path: '/about',
        query: { from: 'home-replace' }
      })
    }
  }
}
</script>

<style scoped>
.home {
  max-width: 800px;
  margin: 0 auto;
}

.quick-links {
  margin: 2rem 0;
}

.link-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.quick-link {
  display: block;
  padding: 1.5rem;
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s, box-shadow 0.2s;
}

.quick-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.quick-link h3 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.quick-link p {
  margin: 0;
  color: #6c757d;
}

.navigation-examples {
  margin: 2rem 0;
}

.button-group {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 1rem;
}

.button-group button {
  padding: 0.5rem 1rem;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.button-group button:hover {
  background-color: #2980b9;
}

.route-info {
  margin: 2rem 0;
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 4px;
}

.route-info pre {
  background-color: #e9ecef;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 0.9rem;
}
</style>
