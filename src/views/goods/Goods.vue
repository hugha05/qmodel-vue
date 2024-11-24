/**
 * 
 */
<template>
  <div>
    <h3>前置关键信息</h3>
    <p>
      本示例主要说明了qmodel的模型浏览器如何嵌入到vue项目中。更多的接口可以询问我们，或者上官网查询。<a
        target="_blank"
        style="color: #aaaaff"
        href="http://www.qmodel.cn/demov2/index.html"
        >QModel API文档</a
      >
    </p>
    <h3>更新说明</h3>
    <h4>2023.2.21</h4>
    <p>1,装浏览器为组件：qmviewer.vue</p>
    <p>2,把原本的QModelViewer变成调用组件的方式</p>
    <p>3,增加Demo1.vue,即示例1（常规的相机操作接口）</p>
    <h4>2023.3.05</h4>
    <p>1,增加GIS 基于Cesium：cesium.vue</p>
    <h4>2023.3.10</h4>
    <p>1,增加打开离线模型，参考示例3，源码Demo3.vue</p>
    <p>2,增加合并模型示例，参考示例4，源码Demo4.vue</p>
    <h4>2023.3.20</h4>
    <p>1,增加了一些效果的控制，参考示例5，源码Demo5.vue</p>
    <h4>2023.3.30</h4>
    <p>
      1,增加了在施工案例中常用的显隐、颜色、透明度控制，参考示例6，源码Demo6.vue
    </p>
    <!-- <h4>2023.4.4</h4>
    <p>
      1,增加了加载gltf模型（gltf模型的长度单位为须为mm)，参考示例gltf，源码DemoGltf.vue
    </p> -->
    <h4>2023.8.4</h4>
    <p>
      1,增加了ModelMgr.vue，演示如何上传模型文件，查询文件状态。上传的模型支持在后台转换。
    </p>
    <!-- <p>1、增加Demo2D_3D.vue，二三维联动</p> -->
    <h4>2023.11.22</h4>
    <p>1,增加了DemoCompare.vue，模型比对</p>
    <h4>2024.11.</h4>
    <p>1,更换新模型制作示例</p>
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



 
 