# 🚀 Vue Router 完整使用教程

这是一个完整的 Vue Router 使用案例，涵盖了从基础到高级的所有功能。通过这个博客系统案例，你将学会 Vue Router 的各种用法。

## 📋 项目结构

```
vue-router-example/
├── src/
│   ├── router/
│   │   └── index.js          # 路由配置
│   ├── views/                # 页面组件
│   │   ├── Home.vue          # 首页
│   │   ├── Blog.vue          # 博客列表
│   │   ├── BlogPost.vue      # 博客详情
│   │   ├── User.vue          # 用户中心（嵌套路由父组件）
│   │   ├── Login.vue         # 登录页
│   │   └── user/             # 用户子页面
│   │       ├── UserProfile.vue    # 用户资料
│   │       ├── UserPosts.vue      # 用户文章
│   │       └── UserSettings.vue   # 用户设置
│   ├── App.vue               # 主应用组件
│   └── main.js               # 入口文件
└── README.md                 # 使用说明
```

## 🎯 功能特性

### 1. 基础路由
- ✅ 静态路由配置
- ✅ 动态路由参数
- ✅ 路由参数传递给组件 (props)
- ✅ 查询参数处理

### 2. 高级路由
- ✅ 嵌套路由
- ✅ 命名路由
- ✅ 命名视图
- ✅ 重定向和别名
- ✅ 通配符路由 (404 页面)

### 3. 导航方式
- ✅ 声明式导航 (`<router-link>`)
- ✅ 编程式导航 (`$router.push/replace/go`)
- ✅ 路由懒加载

### 4. 路由守卫
- ✅ 全局前置守卫 (权限验证)
- ✅ 全局后置钩子 (统计埋点)
- ✅ 路由元信息 (meta)

### 5. 用户体验
- ✅ 滚动行为控制
- ✅ 动态面包屑导航
- ✅ 路由过渡动画
- ✅ 响应式设计

## 🛠️ Vue Router 核心概念详解

### 1. 路由配置 (Routes)

```javascript
const routes = [
  // 基础路由
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  
  // 动态路由参数
  {
    path: '/blog/:id',
    name: 'BlogPost',
    component: BlogPost,
    props: true  // 将路由参数作为 props 传递给组件
  },
  
  // 嵌套路由
  {
    path: '/user/:userId',
    component: User,
    children: [
      {
        path: '',           // 空路径表示默认子路由
        component: UserProfile
      },
      {
        path: 'posts',
        component: UserPosts
      }
    ]
  }
]
```

### 2. 路由导航

#### 声明式导航
```vue
<template>
  <!-- 基础导航 -->
  <router-link to="/">首页</router-link>
  
  <!-- 命名路由导航 -->
  <router-link :to="{ name: 'BlogPost', params: { id: 1 } }">
    文章详情
  </router-link>
  
  <!-- 带查询参数的导航 -->
  <router-link :to="{ path: '/blog', query: { category: 'tech' } }">
    技术博客
  </router-link>
</template>
```

#### 编程式导航
```javascript
// 字符串路径
this.$router.push('/blog')

// 对象形式
this.$router.push({ path: '/blog' })

// 命名路由
this.$router.push({ name: 'BlogPost', params: { id: 1 } })

// 带查询参数
this.$router.push({ path: '/blog', query: { search: 'vue' } })

// 替换当前路由 (不会在历史记录中留下记录)
this.$router.replace('/login')

// 历史记录前进/后退
this.$router.go(-1)  // 后退一页
this.$router.go(1)   // 前进一页
```

### 3. 路由参数获取

```javascript
export default {
  created() {
    // 路由参数
    console.log(this.$route.params.id)
    
    // 查询参数
    console.log(this.$route.query.search)
    
    // 完整路径
    console.log(this.$route.fullPath)
    
    // 路由名称
    console.log(this.$route.name)
  },
  
  watch: {
    // 监听路由变化
    '$route'(to, from) {
      console.log('路由变化:', from.path, '->', to.path)
    }
  }
}
```

### 4. 路由守卫

#### 全局守卫
```javascript
// 全局前置守卫
router.beforeEach((to, from, next) => {
  // 检查是否需要登录
  if (to.meta.requiresAuth && !isLoggedIn()) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

// 全局后置钩子
router.afterEach((to, from) => {
  // 页面访问统计
  trackPageView(to.path)
})
```

