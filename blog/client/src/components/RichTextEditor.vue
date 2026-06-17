<!--  -->
<template>
    <div style="border: 1px solid #ccc; margin-top: 10px">
      <Toolbar
        :editor="editorRef"
        :defaultConfig="toolbarConfig"
        :mode="mode"
        style="border-bottom: 1px solid #ccc"
      />
      <Editor
        :defaultConfig="editorConfig"
        :mode="mode"
        v-model="valueHtml"
        style="height: 400px; overflow-y: hidden"
        @onCreated="handleCreated"
        @onChange="handleChange"
      />
    </div>
</template>

<script setup>
    import { shallowRef,ref,onBeforeUnmount,inject,onUpdated } from 'vue'
    import '@wangeditor/editor/dist/css/style.css'; // 引入富文本编辑器的样式
    import { Editor, Toolbar } from '@wangeditor/editor-for-vue'; // 富文本编辑器需要的方法
    
    const server_url = inject('server_url')

    // 富文本编辑器实例，必须用 shallowRef，重要！
    const editorRef = shallowRef();
    const toolbarConfig = {excludeKeys:["uploadVideo"]}; // 屏蔽上传视频功能
    const mode = ref('default')
    const valueHtml = ref('');
    const editorConfig = { placeholder: '请输入内容...' };

    editorConfig.MENU_CONF = {}
    // 上传图片配置
    editorConfig.MENU_CONF['uploadImage'] = {
      // 小于该值就插入 base64 格式（而不上传），默认为 0
      base64LimitSize: 10 * 1024, // 10kb
      server:server_url+'upload/rich_editor_upload' // 请求服务器地址
    }
    // 插入图片的配置
    editorConfig.MENU_CONF['insertImage'] = {
      parseImageSrc:(src)=>{
        if(src.indexOf('http') !== 0) {
          return `${server_url}${src}`
        }
        return src
      }
    }

    const props = defineProps({ // 传递的数据
      modelValue:{
        type:String,
        default:''
      }
    })
    const emit = defineEmits(['update:model-value']) // 自定义事件
    // 富文本编辑器配置
    // 数据更新时，获取值
    onUpdated(()=>{ 
      valueHtml.value = props.modelValue;
    })
    // 组件销毁时，也及时销毁编辑器，重要！
    onBeforeUnmount(() => {
      const editor = editorRef.value;
      if (editor == null) return;
      editor.destroy();
    });
    // 编辑器回调函数
    const handleCreated = (editor) => {
      editorRef.value = editor; // 记录 editor 实例，重要！
    };
    const handleChange = (editor) => {
      emit('update:model-value',valueHtml.value) // 传递数据
    };
</script>

<style lang="scss" scoped>
    
</style>