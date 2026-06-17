import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia';
import axios from 'axios' // 引入axios
import {AdminStore} from './store/AdminStore'
// 进度条
import NProgress from 'nprogress'
import 'nprogress/nprogress.css' // 进度条样式
axios.defaults.baseURL = 'http://localhost:9090/' // axios默认请求地址前缀


const app = createApp(App);
app.provide('axios',axios) // provide组件间通信的方法
app.provide('server_url',axios.defaults.baseURL) // 服务器地址
app.use(router)
app.use(createPinia())

// 添加请求拦截器
const adminStore = AdminStore()
axios.interceptors.request.use(function (config) {
    // 在发送请求之前做些什么
    config.headers.token = adminStore.token; // 每次请求都添加一个token请求头
    NProgress.start();
    return config;
  }, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
  });

// 添加响应拦截器
axios.interceptors.response.use(function (response) {
    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么
    NProgress.done();
    return response;
  }, function (error) {
    // 超出 2xx 范围的状态码都会触发该函数。
    // 对响应错误做点什么
    return Promise.reject(error);
  });

app.mount('#app')
