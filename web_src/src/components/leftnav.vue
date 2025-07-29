/**
* 左边菜单
*/ 
<template>
  <el-menu
    default-active="2"
    :collapse="collapsed"
    collapse-transition
    router
    :default-active="$route.path"
    unique-opened
    class="el-menu-vertical-demo"
    background-color="#334157"
    text-color="#fff"
    active-text-color="#ffd04b"
  >
    <div class="logobox">
      <img class="logoimg" src="../assets/img/logo.png" alt="" />
    </div>
    <el-submenu
      v-for="menu in allmenu"
      :key="menu.menuid"
      :index="menu.menuname"
    >
      <template slot="title">
        <i class="iconfont" :class="menu.icon"></i>
        <span>{{ menu.menuname }}</span>
      </template>
      <el-menu-item-group>
        <el-menu-item
          v-for="chmenu in menu.menus"
          :index="'/' + chmenu.url"
          :key="chmenu.menuid"
        >
          <i class="iconfont" :class="chmenu.icon"></i>
          <span>{{ chmenu.menuname }}</span>
        </el-menu-item>
      </el-menu-item-group>
    </el-submenu>
  </el-menu>
</template>
<script>
import { menu } from "../api/userMG";
export default {
  name: "leftnav",
  data() {
    return {
      collapsed: false,
      allmenu: [],
    };
  },
  // 创建完毕状态(里面是操作)
  created() {
    // 获取图形验证码
    let res = {
      success: true,
      data: [
        //下边这部分是服务器版本的。私有化部署时需求开放。
        {
          menuid: 1,
          icon: "li-icon-xiangmuguanli",
          menuname: "DEMO示例",
          hasThird: null,
          url: null,
          menus: [
            // {
            //   menuid: 81,
            //   icon: "li-icon-xiangmuguanli",
            //   menuname: "模型列表",
            //   hasThird: "N",
            //   url: "goods/ModelMgr", //
            //   menus: null,
            // },
            {
              menuid: 41,
              icon: "li-icon-xiangmuguanli",
              menuname: "模型管理",
              hasThird: "N",
              url: "qmodel", //
              menus: null,
            },
            // {
            //   menuid: 61,
            //   icon: "li-icon-xiangmuguanli",
            //   menuname: "图纸列表",
            //   hasThird: "N",
            //   url: "goods/DwgMgr", //
            //   menus: null,
            // },
          ],
        },
        {
          menuid: 2,
          icon: "li-icon-xiangmuguanli",
          menuname: "DEMO示例",
          hasThird: null,
          url: null,
          menus: [
            {
              menuid: 82,
              icon: "icon-cat-skuQuery",
              menuname: "示例1-标签应用",
              hasThird: "N",
              url: "demo/Demo1",
              menus: null,
            },
            // {
            //   menuid: 83,
            //   icon: "icon-cat-skuQuery",
            //   menuname: "示例2-Cesium",
            //   hasThird: "N",
            //   url: "demo/DemoCesium",
            //   menus: null,
            // },
            {
              menuid: 84,
              icon: "icon-cat-skuQuery",
              menuname: "示例3-本地模型",
              hasThird: "N",
              url: "demo/Demo3",
              menus: null,
            },
            {
              menuid: 85,
              icon: "icon-cat-skuQuery",
              menuname: "示例4-合并模型",
              hasThird: "N",
              url: "demo/Demo4",
              menus: null,
            },
            {
              menuid: 86,
              icon: "icon-cat-skuQuery",
              menuname: "示例5-特殊效果",
              hasThird: "N",
              url: "demo/Demo5",
              menus: null,
            },
            {
              menuid: 87,
              icon: "icon-cat-skuQuery",
              menuname: "示例6-施工常用",
              hasThird: "N",
              url: "demo/Demo6",
              menus: null,
            },
            // {
            //   menuid: 88,
            //   icon: "icon-cat-skuQuery",
            //   menuname: "示例7-GLTF模型",
            //   hasThird: "N",
            //   url: "demo/DemoGLTF",
            //   menus: null,
            // },
            // {
            //   menuid: 89,
            //   icon: "icon-cat-skuQuery",
            //   menuname: "示例7-二三维联动",
            //   hasThird: "N",
            //   url: "demo/Demo2D_3D",
            //   menus: null,
            // },
            {
              menuid: 62,
              icon: "icon-cat-skuQuery",
              menuname: "示例8-图纸浏览",
              hasThird: "N",
              url: "dwg",
              menus: null,
            },
            // {
            //   menuid: 63,
            //   icon: "icon-cat-skuQuery",
            //   menuname: "示例9-模型对比",
            //   hasThird: "N",
            //   url: "demo/DemoCompare",
            //   menus: null,
            // },
            {
              menuid: 2,
              icon: "icon-cat-skuQuery",
              menuname: "更新说明",
              hasThird: "N",
              url: "goods/Goods",
              menus: null,
            },
          ],
        },
        {
          menuid: 71,
          icon: "li-icon-xitongguanli",
          menuname: "系统管理",
          hasThird: null,
          url: null,
          menus: [
            {
              menuid: 72,
              icon: "icon-cus-manage",
              menuname: "用户管理",
              hasThird: "N",
              url: "system/user",
              menus: null,
            },
            {
              menuid: 174,
              icon: "icon-cms-manage",
              menuname: "菜单管理",
              hasThird: "N",
              url: "system/Module",
              menus: null,
            },
            {
              menuid: 73,
              icon: "icon-news-manage",
              menuname: "角色管理",
              hasThird: "N",
              url: "system/Role",
              menus: null,
            },
            {
              menuid: 74,
              icon: "icon-cs-manage",
              menuname: "公司管理",
              hasThird: "N",
              url: "system/Dept",
              menus: null,
            },
            {
              menuid: 75,
              icon: "icon-promotion-manage",
              menuname: "系统环境变量",
              hasThird: "N",
              url: "system/Variable",
              menus: null,
            },
            {
              menuid: 76,
              icon: "icon-cms-manage",
              menuname: "权限管理",
              hasThird: "N",
              url: "system/Permission",
              menus: null,
            },
          ],
        },
        {
          menuid: 150,
          icon: "li-icon-shangchengxitongtubiaozitihuayuanwenjian91",
          menuname: "图表",
          hasThird: null,
          url: null,
          menus: [
            {
              menuid: 159,
              icon: "icon-provider-manage",
              menuname: "数据可视化",
              hasThird: "N",
              url: "charts/statistics",
              menus: null,
            },
          ],
        },
      ],
      msg: "success",
    };
    this.allmenu = res.data;

    // menu(localStorage.getItem('logintoken'))
    //   .then(res => {
    //     console.log(JSON.stringify(res))
    //     if (res.success) {
    //       this.allmenu = res.data
    //     } else {
    //       this.$message.error(res.msg)
    //       return false
    //     }
    //   })
    //   .catch(err => {
    //     this.$message.error('菜单加载失败，请稍后再试！')
    //   })
    // 监听
    this.$root.Bus.$on("toggle", (value) => {
      this.collapsed = !value;
    });
  },
};
</script>
<style>
.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 240px;
  min-height: 400px;
}
.el-menu-vertical-demo:not(.el-menu--collapse) {
  border: none;
  text-align: left;
}
.el-menu-item-group__title {
  padding: 0px;
}
.el-menu-bg {
  background-color: #1f2d3d !important;
}
.el-menu {
  border: none;
}
.logobox {
  height: 40px;
  line-height: 40px;
  color: #9d9d9d;
  font-size: 20px;
  text-align: center;
  padding: 20px 0px;
}
.logoimg {
  height: 40px;
}
</style>