<template>
  <div class="blog-post">
    <!-- 加载状态 -->
    <div v-if="loading" class="loading">
      <p>正在加载文章...</p>
    </div>
    
    <!-- 文章未找到 -->
    <div v-else-if="!post" class="not-found">
      <h1>文章未找到</h1>
      <p>抱歉，您要查看的文章不存在。</p>
      <router-link to="/blog" class="back-link">返回博客列表</router-link>
    </div>
    
    <!-- 文章内容 -->
    <article v-else class="article">
      <!-- 文章头部 -->
      <header class="article-header">
        <h1>{{ post.title }}</h1>
        <div class="article-meta">
          <span>作者: {{ post.author }}</span>
          <span>分类: {{ post.category }}</span>
          <span>发布时间: {{ post.date }}</span>
          <span>阅读量: {{ post.views }}</span>
        </div>
        
        <!-- 来源信息 -->
        <div v-if="$route.query.from" class="source-info">
          <p>您从 <strong>{{ getSourceName($route.query.from) }}</strong> 访问此文章</p>
        </div>
      </header>
      
      <!-- 文章内容 -->
      <div class="article-content">
        <p v-for="paragraph in post.content" :key="paragraph" class="paragraph">
          {{ paragraph }}
        </p>
      </div>
      
      <!-- 文章标签 -->
      <div class="article-tags">
        <span class="tag" v-for="tag in post.tags" :key="tag">
          {{ tag }}
        </span>
      </div>
      
      <!-- 导航按钮 -->
      <div class="article-navigation">
        <router-link 
          v-if="prevPost" 
          :to="{ name: 'BlogPost', params: { id: prevPost.id } }"
          class="nav-btn prev-btn"
        >
          ← {{ prevPost.title }}
        </router-link>
        
        <router-link to="/blog" class="nav-btn back-btn">
          返回列表
        </router-link>
        
        <router-link 
          v-if="nextPost" 
          :to="{ name: 'BlogPost', params: { id: nextPost.id } }"
          class="nav-btn next-btn"
        >
          {{ nextPost.title }} →
        </router-link>
      </div>
      
      <!-- 相关文章 -->
      <div class="related-posts">
        <h3>相关文章</h3>
        <div class="related-list">
          <router-link 
            v-for="relatedPost in relatedPosts" 
            :key="relatedPost.id"
            :to="{ name: 'BlogPost', params: { id: relatedPost.id } }"
            class="related-item"
          >
            <h4>{{ relatedPost.title }}</h4>
            <p>{{ relatedPost.excerpt }}</p>
          </router-link>
        </div>
      </div>
    </article>
    
    <!-- 路由参数信息（开发调试用） -->
    <div class="route-debug">
      <h3>路由参数信息：</h3>
      <pre>{{ routeInfo }}</pre>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BlogPost',
  
  // 接收路由参数作为 props
  props: ['id'],
  
  data() {
    return {
      loading: true,
      post: null,
      
      // 模拟所有文章数据
      allPosts: [
        {
          id: '1',
          title: 'Vue Router 使用指南',
          author: '张三',
          category: 'tech',
          date: '2023-01-01',
          views: 1250,
          tags: ['Vue', 'Router', '前端'],
          content: [
            'Vue Router 是 Vue.js 的官方路由管理器。它和 Vue.js 的核心深度集成，让构建单页面应用变得易如反掌。',
            '本文将详细介绍 Vue Router 的各种特性，包括动态路由匹配、嵌套路由、编程式导航等。',
            '通过学习这些内容，你将能够构建复杂的单页面应用程序。'
          ]
        },
        {
          id: '2',
          title: '我的日本旅行记录',
          author: '李四',
          category: 'travel',
          date: '2023-01-02',
          views: 890,
          tags: ['旅行', '日本', '文化'],
          content: [
            '这次日本之行给我留下了深刻的印象。从东京的繁华到京都的古朴，每一个地方都有其独特的魅力。',
            '在东京，我体验了现代都市的快节奏生活，品尝了地道的拉面和寿司。',
            '而在京都，古老的寺庙和传统的建筑让我感受到了日本深厚的文化底蕴。'
          ]
        },
        {
          id: '3',
          title: 'JavaScript 异步编程',
          author: '王五',
          category: 'tech',
          date: '2023-01-03',
          views: 2100,
          tags: ['JavaScript', '异步', 'Promise'],
          content: [
            'JavaScript 的异步编程是前端开发中的重要概念。理解异步编程对于构建高性能的 Web 应用至关重要。',
            '本文将从回调函数开始，逐步介绍 Promise、async/await 等现代异步编程技术。',
            '通过实例代码，你将学会如何优雅地处理异步操作。'
          ]
        }
      ]
    }
  },
  
  computed: {
    // 上一篇文章
    prevPost() {
      const currentIndex = this.allPosts.findIndex(p => p.id === this.id)
      return currentIndex > 0 ? this.allPosts[currentIndex - 1] : null
    },
    
    // 下一篇文章
    nextPost() {
      const currentIndex = this.allPosts.findIndex(p => p.id === this.id)
      return currentIndex < this.allPosts.length - 1 ? this.allPosts[currentIndex + 1] : null
    },
    
    // 相关文章
    relatedPosts() {
      if (!this.post) return []
      
      return this.allPosts
        .filter(p => p.id !== this.id && p.category === this.post.category)
        .slice(0, 3)
        .map(p => ({
          id: p.id,
          title: p.title,
          excerpt: p.content[0].substring(0, 100) + '...'
        }))
    },
    
    // 路由信息（调试用）
    routeInfo() {
      return {
        params: this.$route.params,
        query: this.$route.query,
        path: this.$route.path,
        fullPath: this.$route.fullPath
      }
    }
  },
  
  methods: {
    // 获取来源名称
    getSourceName(source) {
      const sourceMap = {
        'home': '首页',
        'blog': '博客列表',
        'search': '搜索结果'
      }
      return sourceMap[source] || source
    },
    
    // 加载文章数据
    async loadPost() {
      this.loading = true
      
      try {
        // 模拟 API 调用延迟
        await new Promise(resolve => setTimeout(resolve, 500))
        
        // 查找文章
        this.post = this.allPosts.find(p => p.id === this.id)
        
        if (this.post) {
          // 增加阅读量
          this.post.views++
          
          // 更新页面标题
          document.title = `${this.post.title} - 我的博客`
        }
      } catch (error) {
        console.error('加载文章失败:', error)
      } finally {
        this.loading = false
      }
    }
  },
  
  // 组件创建时加载文章
  async created() {
    await this.loadPost()
  },
  
  // 监听路由参数变化
  watch: {
    // 当路由参数变化时重新加载文章
    async id(newId, oldId) {
      if (newId !== oldId) {
        await this.loadPost()
      }
    },
    
    // 监听整个路由对象的变化
    '$route'(to, from) {
      console.log(`文章路由变化: ${from.params.id} -> ${to.params.id}`)
    }
  }
}
</script>

