<!-- 分类管理 -->
<template>
    <div class="container">
        <el-table :data="categoryLists" border style="width: 100%" max-height="678">
            <el-table-column prop="id" label="编号" width="515" />
            <el-table-column prop="name" label="名称" width="515" />
            <el-table-column label="操作">
                <!-- 使用插槽的方式获取被点击行的数据 -->
                <template v-slot="scope">
                    <el-button type="primary" :icon="Edit" @click="update(scope.row)" />
                    <el-button type="primary" :icon="Delete" @click="delCategory(scope.row)" />
                </template>
            </el-table-column>
        </el-table>
        <el-button type="primary" plain class="addBtn" @click="add">添加</el-button>
    </div>
</template>

<script setup>
    import { inject,onMounted,ref,reactive } from 'vue'
    import { Delete, Edit } from '@element-plus/icons-vue' // 引入按钮样式图标
    const axios = inject('axios'); // 引入axios
    
    // 定义数据
    const categoryLists = ref([]); // 分类数据
    let addCategory = reactive({ // 添加的分类
        name:''
    })
    let delCategoryId = reactive({ // 要删除类型的id
        id:0
    })
    let updateCategory = reactive({ // 修改的数据
        id:0, // 要修改的id
        updatedName:'' // 修改后的名字
    })

    // 组件挂载之后就向服务端请求分类数据
    onMounted(()=>{
        loadData(); // 挂载后调用读取数据方法
    })
    const loadData = async ()=>{
        let res = await axios.get('/category/list')
        categoryLists.value = res.data.results // 将请求来的数据赋值给分类数据
    }

    // 添加功能
    const add = () =>{
        ElMessageBox.prompt('请输入要添加的类名', '添加分类', {
            confirmButtonText: '添加',
            cancelButtonText: '取消',
            inputPattern:/^[^\s]+[\s]*.*$/, // 正则表达式验证不能为空
            inputErrorMessage: '类名不能为空',
        })
        .then (({ value }) =>  {
            addCategory.name = value // 将添加的分类名修改为输入的值
            sendAdd(); // 调用添加发送请求方法
        })
        .catch(() => {
            ElMessage({
                type: 'info',
                message: '取消添加',
            })
        })
    }
     // 发送post请求添加数据
    const sendAdd = async ()=>{
        let res = await axios.post('/category/_token/add',{name:addCategory.name})
        if(res.data.code == 200) {
            ElMessage({
                message: '添加成功',
                type: 'success',
            })
        }else{
            ElMessage.error('请先登录')
        }
        loadData(); // 发送请求后重新读取数据渲染页面
    }

    // 删除功能
    const delCategory = (scoped)=>{
        ElMessageBox.confirm(
            '确定要删除?',
            '提示',
            {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
            }
        )
        .then(() => {
            delCategoryId = scoped.id
            sendDel();
        })
        .catch(() => {
            ElMessage({
                type: 'info',
                message: '取消删除',
            })
        })
    }
    // 发送删除请求
    const sendDel = async ()=>{
        let res = await axios.delete(`category/_token/delete?id=${delCategoryId}`)
        if(res.data.code == 200) {
            ElMessage({
                type: 'success',
                message: '删除成功',
            })
        }else{
            ElMessage.error('请先登录')
        }
        loadData();
    }

    // 更新功能
    const update = (scoped)=>{
         ElMessageBox.prompt('请输入修改后的类名', '修改类名', {
            confirmButtonText: '修改',
            cancelButtonText: '取消',
            inputPattern:/^[^\s]+[\s]*.*$/, // 正则表达式验证不能为空
            inputErrorMessage: '类名不能为空',
        })
        .then (({ value }) =>  {
            updateCategory.id = scoped.id // 要修改的id
            updateCategory.updatedName = value // 修改后的名字
            sendUpdate();
        })
        .catch(() => {
            ElMessage({
                type: 'info',
                message: '取消修改',
            })
        })
    }
    const sendUpdate = async ()=>{
        let res = await axios.put(`category/_token/update`,{
            id:updateCategory.id,
            name:updateCategory.updatedName
        })
        if(res.data.code == 200) {
            ElMessage({
                type: 'success',
                message: '修改成功',
            })
        }else{
            ElMessage.error('请先登录')
        }
        loadData();
    }
</script>

<style lang="scss" scoped>
    .addBtn{
        margin-top: 5px;
    }
</style>