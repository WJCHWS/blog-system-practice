<!-- 管理后台 -->
<template>
    <div class="container">
        <div class="nav">
            <ul>
                <li v-for="(menu,index) in menus" :key="index"
                    @click="toPage(menu)"
                >{{menu.name}}</li>
            </ul>
        </div>
        <div class="main">
            <router-view></router-view>
        </div>
        <div class="logo">
            <h1>后台管理系统</h1>
        </div>
    </div>
</template>

<script setup>
    import {} from 'vue'
    import { useRoute,useRouter } from 'vue-router'; // 引入路由方法
    const router = useRouter() // 实例化路由器方法
    const route = useRoute() // 实例化路由方法

    // 导航栏数据
    let menus = [
        {name:"文章管理",href:'/dashboard/article'},
        {name:'分类管理',href:'/dashboard/category'},
        {name:'退出',href:'logout'}
    ]
    // 退出登录
    const toPage = (menu)=>{
        if(menu.href == 'logout'){
            // element plus 的消息弹出框
            ElMessageBox.confirm(
                '是否要退出登录?',
                '提示',
                {
                confirmButtonText: '确认',
                cancelButtonText: '取消',
                }
            ).then(() => {
                ElMessage({
                    type: 'success',
                    message: '退出登录',
                    })
                    router.push('/login')
                }).catch(() => {
                    ElMessage({
                        type: 'info',
                        message: '取消退出',
                        })
                    })
        }else{
            router.push(menu.href)
        }
    }

</script>

<style lang="scss" scoped>
    .container{
        position: relative;
        display: flex;
        max-width: 1420px;
        height: 678px;
        margin: 0 auto;
        .nav{
            flex: 1;
            border-right: 1px solid #ccc;
            ul{
                width: 100%;
                min-width: 180px;
                height: 100%;
                margin-top: 20px;
                text-align: center;
                user-select: none;
                li{
                    width: 100%;
                    height: 50px;
                    line-height: 50px;
                    cursor: pointer;
                    &:hover{
                        color: #fca78b;
                    }
                }
            }
        }
        .main{
            flex: 7;
            padding-left: 1px;
        }
        .logo{
            position: absolute;
            right: 200px;
            bottom: 25px;
            color: #ccc;
            font-size: 32px;
            user-select: none;
        }
    }
</style>