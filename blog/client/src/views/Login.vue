<!-- 登录界面 -->
<template>
    <div class="container">
        <div class="login">
            <div class="item">
                <h1>管理后台登录</h1>
            </div>
            <div class="item">
                <el-input v-model="account" class="input" :plain="true" placeholder="username" clearable />
                <el-input
                    v-model="password"
                    type="password"
                    class="input"
                    placeholder="password"
                    show-password
                />
            </div>
            <div class="item_remember">
                <el-checkbox v-model="remember" label="记住我" size="large" />
            </div>
            <div class="item">
                <el-button color="#f5c2ec" class="btn" @click="login" >Login</el-button>
            </div>
            <p @click="toHome">点我返回<a href="javascript:;">首页</a></p>
        </div>
    </div>
</template>

<script setup>
    import { reactive,toRefs,inject } from 'vue'
    import { useRoute,useRouter } from 'vue-router'; // 引入路由方法，登陆成功后跳转路由
    import { AdminStore } from '../store/AdminStore' // 引入管理员数据管理
    const adminStore = AdminStore(); // 实例化管理员数据
    const axios = inject('axios') // 引入axios
    const router = useRouter() // 实例化路由器方法
    const route = useRoute() // 实例化路由方法

    // 管理员信息
    const admin = reactive({
        account:localStorage.getItem('account') || '',
        password:localStorage.getItem('password') || '',
        remember:JSON.parse(localStorage.getItem('remember')) ||false
    })
    let {account,password,remember} = toRefs(admin);
    
    // 发送post请求
    const login = async () =>{
        let res = await axios.post('/admin/login',{
            account:account.value,
            password:password.value
        })
        // 如果返回的code是200说明登录成功
        if(res.data.code == 200) {
            // 将登录成功的数据存到用户数据管理(AdminStore.js)中
            adminStore.token = res.data.data.token,
            adminStore.account = res.data.data.account,
            adminStore.id = res.data.data.id
            // 登录成功后的消息提醒
            ElMessage({
                message: '登录成功',
                type: 'success',
            })
            // 记住我功能：如果勾选记住我,登录成功后将数据存入本地存储，下次登录不需要再输入账号密码
            if(remember.value){
                localStorage.setItem('account',account.value)
                localStorage.setItem('password',password.value)
                localStorage.setItem('remember',remember.value)
            }else{ // 如果取消勾选登陆成功后清除本地存储，不再记住
                localStorage.removeItem('account')
                localStorage.removeItem('password')
                localStorage.removeItem('remember')
            }
            // 跳转页面
            router.push('/dashboard')
        } else{
            // 登录失败后的消息提醒
            ElMessage.error('用户名或密码错误')
        }
    }
    // 跳转到首页
    const toHome = ()=>{
        router.push('/')
    }

</script>

<style lang="scss" scoped>
    .container{
        width: 100vw;
        height: 100vh;
        background-color: #FBDA61;
        background-image: -webkit-linear-gradient(45deg, #FBDA61 0%, #FF5ACD 100%);
        background-image: -moz-linear-gradient(45deg, #FBDA61 0%, #FF5ACD 100%);
        background-image: -o-linear-gradient(45deg, #FBDA61 0%, #FF5ACD 100%);
        background-image: linear-gradient(45deg, #FBDA61 0%, #FF5ACD 100%);
        display: flex;
        justify-content: center;
        align-items: center;
        .login{
            width: 380px;
            height: 400px;
            border-radius: 25px;
            background-color: #fff;
            user-select: none;
            text-align: center;
            .item{
                text-align: center;
                h1{
                    margin-top: 60px;
                    margin-bottom: 40px;
                }
                .input{
                    width: 300px;
                    margin-top: 20px;
                    border: 0px solid;
                }
                .btn{
                    width: 300px;
                    height: 40px;
                    border-radius: 10px;
                    color: #fff;
                    font-size: 18px;
                }
            }
            .item_remember{
                text-align: right;
                margin: 5px 50px;
            }
            p{
                margin-top: 15px;
                cursor: pointer;
                a{
                    text-decoration: none;
                    font-size: 20px;
                    color: #fe84aa;
                }
                &:hover{
                    color: #fe84aa;
                }
            }
        }
    }
</style>