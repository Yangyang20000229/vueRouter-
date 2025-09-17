<template>
  <div class="user-profile">
    <h2>个人资料</h2>
    
    <div v-if="user" class="profile-content">
      <!-- 基本信息 -->
      <div class="info-section">
        <h3>基本信息</h3>
        <div class="info-grid">
          <div class="info-item">
            <label>用户ID:</label>
            <span>{{ user.id }}</span>
          </div>
          <div class="info-item">
            <label>用户名:</label>
            <span>{{ user.name }}</span>
          </div>
          <div class="info-item">
            <label>邮箱:</label>
            <span>{{ user.email }}</span>
          </div>
          <div class="info-item">
            <label>注册时间:</label>
            <span>{{ user.joinDate }}</span>
          </div>
          <div class="info-item">
            <label>所在地:</label>
            <span>{{ user.location }}</span>
          </div>
        </div>
      </div>
      
      <!-- 统计信息 -->
      <div class="info-section">
        <h3>统计信息</h3>
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-number">{{ user.postCount }}</div>
            <div class="stat-label">发布文章</div>
          </div>
          <div class="stat-card">
            <div class="stat-number">{{ user.followers }}</div>
            <div class="stat-label">粉丝数量</div>
          </div>
          <div class="stat-card">
            <div class="stat-number">{{ user.following }}</div>
            <div class="stat-label">关注数量</div>
          </div>
          <div class="stat-card">
            <div class="stat-number">{{ totalViews }}</div>
            <div class="stat-label">总阅读量</div>
          </div>
        </div>
      </div>
      
      <!-- 最近活动 -->
      <div class="info-section">
        <h3>最近活动</h3>
        <div class="activity-list">
          <div 
            v-for="activity in recentActivities" 
            :key="activity.id"
            class="activity-item"
          >
            <div class="activity-icon">{{ activity.icon }}</div>
            <div class="activity-content">
              <div class="activity-text">{{ activity.text }}</div>
              <div class="activity-time">{{ activity.time }}</div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 操作按钮 -->
      <div class="actions">
        <button 
          v-if="!isOwner" 
          @click="followUser"
          :class="['action-btn', isFollowing ? 'following' : 'follow']"
        >
          {{ isFollowing ? '已关注' : '关注' }}
        </button>
        
        <router-link 
          v-if="isOwner" 
          :to="`/user/${user.id}/settings`"
          class="action-btn edit-btn"
        >
          编辑资料
        </router-link>
        
        <router-link 
          :to="`/user/${user.id}/posts`"
          class="action-btn posts-btn"
        >
          查看文章
        </router-link>
      </div>
    </div>
    
    <div v-else class="loading">
      <p>加载中...</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserProfile',
  
  // 接收父组件传递的数据
  props: ['user', 'isOwner'],
  
  data() {
    return {
      isFollowing: false,
      totalViews: 12580,
      recentActivities: [
        {
          id: 1,
          icon: '📝',
          text: '发布了新文章《Vue Router 进阶用法》',
          time: '2小时前'
        },
        {
          id: 2,
          icon: '👍',
          text: '点赞了文章《JavaScript 异步编程》',
          time: '5小时前'
        },
        {
          id: 3,
          icon: '💬',
          text: '评论了文章《CSS Grid 布局详解》',
          time: '1天前'
        },
        {
          id: 4,
          icon: '👥',
          text: '关注了用户 @李四',
          time: '2天前'
        },
        {
          id: 5,
          icon: '🔄',
          text: '更新了个人资料',
          time: '3天前'
        }
      ]
    }
  },
  
  methods: {
    // 关注/取消关注用户
    followUser() {
      this.isFollowing = !this.isFollowing
      
      if (this.isFollowing) {
        this.$message.success(`已关注 ${this.user.name}`)
      } else {
        this.$message.info(`已取消关注 ${this.user.name}`)
      }
    }
  },
  
  created() {
    console.log('UserProfile 组件创建，用户数据:', this.user)
  }
}
</script>

<style scoped>
.user-profile {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.info-section {
  background-color: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
}

.info-section h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e9ecef;
}

.info-item:last-child {
  border-bottom: none;
}

.info-item label {
  font-weight: bold;
  color: #495057;
}

.info-item span {
  color: #6c757d;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}

.stat-card {
  background-color: white;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  transition: transform 0.2s;
}

.stat-card:hover {
  transform: translateY(-2px);
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: #3498db;
  margin-bottom: 0.5rem;
}

.stat-label {
  color: #6c757d;
  font-size: 0.9rem;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.activity-icon {
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #e8f4f8;
  border-radius: 50%;
}

.activity-content {
  flex: 1;
}

.activity-text {
  color: #2c3e50;
  margin-bottom: 0.25rem;
}

.activity-time {
  color: #6c757d;
  font-size: 0.8rem;
}

.actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 1rem;
}

.action-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  text-decoration: none;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;
  display: inline-block;
  text-align: center;
  min-width: 120px;
}

.follow {
  background-color: #3498db;
  color: white;
}

.follow:hover {
  background-color: #2980b9;
}

.following {
  background-color: #95a5a6;
  color: white;
}

.following:hover {
  background-color: #7f8c8d;
}

.edit-btn {
  background-color: #f39c12;
  color: white;
}

.edit-btn:hover {
  background-color: #e67e22;
}

.posts-btn {
  background-color: #27ae60;
  color: white;
}

.posts-btn:hover {
  background-color: #229954;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #6c757d;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .activity-item {
    padding: 0.75rem;
  }
  
  .actions {
    flex-direction: column;
    align-items: stretch;
  }
  
  .action-btn {
    width: 100%;
  }
}
</style>
