<template>
  <div id="app">
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="nav-brand">
        <router-link to="/" class="brand-link">我的博客</router-link>
      </div>
      
      <div class="nav-menu">
        <!-- 基础导航链接 -->
        <router-link to="/" class="nav-link">首页</router-link>
        <router-link to="/blog" class="nav-link">博客</router-link>
        <router-link to="/about" class="nav-link">关于</router-link>
        
        <!-- 条件渲染的导航 -->
        <router-link 
          v-if="isLoggedIn" 
          :to="`/user/${currentUserId}`" 
          class="nav-link"
        >
          个人中心
        </router-link>
        
        <router-link 
          v-if="isAdmin" 
          to="/admin" 
          class="nav-link admin-link"
        >
          管理后台
        </router-link>
        
        <!-- 登录/登出按钮 -->
        <router-link 
          v-if="!isLoggedIn" 
          to="/login" 
          class="nav-link login-btn"
        >
          登录
        </router-link>
        
        <button 
          v-if="isLoggedIn" 
          @click="logout" 
          class="nav-link logout-btn"
        >
          登出
        </button>
      </div>
    </nav>
    
    <!-- 面包屑导航 -->
    <div class="breadcrumb" v-if="breadcrumbs.length > 1">
      <span 
        v-for="(crumb, index) in breadcrumbs" 
        :key="index"
        class="breadcrumb-item"
      >
        <router-link 
          v-if="crumb.path && index < breadcrumbs.length - 1" 
          :to="crumb.path"
        >
          {{ crumb.name }}
        </router-link>
        <span v-else>{{ crumb.name }}</span>
        <span v-if="index < breadcrumbs.length - 1" class="separator"> / </span>
      </span>
    </div>
    
    <!-- 主要内容区域 -->
    <main class="main-content">
      <!-- 路由视图 - 这里显示匹配的组件 -->
      <router-view />
      
      <!-- 命名视图示例 -->
      <div v-if="$route.name === 'Dashboard'" class="dashboard-layout">
        <header class="dashboard-header">
          <router-view name="header" />
        </header>
        <aside class="dashboard-sidebar">
          <router-view name="sidebar" />
        </aside>
        <section class="dashboard-main">
          <router-view />
        </section>
      </div>
    </main>
    
    <!-- 页脚 -->
    <footer class="footer">
      <p>&copy; 2023 我的博客. All rights reserved.</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  
  data() {
    return {
      currentUserId: '123'
    }
  },
  
  computed: {
    // 检查用户是否登录
    isLoggedIn() {
      return localStorage.getItem('userToken') !== null
    },
    
    // 检查用户是否是管理员
    isAdmin() {
      return localStorage.getItem('userRole') === 'admin'
    },
    
    // 动态生成面包屑导航
    breadcrumbs() {
      const route = this.$route
      const breadcrumbs = []
      
      // 根据路由生成面包屑
      if (route.name === 'Home') {
        breadcrumbs.push({ name: '首页', path: '/' })
      } else if (route.name === 'Blog') {
        breadcrumbs.push({ name: '首页', path: '/' })
        breadcrumbs.push({ name: '博客', path: '/blog' })
      } else if (route.name === 'BlogPost') {
        breadcrumbs.push({ name: '首页', path: '/' })
        breadcrumbs.push({ name: '博客', path: '/blog' })
        breadcrumbs.push({ name: `文章 ${route.params.id}` })
      } else if (route.name === 'User' || route.matched.some(m => m.name === 'User')) {
        breadcrumbs.push({ name: '首页', path: '/' })
        breadcrumbs.push({ name: '用户中心', path: `/user/${route.params.userId}` })
        
        if (route.name === 'UserPosts') {
          breadcrumbs.push({ name: '我的文章' })
        } else if (route.name === 'UserSettings') {
          breadcrumbs.push({ name: '设置' })
        }
      }
      
      return breadcrumbs
    }
  },
  
  methods: {
    // 登出方法
    logout() {
      localStorage.removeItem('userToken')
      localStorage.removeItem('userRole')
      localStorage.removeItem('userId')
      
      // 如果当前页面需要登录权限，跳转到首页
      if (this.$route.meta.requiresAuth) {
        this.$router.push('/')
      }
      
      this.$message.success('已成功登出')
    }
  },
  
  // 监听路由变化
  watch: {
    '$route'(to, from) {
      console.log(`路由变化: ${from.path} -> ${to.path}`)
      
      // 可以在这里做一些路由变化时的处理
      // 比如关闭弹窗、重置表单等
    }
  }
}
</script>

<style scoped>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 导航栏样式 */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #2c3e50;
  color: white;
}

.brand-link {
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
}

.nav-menu {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

/* 活跃链接样式 */
.nav-link.router-link-active {
  background-color: #3498db;
}

.admin-link {
  background-color: #e74c3c;
}

.login-btn {
  background-color: #27ae60;
}

.logout-btn {
  background-color: #e67e22;
  border: none;
  cursor: pointer;
}

/* 面包屑导航 */
.breadcrumb {
  padding: 1rem 2rem;
  background-color: #ecf0f1;
  border-bottom: 1px solid #bdc3c7;
}

.breadcrumb-item a {
  color: #3498db;
  text-decoration: none;
}

.breadcrumb-item a:hover {
  text-decoration: underline;
}

.separator {
  margin: 0 0.5rem;
  color: #7f8c8d;
}

/* 主内容区域 */
.main-content {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

/* Dashboard 布局 */
.dashboard-layout {
  display: grid;
  grid-template-areas: 
    "header header"
    "sidebar main";
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr;
  gap: 1rem;
  min-height: 500px;
}

.dashboard-header {
  grid-area: header;
  background-color: #34495e;
  color: white;
  padding: 1rem;
}

.dashboard-sidebar {
  grid-area: sidebar;
  background-color: #ecf0f1;
  padding: 1rem;
}

.dashboard-main {
  grid-area: main;
  background-color: white;
  padding: 1rem;
  border: 1px solid #bdc3c7;
}

/* 页脚 */
.footer {
  background-color: #2c3e50;
  color: white;
  text-align: center;
  padding: 1rem;
  margin-top: auto;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 1rem;
  }
  
  .nav-menu {
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .main-content {
    padding: 1rem;
  }
  
  .dashboard-layout {
    grid-template-areas: 
      "header"
      "sidebar" 
      "main";
    grid-template-columns: 1fr;
  }
}
</style>