#### 组件内守卫
```javascript
export default {
  // 进入路由前
  beforeRouteEnter(to, from, next) {
    // 不能访问 this，因为组件还没创建
    next(vm => {
      // 可以通过 vm 访问组件实例
    })
  },
  
  // 路由更新时
  beforeRouteUpdate(to, from, next) {
    // 当前路由改变，但组件被复用时调用
    this.loadData(to.params.id)
    next()
  },
  
  // 离开路由前
  beforeRouteLeave(to, from, next) {
    // 可以用来提醒用户保存数据
    if (this.hasUnsavedChanges) {
      if (confirm('有未保存的更改，确定要离开吗？')) {
        next()
      } else {
        next(false)
      }
    } else {
      next()
    }
  }
}
```

### 5. 嵌套路由

```javascript
// 路由配置
{
  path: '/user/:userId',
  component: User,
  children: [
    { path: '', component: UserProfile },      // /user/123
    { path: 'posts', component: UserPosts },   // /user/123/posts
    { path: 'settings', component: UserSettings } // /user/123/settings
  ]
}
```

```vue
<!-- 父组件 User.vue -->
<template>
  <div class="user">
    <h1>用户中心</h1>
    
    <!-- 子路由导航 -->
    <nav>
      <router-link :to="`/user/${userId}`">资料</router-link>
      <router-link :to="`/user/${userId}/posts`">文章</router-link>
      <router-link :to="`/user/${userId}/settings`">设置</router-link>
    </nav>
    
    <!-- 子路由视图 -->
    <router-view />
  </div>
</template>
```

## 🎮 如何运行项目

### 1. 安装依赖
```bash
npm install vue vue-router
```

### 2. 启动开发服务器
```bash
npm run serve
```

### 3. 访问应用
打开浏览器访问 `http://localhost:8080`

## 🔍 功能演示

### 1. 基础导航
- 访问首页：`/`
- 浏览博客：`/blog`
- 查看文章：`/blog/1`

### 2. 用户系统
- 登录页面：`/login`
- 用户中心：`/user/123`
- 用户文章：`/user/123/posts`
- 用户设置：`/user/123/settings` (需要登录且是本人)

### 3. 管理功能
- 管理后台：`/admin` (需要管理员权限)

### 4. 演示账号
- 普通用户：`user` / `user123`
- 管理员：`admin` / `admin123`

## 📚 学习要点

### 1. 路由模式
- **Hash 模式**: `/#/blog/1` (默认，兼容性好)
- **History 模式**: `/blog/1` (需要服务器支持)

### 2. 代码分割
```javascript
// 路由级代码分割
component: () => import('@/views/Admin.vue')
```

### 3. 滚动行为
```javascript
scrollBehavior(to, from, savedPosition) {
  if (savedPosition) {
    return savedPosition
  } else {
    return { x: 0, y: 0 }
  }
}
```

### 4. 路由元信息
```javascript
{
  path: '/admin',
  meta: {
    requiresAuth: true,
    requiresAdmin: true,
    title: '管理后台'
  }
}
```

## 🚨 常见问题和解决方案

### 1. 路由参数变化时组件不更新
```javascript
// 问题：从 /user/1 到 /user/2 组件不重新创建
// 解决：监听路由变化
watch: {
  '$route'(to, from) {
    if (to.params.id !== from.params.id) {
      this.loadUserData(to.params.id)
    }
  }
}
```

### 2. 导航守卫死循环
```javascript
// 错误写法
router.beforeEach((to, from, next) => {
  if (!isLoggedIn()) {
    next('/login')  // 可能造成死循环
  }
})

// 正确写法
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isLoggedIn()) {
    next('/login')
  } else {
    next()  // 一定要调用 next()
  }
})
```

### 3. History 模式 404 问题
```nginx
# Nginx 配置
location / {
  try_files $uri $uri/ /index.html;
}
```

## 🎯 最佳实践

### 1. 路由设计
- 使用语义化的路径
- 保持路径结构清晰
- 合理使用嵌套路由

### 2. 性能优化
- 使用路由懒加载
- 合理拆分代码块
- 避免在路由守卫中执行耗时操作

### 3. 用户体验
- 提供面包屑导航
- 处理加载状态
- 实现路由过渡动画

### 4. 错误处理
- 设置 404 页面
- 处理权限不足的情况
- 提供友好的错误信息

这个案例涵盖了 Vue Router 的所有重要功能，是学习和实践 Vue Router 的完整参考！
