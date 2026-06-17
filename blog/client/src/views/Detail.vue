<!--  -->
<template>
    <div class="container">
        <div class="left">
            我是广告区域
        </div>
        <div class="main">
            <div class="title">
                <span>{{blogData.title}}</span>
                <el-button type="primary" plain style="float:right;margin-top: 9px;" @click="backHome">返回</el-button>
            </div>
            <div class="content" v-html="blogData.content"></div>
        </div>
        <div class="right">
            我是广告区域
        </div>
    </div>
    <el-backtop :right="350" :bottom="50" />
</template>

<script setup>
    import axios from 'axios';
    import { reactive,ref,onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router';
    const route = useRoute(); // route用于接收参数
    const router = useRouter();

    // 定义数据
    const id = ref('');
    const blogData = reactive({
        title:'',
        content:''
    })

    // 接收路由传过来的参数id
    id.value = route.query.id;

    onMounted(()=>{
        loadBlogData();
    })

    // 获取详细文章数据
    const loadBlogData = async() =>{
        let res = await axios.get(`/blog/detail?id=${id.value}`)
        blogData.title = res.data.results[0].title
        blogData.content = res.data.results[0].content
    }

    // 点击返回首页
    const backHome = ()=>{
        router.push('/')
    }
</script>

<style>
    .content img {
        max-width: 100%;
    }
</style>

<style lang="scss" scoped>
    .container{
        display: flex;
        width: 1200px;
        margin: 0 auto;
        .main{
            max-width: 900px;
            flex: 4;
            border-left: 1px solid #ccc;
            border-right: 1px solid #ccc;
            .title{
                text-align: center;
                span{
                    font-size: 34px;
                }
                margin: 30px 0;
            }
            .content{
                margin: 0 20px;
            }
        }
        .left{
            flex: 1;
        }
        .right{
            flex: 1;
        }
    }
</style>