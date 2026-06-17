// 路由配置
import { createRouter, createWebHashHistory } from 'vue-router'
// 进度条
import NProgress from 'nprogress'
import 'nprogress/nprogress.css' // 进度条样式

const routes = [
  {
    path:'/',
    component:()=>import('../views/HomePage.vue')
  },
  {
    path:'/login',
    component:()=>import('../views/Login.vue')
  },
  {
    path:'/dashboard',
    component:()=>import('../views/dashboard/Dashboard.vue'),
    children:[
      {
        path:'/dashboard/article',
        component:()=>import('../views/dashboard/Article.vue')
      },
      {
        path:'/dashboard/category',
        component:()=>import('../views/dashboard/Category.vue')
      }
    ]
  },
  {
    path:'/detail',
    component:()=>import('../views/Detail.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})
// 全局前置路由守卫
router.beforeEach((to, from) => {
  NProgress.start();
})
// 全局后置路由守卫
router.afterEach((to, from) => {
  NProgress.done();
})

export default router
