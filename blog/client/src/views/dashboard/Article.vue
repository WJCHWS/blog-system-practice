<!-- 文章管理 -->
<template>
    <div class="container">
        <el-tabs v-model="activeName" class="demo-tabs" style="width:100%">
            <el-tab-pane label="文章列表" name="first">
                <!-- 搜索 -->
                <div class="mt-4">
                    
                    <el-input
                        v-model="searchKey"
                        placeholder="搜索一下"
                        class="input-with-select"
                        @keydown.enter="loadBlogData"
                        clearable
                    >
                    <template #prepend>
                        <el-select v-model="categoryId" placeholder="分类" style="width: 115px" @change="loadBlogData">
                            <el-option label="全部分类" :value="0" />
                            <el-option :label="category.name" :value="category.id" v-for="category in categoryData" :key="category.id" />
                        </el-select>
                    </template>
                        <template #append>
                            <el-button :icon="Search" @click="loadBlogData"/>
                        </template>
                    </el-input>
                </div>
                <!-- 列表 -->
                <el-collapse accordion >
                    <el-collapse-item v-for="blog in blogData" :key="blog.id" :title="blog.title" :name="blog.id">
                        {{blog.content}}
                        <p class="blog_time">
                            <span>发布时间：{{blog.create_time}}</span>
                            <el-button type="primary" :icon="Edit" style="margin-left:20px" @click="toUpdate(blog)" />
                            <el-button type="primary" :icon="Delete" @click="delBlog(blog)" />
                        </p>
                    </el-collapse-item>
                    <!-- 分页器 -->
                    <div class="example-pagination-block">
                        <el-pagination v-model:current-page="page" layout="prev, pager, next" :total="count" :page-size="pageSize" @click="toPage"/>
                    </div>
                </el-collapse>
            </el-tab-pane>
            <el-tab-pane label="添加文章" name="second">
                <el-form :model="addArticle" label-width="50px">
                    <el-form-item label="标题">
                        <el-input v-model="addArticle.title" clearable placeholder="请输入标题" />
                    </el-form-item>
                    <el-form-item label="分类">
                        <el-select v-model="addArticle.categoryId" class="m-2" placeholder="选择分类" size="large">
                            <el-option
                                v-for="item in categoryData"
                                :key="item.id"
                                :label="item.name"
                                :value="item.id"
                            />
                        </el-select>
                        <el-button type="primary" class="btn" @click="add">提交</el-button>
                    </el-form-item>
                    <el-form-item label="内容">
                        <rich-text-editor v-model="addArticle.content"></rich-text-editor>
                    </el-form-item>
                </el-form>
            </el-tab-pane>
            <el-tab-pane label="修改文章" name="third">
                <el-form :model="updateArticle" label-width="50px">
                    <el-form-item label="标题">
                        <el-input v-model="updateArticle.title" clearable placeholder="请输入标题" />
                    </el-form-item>
                    <el-form-item label="分类">
                        <el-select v-model="updateArticle.categoryId" class="m-2" placeholder="选择分类" size="large">
                            <el-option
                                v-for="blog in categoryData"
                                :key="blog.id"
                                :label="blog.name"
                                :value="blog.id"
                            />
                        </el-select>
                        <el-button type="primary" class="btn" @click="update">提交</el-button>
                    </el-form-item>
                    <el-form-item label="内容">
                        <rich-text-editor v-model="updateArticle.content"></rich-text-editor>
                    </el-form-item>
                </el-form>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script setup>
    import { ref,reactive,toRefs,onMounted,inject, nextTick } from 'vue'
    import RichTextEditor from '../../components/RichTextEditor.vue'
    import { Delete, Edit,Search } from '@element-plus/icons-vue' // 引入按钮样式图标
    const axios = inject('axios')
    const activeName = ref('first') // 默认选择选项卡

    // 定义数据
    const addArticle = reactive({ // 添加数据
        title:'',
        categoryId:null,
        content:''
    })
    const categoryData = ref({}) // 分类数据
    const blogData = ref({}) // 博客文章数据
    const pageInfo = reactive({ // 分页信息
        page:1, // 当前页数
        pageSize:9, // 页码
        count:0, // 总页数
    })
    let {page,pageSize,count} = toRefs(pageInfo)
    const updateArticle = reactive({ // 更新数据
        id:0,
        title:'',
        categoryId:null,
        content:'',
    })
    let searchKey = ref(''); // 搜索关键词
    let categoryId = ref('');

     // 组件挂载之后就向服务端请求数据
    onMounted(()=>{
        loadCategory(); // 挂载后调用读取数据方法
        loadBlogData();
    })
    // 读取分类数据的方法
    const loadCategory = async ()=>{
        let res = await axios.get('/category/list')
        categoryData.value = res.data.results;
    }
    // 读取blog文章数据
    const loadBlogData = async ()=>{
        let res = await axios.get(`/blog/search?page=${page.value}&pageSize=${pageSize.value}&keyword=${searchKey.value}&categoryId=${categoryId.value}`) // 请求头中携带page和pageSize
        // 给内容后面加上...
        let temp_res = res.data.data.results
        for(let f of temp_res ){
            f.content += '...'
            let d = new Date(f.create_time)
            f.create_time = `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日 ${d.getHours()}时${d.getMinutes()}分${d.getSeconds()}秒`
        }
        blogData.value = temp_res;
        // 获取数据总数
        count.value = res.data.data.count;
    }

    // 分页器事件 点击后分页器页数会改变，因为双向绑定所以page也会改变，然后就用新的page重新发送请求获取新的数据
    const toPage = ()=>{
        loadBlogData()
    }

    // 添加文章
    const add = () =>{
        ElMessageBox.confirm(
            '确定要添加?',
            '提示',
            {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
            }
        )
        .then(() => {
            sendAdd()
        })
        .catch(() => {
            ElMessage({
                type: 'info',
                message: '取消添加',
            })
        })
    }
    // 发送添加请求
    const sendAdd = async ()=>{
        let res = await axios.post('blog/_token/add',{
            categoryId:addArticle.categoryId,
            title:addArticle.title,
            content:addArticle.content
        })
        if(res.data.code == 200) {
            ElMessage({
                type: 'success',
                message: '添加成功',
            })
            activeName.value = 'first' // 添加成功后跳转
        }else{
            ElMessage.error('请先登录')
        }
        loadBlogData()
    }

    // 文章修改功能
    // 点击切换到修改页并将该文章数据传递过去
    const toUpdate = async (blog)=>{
        // 获取文章详细数据
        let res = await axios.get(`/blog/detail?id=${blog.id}`)
        updateArticle.content = res.data.results[0].content
        updateArticle.id = blog.id
        updateArticle.title = res.data.results[0].title
        updateArticle.categoryId = res.data.results[0].category_id
        activeName.value = 'third' // 跳转
    }
    const update = ()=>{
        ElMessageBox.confirm(
            '确定要修改?',
            '提示',
            {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
            }
        )
        .then(() => {
            sendUpdate()
        })
        .catch(() => {
            ElMessage({
                type: 'info',
                message: '取消修改',
            })
        })
    }
    const sendUpdate = async()=>{ // 发送修改请求
        let res = await axios.put('/blog/_token/update',{
            id:updateArticle.id,
            categoryId:updateArticle.categoryId,
            title:updateArticle.title,
            content:updateArticle.content
        })
        if(res.data.code == 200) {
            ElMessage({
                type: 'success',
                message: '添加成功',
            })
            activeName.value = 'first' // 添加成功后跳转
        }else{
            ElMessage.error('请先登录')
        }
        loadBlogData();
    }

    // 删除博客功能
    const delBlog = (blog)=>{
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
            sendDelBlog(blog)
        })
        .catch(() => {
            ElMessage({
                type: 'info',
                message: '取消删除',
            })
        })
    }
    const sendDelBlog = async (blog)=>{
        let res = await axios.delete('/blog/_token/delete?id='+blog.id)
        if(res.data.code == 200) {
            ElMessage({
                type: 'success',
                message: '删除成功',
            })
        }else{
            ElMessage.error('请先登录')
        }
        loadBlogData();
    }
</script>

<style lang="scss" scoped>
    .container{
        position: relative;
        margin-left: 5px;
        user-select: none;
    }
    .btn{
        margin-left: 830px;
        width: 100px;
        height: 36px;
        font-size: 18px;
    }
    .blog_time{
        margin-top: 20px;
        font-size: 10px;
    }
    .father{
        position: absolute;
        bottom: 0;
        width: 100%;
        height: 100px;
        background-color: pink;
    }
    .example-pagination-block{
        margin-left: 50%;
        transform: translateX(-50%);
    }
</style>