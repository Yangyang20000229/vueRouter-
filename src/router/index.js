import Vue from 'vue'
import VueRouter from 'vue-router'

// 导入组件
import Home from '@/views/Home.vue'
import About from '@/views/About.vue'
import Blog from '@/views/Blog.vue'
import BlogPost from '@/views/BlogPost.vue'
import User from '@/views/User.vue'
import UserProfile from '@/views/user/UserProfile.vue'
import UserPosts from '@/views/user/UserPosts.vue'
import UserSettings from '@/views/user/UserSettings.vue'
import Login from '@/views/Login.vue'
import NotFound from '@/views/NotFound.vue'
import Admin from '@/views/Admin.vue'

Vue.use(VueRouter)

const routes = [
  // 1. 基础路由
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { 
      title: '首页',
      requiresAuth: false 
    }
  },
  
  // 2. 静态路由
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: { 
      title: '关于我们' 
    }
  },
  
  // 3. 动态路由参数
  {
    path: '/blog',
    name: 'Blog',
    component: Blog,
    meta: { 
      title: '博客列表' 
    }
  },
  {
    path: '/blog/:id',
    name: 'BlogPost',
    component: BlogPost,
    meta: { 
      title: '博客详情' 
    },
    // 路由参数传递给组件
    props: true
  },
  
  // 4. 嵌套路由
  {
    path: '/user/:userId',
    name: 'User',
    component: User,
    props: true,
    meta: { 
      requiresAuth: true 
    },
    children: [
      // 空路径代表默认子路由
      {
        path: '',
        name: 'UserProfile',
        component: UserProfile
      },
      {
        path: 'posts',
        name: 'UserPosts', 
        component: UserPosts
      },
      {
        path: 'settings',
        name: 'UserSettings',
        component: UserSettings,
        meta: { 
          requiresOwner: true // 只有用户本人可以访问
        }
      }
    ]
  },
  
  // 5. 懒加载路由
  {
    path: '/admin',
    name: 'Admin',
    // 路由级代码分割，生成单独的chunk
    component: () => import(/* webpackChunkName: "admin" */ '@/views/Admin.vue'),
    meta: { 
      requiresAuth: true,
      requiresAdmin: true,
      title: '管理后台'
    }
  },
  
  // 6. 命名视图路由
  {
    path: '/dashboard',
    name: 'Dashboard',
    components: {
      default: () => import('@/views/Dashboard.vue'),
      sidebar: () => import('@/components/DashboardSidebar.vue'),
      header: () => import('@/components/DashboardHeader.vue')
    },
    meta: { 
      requiresAuth: true 
    }
  },
  
  // 7. 重定向
  {
    path: '/home',
    redirect: '/'
  },
  {
    path: '/user',
    redirect: to => {
      // 动态重定向，可以根据条件返回不同路径
      return '/user/guest'
    }
  },
  
  // 8. 别名
  {
    path: '/login',
    name: 'Login',
    component: Login,
    alias: ['/signin', '/auth']
  },
  
  // 9. 通配符路由 - 404页面（必须放在最后）
  {
    path: '*',
    name: 'NotFound',
    component: NotFound,
    meta: { 
      title: '页面未找到' 
    }
  }
]

const router = new VueRouter({
  // 使用 HTML5 history 模式
  mode: 'history',
  base: process.env.BASE_URL,
  routes,
  
  // 滚动行为
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      // 浏览器前进/后退时恢复滚动位置
      return savedPosition
    } else if (to.hash) {
      // 如果有锚点，滚动到锚点
      return {
        selector: to.hash,
        behavior: 'smooth'
      }
    } else {
      // 否则滚动到顶部
      return { x: 0, y: 0 }
    }
  }
})

// 全局前置守卫
router.beforeEach((to, from, next) => {
  console.log(`导航到: ${to.path}`)
  
  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - 我的博客`
  }
  
  // 检查是否需要登录
  if (to.meta.requiresAuth) {
    const isLoggedIn = checkUserLogin() // 检查用户登录状态
    if (!isLoggedIn) {
      next({
        name: 'Login',
        query: { redirect: to.fullPath } // 保存原始路径用于登录后跳转
      })
      return
    }
  }
  
  // 检查管理员权限
  if (to.meta.requiresAdmin) {
    const isAdmin = checkAdminPermission()
    if (!isAdmin) {
      next({ name: 'Home' })
      return
    }
  }
  
  // 检查是否只有用户本人可以访问
  if (to.meta.requiresOwner && to.params.userId) {
    const currentUserId = getCurrentUserId()
    if (currentUserId !== to.params.userId) {
      next({ name: 'Home' })
      return
    }
  }
  
  next()
})

// 全局后置钩子
router.afterEach((to, from) => {
  console.log(`导航完成: ${from.path} -> ${to.path}`)
  
  // 可以在这里做一些清理工作或统计
  trackPageView(to.path)
})

// 辅助函数
function checkUserLogin() {
  // 实际项目中可能从 localStorage、Vuex 或 API 检查
  return localStorage.getItem('userToken') !== null
}

function checkAdminPermission() {
  // 检查用户是否有管理员权限
  const userRole = localStorage.getItem('userRole')
  return userRole === 'admin'
}

function getCurrentUserId() {
  // 获取当前用户ID
  return localStorage.getItem('userId')
}

function trackPageView(path) {
  // 页面访问统计
  console.log(`页面访问统计: ${path}`)
}

export default router
