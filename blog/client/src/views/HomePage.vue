<!--  -->
<template>
    <div class="container">
        <!-- 菜单头 -->
        <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal">
            <el-menu-item index="home" @click="allCategory">首页</el-menu-item>
            <el-sub-menu index="category">
                <template #title>分类</template>
                <el-menu-item :index="category.id.toString()" v-for="category in categoryData" :key="category.id" @click="getCategoryId(category)">{{category.name}}</el-menu-item>
            </el-sub-menu>
            <div class="mt-4">
                <el-input
                    v-model="searchKey"
                    placeholder="搜索一下"
                    class="input-with-select"
                    style="height:40px;margin-top: 9px;"
                    @keydown.enter="loadBlogData"
                >
                    <template #append>
                        <el-button :icon="Search" @click="loadBlogData" />
                    </template>
                </el-input>
            </div>
            <div class="flex-grow" />
            <el-menu-item index="dashboard" @click="toDashboard">后台</el-menu-item>
        </el-menu>
        <!-- 主体部分 -->
        <div class="main">
            <div class="left">
                <div class="blog" v-for="blog in blogData" :key="blog.id">
                    <div class="title" @click="toDetail(blog)">{{blog.title}}</div>
                    <div class="content" @click="toDetail(blog)" v-html="blog.content"></div>
                    <div class="create_time">{{blog.create_time}}</div>
                </div>
                <div class="example-pagination-block">
                    <el-pagination v-model:current-page="pageInfo.page" layout="prev, pager, next" :total="pageInfo.count" :page-size="pageInfo.pageSize" @click="loadBlogData" />
                </div>
            </div>
            <!-- 广告区域 -->
            <div class="right">
                我是广告区域
            </div>
        </div>
        <el-backtop :right="500" :bottom="20" />
    </div>
</template>

<script setup>
    import { Search } from '@element-plus/icons-vue'
    import { ref,inject,onMounted,reactive } from 'vue'
    import { useRouter } from 'vue-router'
    const router = useRouter();
    const axios = inject('axios');

    // 数据
    const activeIndex = ref('home') // 默认激活的菜单
    const categoryData = ref([]) // 分类数据
    const blogData = ref({}) // 博客文章数据
    const searchKey = ref('') // 搜索关键字
    const categoryId = ref('') // 分类id
    const pageInfo = reactive({ // 分页信息
        page:1, // 当前页数
        pageSize:8, // 页码
        count:0, // 总页数
    })

    onMounted(()=>{
        loadCategory();
    })

    // 发送请求获取分类数据
    const loadCategory = async ()=>{
        let res = await axios.get('/category/list')
        categoryData.value = res.data.results;
    }

    // 跳转后台
    const toDashboard = ()=>{
        router.push('/login')
    }

    onMounted(()=>{
        loadBlogData();
    })

    // 获取文章数据
    const loadBlogData = async ()=>{
        let res = await axios.get(`/blog/search?keyword=${searchKey.value}&categoryId=${categoryId.value}&page=${pageInfo.page}&pageSize=${pageInfo.pageSize}`) // 请求头中携带page和pageSize
        // 给内容后面加上...
        let temp_res = res.data.data.results
        for(let f of temp_res ){
            f.content += '...'
            let d = new Date(f.create_time)
            f.create_time = `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日 ${d.getHours()}时${d.getMinutes()}分${d.getSeconds()}秒`
        }
        blogData.value = temp_res;
        // 获取数据总数
        pageInfo.count = res.data.data.count;
    }

    //分类功能
    // 获取当前分类id 
    const getCategoryId = (category)=>{
        categoryId.value = category.id;
        loadBlogData();
    }
    // 点击首页显示全部内容
    const allCategory = ()=>{
        categoryId.value = 0;
        loadBlogData();
    }

    // 点击跳转详情页,跳转时将该条blog的id传过去好响应相应的内容
    const toDetail = (blog)=>{
        router.push({path:'/detail',query:{id:blog.id}})
    }
</script>

<style>
    .content p img{
        display: none;
    }
</style>

<style lang="scss" scoped>
    .container{
        width: 1200px;
        margin: 0 auto;
        user-select: none;
        .main{
            display: flex;
            width: 100%;
            .left{
                flex: 3;
                .blog{
                    display: flex;
                    flex-direction: column;
                    width: 100%;
                    height: 200px;
                    border-bottom: 1px solid #ccc;
                    .title{
                        flex:1;
                        font-size: 24px;
                        text-align: center;
                        margin: 10px 0;
                        cursor: pointer;
                    }
                    .content{
                        flex:4;
                        color: #869ec6;
                        cursor: pointer;
                    }
                    .create_time{
                        flex: 1;
                        color: #ccc;
                        font-size: 12px;
                        text-align: right;
                    }
                }
            }
            .right{
                flex:1;
                margin-left: 10px;
            }
        }
    }
    .flex-grow{
        flex-grow: 1;
    }
    .example-pagination-block{
        margin-left: 50%;
        transform: translateX(-50%);
    }
</style>