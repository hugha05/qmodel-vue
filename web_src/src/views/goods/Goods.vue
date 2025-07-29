/**
 * 
 */
<template>
  <div>
    <h3>前置关键信息</h3>
    <p>
      本示例主要说明了qmodel的模型浏览器如何嵌入到vue项目中。QModel有近百个可用API集成，适应大多数环境。获取接口文档，或者要转换您的Revit项目请联系QQ253904129。
      >
    </p>
    <h3>更新说明</h3>
    <p>1,装浏览器为组件：qmviewer.vue</p>
    <p>2,把原本的QModelViewer变成调用组件的方式</p>
    <p>3,增加Demo1.vue,即示例1（常规的相机操作接口）</p>
    <p>4,增加打开离线模型，参考示例3，源码Demo3.vue</p>
    <p>5,增加合并模型示例，参考示例4，源码Demo4.vue</p>
    <p>6,增加了一些效果的控制，参考示例5，源码Demo5.vue</p>
    <p>
      7,增加了在施工案例中常用的显隐、颜色、透明度控制，参考示例6，源码Demo6.vue
    </p>
    <p>
      8,增加了ModelMgr.vue，演示如何上传模型文件，查询文件状态。上传的模型支持在后台转换。
    </p>
    <p>
      代码放在demo_src文件夹里面；
      菜单调整：leftnav.vue。
    </p>
 
  </div>
</template>

<script>
export default {
  data() {
    return {};
  },

  created() {},

  /**
   * 里面的方法只有被调用才会执行
   */
  methods: {},
};
</script>



 
 