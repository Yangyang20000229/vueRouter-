<template>
  <div class="user-page">
    <!-- 用户信息头部 -->
    <div class="user-header">
      <div class="user-avatar">
        <img :src="user.avatar" :alt="user.name" />
      </div>
      <div class="user-info">
        <h1>{{ user.name }}</h1>
        <p class="user-bio">{{ user.bio }}</p>
        <div class="user-stats">
          <span>文章: {{ user.postCount }}</span>
          <span>粉丝: {{ user.followers }}</span>
          <span>关注: {{ user.following }}</span>
        </div>
      </div>
    </div>
    
    <!-- 子导航 -->
    <nav class="user-nav">
      <router-link 
        :to="`/user/${userId}`" 
        class="nav-item"
        exact
      >
        个人资料
      </router-link>
      <router-link 
        :to="`/user/${userId}/posts`" 
        class="nav-item"
      >
        我的文章
      </router-link>
      <router-link 
        v-if="isOwner"
        :to="`/user/${userId}/settings`" 
        class="nav-item"
      >
        设置
      </router-link>
    </nav>
    
    <!-- 子路由视图 -->
    <div class="user-content">
      <!-- 这里显示嵌套路由的内容 -->
      <router-view :user="user" :is-owner="isOwner" />
    </div>
    
    <!-- 路由信息展示 -->
    <div class="route-info">
      <h3>嵌套路由信息：</h3>
      <div class="info-grid">
        <div>
          <strong>当前路由:</strong> {{ $route.name }}
        </div>
        <div>
          <strong>路径:</strong> {{ $route.path }}
        </div>
        <div>
          <strong>参数:</strong> {{ JSON.stringify($route.params) }}
        </div>
        <div>
          <strong>匹配的路由:</strong> 
          {{ $route.matched.map(m => m.name || m.path).join(' > ') }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'User',
  
  // 接收路由参数
  props: ['userId'],
  
  data() {
    return {
      user: null,
      loading: true
    }
  },
  
  computed: {
    // 检查是否是用户本人
    isOwner() {
      const currentUserId = localStorage.getItem('userId')
      return currentUserId === this.userId
    }
  },
  
  methods: {
    // 加载用户数据
    async loadUser() {
      this.loading = true
      
      try {
        // 模拟 API 调用
        await new Promise(resolve => setTimeout(resolve, 300))
        
        // 模拟用户数据
        this.user = {
          id: this.userId,
          name: `用户${this.userId}`,
          bio: '这是一个热爱技术和生活的开发者',
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${this.userId}`,
          postCount: 42,
          followers: 128,
          following: 89,
          email: `user${this.userId}@example.com`,
          joinDate: '2023-01-01',
          location: '北京, 中国'
        }
      } catch (error) {
        console.error('加载用户数据失败:', error)
      } finally {
        this.loading = false
      }
    }
  },
  
  // 组件创建时加载用户数据
  async created() {
    await this.loadUser()
  },
  
  // 监听路由参数变化
  watch: {
    async userId(newId, oldId) {
      if (newId !== oldId) {
        await this.loadUser()
      }
    }
  }
}
</script>

<style scoped>
.user-page {
  max-width: 1000px;
  margin: 0 auto;
}

.user-header {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 2rem;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 2rem;
}

.user-avatar img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
}

.user-info h1 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.user-bio {
  color: #666;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.user-stats {
  display: flex;
  gap: 2rem;
}

.user-stats span {
  color: #3498db;
  font-weight: bold;
}

.user-nav {
  display: flex;
  background-color: white;
  border-radius: 8px;
  padding: 0;
  margin-bottom: 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  overflow: hidden;
}

.nav-item {
  flex: 1;
  padding: 1rem 2rem;
  text-align: center;
  text-decoration: none;
  color: #666;
  background-color: #f8f9fa;
  border-right: 1px solid #e9ecef;
  transition: all 0.2s;
}

.nav-item:last-child {
  border-right: none;
}

.nav-item:hover {
  background-color: #e9ecef;
  color: #2c3e50;
}

/* 活跃的导航项 */
.nav-item.router-link-active {
  background-color: #3498db;
  color: white;
}

.user-content {
  background-color: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 2rem;
  min-height: 300px;
}

.route-info {
  background-color: #f8f9fa;
  padding: 1rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.info-grid div {
  padding: 0.25rem 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .user-header {
    flex-direction: column;
    text-align: center;
    padding: 1rem;
  }
  
  .user-avatar img {
    width: 80px;
    height: 80px;
  }
  
  .user-stats {
    justify-content: center;
  }
  
  .user-nav {
    flex-direction: column;
  }
  
  .nav-item {
    border-right: none;
    border-bottom: 1px solid #e9ecef;
  }
  
  .nav-item:last-child {
    border-bottom: none;
  }
  
  .user-content {
    padding: 1rem;
  }
}
</style>
