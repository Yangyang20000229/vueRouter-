<template>
  <div class="blog">
    <h1>博客文章列表</h1>
    
    <!-- 搜索和筛选 -->
    <div class="filters">
      <input 
        v-model="searchQuery" 
        type="text" 
        placeholder="搜索文章..."
        @input="updateSearch"
        class="search-input"
      />
      
      <select v-model="selectedCategory" @change="updateCategory" class="category-select">
        <option value="">所有分类</option>
        <option value="tech">技术</option>
        <option value="life">生活</option>
        <option value="travel">旅行</option>
      </select>
    </div>
    
    <!-- 文章列表 -->
    <div class="article-list">
      <article 
        v-for="post in filteredPosts" 
        :key="post.id" 
        class="article-card"
      >
        <h2>{{ post.title }}</h2>
        <p class="article-meta">
          <span>作者: {{ post.author }}</span>
          <span>分类: {{ post.category }}</span>
          <span>发布时间: {{ post.date }}</span>
        </p>
        <p class="article-excerpt">{{ post.excerpt }}</p>
        
        <div class="article-actions">
          <!-- 声明式导航 -->
          <router-link 
            :to="{ name: 'BlogPost', params: { id: post.id } }"
            class="read-more-btn"
          >
            阅读全文
          </router-link>
          
          <!-- 编程式导航 -->
          <button 
            @click="openPost(post.id)"
            class="open-btn"
          >
            在新窗口打开
          </button>
        </div>
      </article>
    </div>
    
    <!-- 分页 -->
    <div class="pagination">
      <button 
        @click="prevPage" 
        :disabled="currentPage === 1"
        class="page-btn"
      >
        上一页
      </button>
      
      <span class="page-info">
        第 {{ currentPage }} 页，共 {{ totalPages }} 页
      </span>
      
      <button 
        @click="nextPage" 
        :disabled="currentPage === totalPages"
        class="page-btn"
      >
        下一页
      </button>
    </div>
    
    <!-- 路由查询参数展示 -->
    <div class="query-info">
      <h3>当前查询参数：</h3>
      <pre>{{ $route.query }}</pre>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Blog',
  
  data() {
    return {
      searchQuery: '',
      selectedCategory: '',
      currentPage: 1,
      pageSize: 5,
      
      // 模拟文章数据
      posts: [
        {
          id: 1,
          title: 'Vue Router 使用指南',
          author: '张三',
          category: 'tech',
          date: '2023-01-01',
          excerpt: '详细介绍 Vue Router 的使用方法和最佳实践...'
        },
        {
          id: 2,
          title: '我的日本旅行记录',
          author: '李四',
          category: 'travel',
          date: '2023-01-02',
          excerpt: '分享我在日本旅行的有趣经历和美食发现...'
        },
        {
          id: 3,
          title: 'JavaScript 异步编程',
          author: '王五',
          category: 'tech',
          date: '2023-01-03',
          excerpt: '深入理解 Promise、async/await 和事件循环...'
        },
        {
          id: 4,
          title: '居家办公的生活感悟',
          author: '赵六',
          category: 'life',
          date: '2023-01-04',
          excerpt: '疫情期间居家办公的心得体会和生活调整...'
        },
        {
          id: 5,
          title: 'CSS Grid 布局详解',
          author: '钱七',
          category: 'tech',
          date: '2023-01-05',
          excerpt: 'CSS Grid 是现代网页布局的强大工具...'
        },
        {
          id: 6,
          title: '欧洲背包旅行攻略',
          author: '孙八',
          category: 'travel',
          date: '2023-01-06',
          excerpt: '用有限的预算游遍欧洲的实用攻略...'
        }
      ]
    }
  },
  
  computed: {
    // 过滤后的文章列表
    filteredPosts() {
      let filtered = this.posts
      
      // 按搜索关键词过滤
      if (this.searchQuery) {
        filtered = filtered.filter(post => 
          post.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(this.searchQuery.toLowerCase())
        )
      }
      
      // 按分类过滤
      if (this.selectedCategory) {
        filtered = filtered.filter(post => post.category === this.selectedCategory)
      }
      
      // 分页
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      
      return filtered.slice(start, end)
    },
    
    // 总页数
    totalPages() {
      let filtered = this.posts
      
      if (this.searchQuery) {
        filtered = filtered.filter(post => 
          post.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(this.searchQuery.toLowerCase())
        )
      }
      
      if (this.selectedCategory) {
        filtered = filtered.filter(post => post.category === this.selectedCategory)
      }
      
      return Math.ceil(filtered.length / this.pageSize)
    }
  },
  
  methods: {
    // 更新搜索查询参数
    updateSearch() {
      this.currentPage = 1
      this.updateQuery()
    },
    
    // 更新分类查询参数
    updateCategory() {
      this.currentPage = 1
      this.updateQuery()
    },
    
    // 更新URL查询参数
    updateQuery() {
      const query = {}
      
      if (this.searchQuery) {
        query.search = this.searchQuery
      }
      
      if (this.selectedCategory) {
        query.category = this.selectedCategory
      }
      
      if (this.currentPage > 1) {
        query.page = this.currentPage
      }
      
      // 更新路由查询参数，但不刷新页面
      this.$router.push({ 
        name: 'Blog', 
        query 
      })
    },
    
    // 上一页
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--
        this.updateQuery()
      }
    },
    
    // 下一页
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
        this.updateQuery()
      }
    },
    
    // 编程式导航打开文章
    openPost(postId) {
      // 在新窗口中打开文章
      const routeData = this.$router.resolve({
        name: 'BlogPost',
        params: { id: postId }
      })
      window.open(routeData.href, '_blank')
    },
    
    // 从查询参数初始化状态
    initFromQuery() {
      const query = this.$route.query
      
      this.searchQuery = query.search || ''
      this.selectedCategory = query.category || ''
      this.currentPage = parseInt(query.page) || 1
    }
  },
  
  // 组件创建时从查询参数初始化
  created() {
    this.initFromQuery()
  },
  
  // 监听路由变化
  watch: {
    '$route'(to, from) {
      // 当查询参数变化时更新组件状态
      if (to.name === 'Blog') {
        this.initFromQuery()
      }
    }
  }
}
</script>

<style scoped>
.blog {
  max-width: 800px;
  margin: 0 auto;
}

.filters {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.search-input,
.category-select {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.search-input {
  flex: 1;
  min-width: 200px;
}

.article-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.article-card {
  padding: 1.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background-color: #fff;
}

.article-card h2 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.article-meta {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.article-meta span {
  margin-right: 1rem;
}

.article-excerpt {
  color: #555;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.article-actions {
  display: flex;
  gap: 1rem;
}

.read-more-btn,
.open-btn {
  padding: 0.5rem 1rem;
  border-radius: 4px;
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
}

.read-more-btn {
  background-color: #3498db;
  color: white;
}

.read-more-btn:hover {
  background-color: #2980b9;
}

.open-btn {
  background-color: #95a5a6;
  color: white;
}

.open-btn:hover {
  background-color: #7f8c8d;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin: 2rem 0;
}

.page-btn {
  padding: 0.5rem 1rem;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.page-btn:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
}

.page-btn:not(:disabled):hover {
  background-color: #2980b9;
}

.page-info {
  font-weight: bold;
}

.query-info {
  margin-top: 2rem;
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 4px;
}

.query-info pre {
  background-color: #e9ecef;
  padding: 0.5rem;
  border-radius: 4px;
  font-size: 0.9rem;
}
</style>