<style scoped>
.blog-post {
  max-width: 800px;
  margin: 0 auto;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.not-found {
  text-align: center;
  padding: 2rem;
}

.back-link {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 4px;
}

.article {
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.article-header {
  padding: 2rem 2rem 1rem 2rem;
  border-bottom: 1px solid #e0e0e0;
}

.article-header h1 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
  font-size: 2rem;
}

.article-meta {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.article-meta span {
  margin-right: 1rem;
}

.source-info {
  background-color: #e8f4f8;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  color: #2c3e50;
  font-size: 0.9rem;
}

.article-content {
  padding: 2rem;
}

.paragraph {
  line-height: 1.8;
  margin-bottom: 1.5rem;
  color: #333;
  font-size: 1.1rem;
}

.article-tags {
  padding: 0 2rem 1rem 2rem;
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  background-color: #ecf0f1;
  color: #2c3e50;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.8rem;
}

.article-navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  border-top: 1px solid #e0e0e0;
  background-color: #f8f9fa;
  flex-wrap: wrap;
  gap: 1rem;
}

.nav-btn {
  padding: 0.5rem 1rem;
  text-decoration: none;
  border-radius: 4px;
  transition: background-color 0.2s;
  font-size: 0.9rem;
}

.prev-btn,
.next-btn {
  background-color: #3498db;
  color: white;
  flex: 1;
  text-align: center;
  max-width: 200px;
}

.prev-btn:hover,
.next-btn:hover {
  background-color: #2980b9;
}

.back-btn {
  background-color: #95a5a6;
  color: white;
}

.back-btn:hover {
  background-color: #7f8c8d;
}

.related-posts {
  padding: 2rem;
  border-top: 1px solid #e0e0e0;
  background-color: #f8f9fa;
}

.related-posts h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.related-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.related-item {
  display: block;
  padding: 1rem;
  background-color: white;
  text-decoration: none;
  color: inherit;
  border-radius: 4px;
  transition: box-shadow 0.2s;
}

.related-item:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.related-item h4 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.related-item p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.route-debug {
  margin-top: 2rem;
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 4px;
}

.route-debug pre {
  background-color: #e9ecef;
  padding: 1rem;
  border-radius: 4px;
  font-size: 0.8rem;
  overflow-x: auto;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .article-header {
    padding: 1rem;
  }
  
  .article-header h1 {
    font-size: 1.5rem;
  }
  
  .article-content {
    padding: 1rem;
  }
  
  .article-navigation {
    flex-direction: column;
    padding: 1rem;
  }
  
  .nav-btn {
    width: 100%;
    text-align: center;
    max-width: none;
  }
  
  .related-posts {
    padding: 1rem;
  }
}
</style>
