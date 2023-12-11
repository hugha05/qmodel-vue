/**
 * 
 */
<template>
  <div id="qmviewer_container" style="height: 100%">
    <qmviewer
      v-bind:modelName="modelName"
      v-bind:isCompont="isCompont"
      @callFather_loaded="callFather_loaded"
    ></qmviewer>
    <div ref="svg1" style="position: absolute; width: 100%; height: 100%"></div>
    <transition class="move_root">
      <!--    绑定style中top和left-->
      <div class="moveBox" :style="position" v-show="show">
        <div
          class="moveHead"
          @mousedown="mousedown"
          @mousemove="mousemove"
          @mouseup="mouseup"
          @mouseleave="mousemove"
        >
          {{ title }}
        </div>
        <!--      关闭按钮-->
        <div class="close" @click="toggleShow()">X</div>
        <div class="content">
          <!--插槽-->
          <slot>
            <p>点击摄像机弹出div显示监控录像</p>
            <button
              type="button"
              class="el-button el-button--primary el-button--small"
              @click="onSetMark()"
            >
              添加文字标签
            </button>
            <button
              type="button"
              class="el-button el-button--primary el-button--small"
              @click="onLookatCamera()"
            >
              聚焦到摄像机
            </button>
            <button
              type="button"
              class="el-button el-button--primary el-button--small"
              @click="onCreateMark()"
            >
              添加标记
            </button>
            <button
              type="button"
              class="el-button el-button--primary el-button--small"
              @click="onClearMark()"
            >
              清除标记
            </button>
            <button
              type="button"
              class="el-button el-button--primary el-button--small"
              @click="onlookat()"
            >
              聚焦一个构件
            </button>
            <button
              type="button"
              class="el-button el-button--primary el-button--small"
              @click="onLookatBox()"
            >
              聚焦一组构件
            </button>
            <button
              type="button"
              class="el-button el-button--primary el-button--small"
              @click="onAddDom()"
            >
              插入自定义标签
            </button>
            <button
              type="button"
              class="el-button el-button--primary el-button--small"
              @click="onMove()"
            >
              标签随灯往上移
            </button>
          </slot>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import qmviewer from "../../components/qmviewer";
import "../../css/lable.css";
//import SVG from "@svgdotjs/svg.js";
//import { QmAnnotation } from "../../components/bimjs/qm.drawmark.js";
export default {
  name: "Demo1",
  data() {
    return {
      viewerDemo: null,
      //你需要打开的模型名称放这里。
      modelName: "路灯、摄像机合设.rvt",
      isCompont: true,
      //移动窗体的属性
      title: "常规示例操作",
      show: true, //是否显示
      x: 300, //left:x
      y: 60, //top:y
      leftOffset: 0, //鼠标距离移动窗口左侧偏移量
      topOffset: 0, //鼠标距离移动窗口顶部偏移量
      isMove: false, //是否移动标识
      //标签
      domMap: new Map(),
      qmodel_container: null,
    };
  },
  // 注册组件
  components: {
    qmviewer,
  },
  /**
   * 数据发生改变
   */

  /**
   * 创建完毕
   */
  beforeCreate() {},
  created() {
    //console.log(this._data);
  },
  computed: {
    //top与left加上px
    position() {
      return `top:${this.y}px;left:${this.x}px;`;
    },
  },
  /**
   * 里面的方法只有被调用才会执行
   */
  methods: {
    // 模型加载完成事件
    callFather_loaded(parm) {
      var _this = this;
      _this.qmodel_container = document.getElementById("qmviewer_container");
      // debugger;
      // var qmmark = new QmAnnotation(SVG, this.$refs.svg1, {
      //   width: _this.qmodel_container.clientWidth,
      //   height: _this.qmodel_container.clientHeight,
      // });
      // qmmark.stopDraw();
      _this.viewerDemo = parm;
      console.log("组件Demo", parm);
      //通常情况下，qmodel是个全局变量，qmodel可直接使用。
      qmodel.set_mark_click_callback(function (cmpId, markId, pngIndex) {
        if (markId == "c06e9566-1c04-4027-850c-4970b9edd428") {
          console.log("已经绑定了的设备，弹出自己期望显示的业务");
          clickOne();
          popupDiv.style.display = "block";
          popupDiv.style.left = document.body.clientWidth / 2 - 400 + "px";
        }
        if (markId == "6a5d17e4-b2ff-4730-be1f-c331b26bd120") {
          qmodel.set_camera_json(
            '{"eye":{"x":-0.1688275661215355,"y":4.416251250003322,"z":8.568297278938749},"center":[-1.6436239187885207,-1.1655796787119854,1.8992263607385382],"up":{"x":0,"y":0,"z":1},"rotation":{"_x":-0.6366947634658644,"_y":0.1671367997042032,"_z":2.9202904757770347,"_order":"XYZ"},"target":{"x":-1.705786169643683,"y":-1.0000325953296567,"z":1.2432429923990966}}'
          );
        }
        if (markId == "26e07856-3db3-4e08-b663-b1c55b53f77a") {
          qmodel.set_camera_json(
            '{"eye":{"x":-33.33892420121393,"y":6.369234671988828,"z":26.710389169725765},"center":[-2.0939587472649652,-0.9799506471581321,17.61388356575832],"up":{"x":0,"y":0,"z":1},"rotation":{"_x":-0.679547364772498,"_y":-1.212658538345548,"_z":-2.2825869153665237,"_order":"XYZ"},"target":{"x":-2.0939587472649652,"y":-0.9799506471581321,"z":17.61388356575832}}'
          );
        }
        qmodel.remove_mark_byid(markId);
      });
      qmodel.set_select_callback(function (id) {
        var cmps = JSON.parse(id);
        console.log(cmps);
        if (cmps.cmpid == "0^aac36e3c-204c-4850-b3f4-3981d74199a8-00031fae") {
          console.log("已经绑定了的设备，弹出自己期望显示的业务");
          clickOne();
          popupDiv.style.display = "block";
          popupDiv.style.left = document.body.clientWidth / 2 - 400 + "px";
        }
      });
      qmodel.set_mark_mouse_callback(function (
        cmpId,
        markId,
        pngIndex,
        position,
        inorout
      ) {
        if (inorout == "in")
          console.log(
            "鼠标进来了，pngIndex=" +
              pngIndex +
              ",cmpId=" +
              cmpId +
              ",markId=" +
              markId +
              "position=" +
              JSON.stringify(position)
          );
        else console.log("鼠标出去了");
      });
      qmodel.set_dommove_call(function (data) {
        //    console.log(data);

        data.forEach((element) => {
          var d = _this.domMap.get(element.id);
          var qmodel_container = _this.qmodel_container;
          if (
            element.position2.x > 0 &&
            element.position2.x < qmodel_container.clientWidth &&
            element.position2.y > 0 &&
            element.position2.y < qmodel_container.clientHeight
          )
            d.style.display = "block";
          else d.style.display = "none";
          d.style.left =
            element.position2.x + qmodel_container.offsetLeft - 165 + "px";
          d.style.top =
            element.position2.y + qmodel_container.offsetTop - 250 + "px";
        });
      });
    },
    onLookatCamera() {
      qmodel.set_camera_json(
        '{"eye":{"x":1.7739444682529881,"y":3.8909847363431505,"z":28.028321084419353},"center":[-1.1206373760724215,-0.8691064129465396,25.472137039997243],"up":{"x":0,"y":0,"z":1},"rotation":{"_x":-1.0779862148471873,"_y":0.491825115063195,"_z":2.8932362076657947,"_order":"XYZ"},"target":{"x":-1.1206373760724215,"y":-0.8691064129465396,"z":25.472137039997243}}'
      );
    },
    onCreateMark() {
      qmodel.reset_marks(
        '[{"rid":"0^aac36e3c-204c-4850-b3f4-3981d74199a8-00031fae","position":[-1.2362111553966582,-1.1062629893716025,25.868793776596398],"pngNum":8,"markId":"c06e9566-1c04-4027-850c-4970b9edd428"}]'
      );
    },
    onClearMark() {
      qmodel.remove_all_marks();
    },
    onMove() {
      var start = { x: 6, y: -1, z: 32 };
      //start可以不传，表示在原始的位置出发。这个位置可以通过鼠标点击获取一个大概，相对原点的距离单位是英尺
      qmodel.set_animation(
        start,
        { x: 7.087450814375089, y: -0.6730530261993408, z: 45 },
        5,
        false,
        "*351^0^aac36e3c-204c-4850-b3f4-3981d74199a8-00032dcb",
        0xff0000
      );
    },

    onlookat() {
      qmodel.lookat_comp("0^aac36e3c-204c-4850-b3f4-3981d74199a8-00032dcb");
    },
    onLookatBox() {
      var a = qmodel.get_cmps_box3([
        "0^aac36e3c-204c-4850-b3f4-3981d74199a8-00031fae",
        "0^aac36e3c-204c-4850-b3f4-3981d74199a8-00032dcb",
      ]);
      qmodel.lookat_box(a, true);
    },
    onAddDom() {
      var domMap = this.domMap;
      qmodel.set_camera_json(
        '{"eye":{"x":33.44451435846367,"y":28.406398929273283,"z":60.85829029594977},"center":[-10.779460446763553,-15.817575875953931,16.634315490722656],"up":{"x":0,"y":0,"z":1},"rotation":{"isEuler":true,"_x":-0.7853981633974491,"_y":0.6154797086703878,"_z":2.617993877991495,"_order":"XYZ"},"target":{"x":-10.779460446763553,"y":-15.817575875953931,"z":16.634315490722656}}'
      );
      var markInfos = [];
      markInfos.push({
        id: "mark-1",
        AName: "灯",
        AValue: "LD-AS-033",
        position: {
          x: 7.340332522786672,
          y: -0.6730530261993408,
          z: 32.99942225402712,
        },
      });
      markInfos.push({
        id: "mark-2",
        AName: "底座",
        AValue: "DZ-AS-034",
        position: {
          x: -1.7940182688461377,
          y: -0.8507136035830527,
          z: 0.08202099800110219,
        },
      });
      var testMarkMove = "*351^0^aac36e3c-204c-4850-b3f4-3981d74199a8-00032dcb";
      markInfos.forEach((p) => {
        var dom = document.createElement("div");

        dom.style =
          "z-index:11;user-select: none;  width: 154px; height: 100px; left: 302.873px; top: 154.002px; position: absolute;";
        var dom2 = document.createElement("div");
        dom2.style = "color:#000";
        dom.appendChild(dom2);
        dom2.innerHTML =
          '<div class="LabelTemplate1">' +
          '<div class="topview"></div><div class="content name">' +
          p.AName +
          '</div><div class="content value">' +
          p.AValue +
          '</div><div class="Icon"></div></div>';
        document.getElementById("qmviewer_container").appendChild(dom);
        domMap.set(p.id, dom);
        var e = qmodel.add_dom_mark(p.id, p.position, testMarkMove);
        testMarkMove = null;
        var d = domMap.get(p.id);
        d.style.left = e.x + "px";
        d.style.top = e.y + "px";
        d.style.position = "absolute";
      });
    },
    onSetMark() {
      qmodel.set_mark(
        '[{"rid":"0^aac36e3c-204c-4850-b3f4-3981d74199a8-00031fb4","position":[-1.6436239187885207,-1.1655796787119854,1.8992263607385382],"pngNum":7,"markId":"6a5d17e4-b2ff-4730-be1f-c331b26bd120"}]',
        "产品生命周期管理（product lifecycle management，PLM）"
      );

      qmodel.set_mark(
        ' [{"rid":"0^aac36e3c-204c-4850-b3f4-3981d74199a8-00031fb4","position":[-2.2109116729363345,-1.0376837245370663,10.173347638387316],"pngNum":12,"markId":"26e07856-3db3-4e08-b663-b1c55b53f77a"}]',
        "QModel越来越好！！！"
      );
    },
    // 关闭编辑、增加弹出框
    closeDialog() {},
    //控制打开关闭
    toggleShow(data) {
      this.x = 100;
      this.y = 50;

      this.show = !this.show;
    },
    mousedown(event) {
      //鼠标按下事件
      this.leftOffset = event.offsetX;
      this.topOffset = event.offsetY;
      this.isMove = true;
    },
    //鼠标移动
    mousemove(event) {
      if (!this.isMove) {
        return;
      }
      this.x = event.clientX - this.leftOffset;
      this.y = event.clientY - this.topOffset;
    },
    //鼠标抬起
    mouseup() {
      this.isMove = false;
    },
  },
};
</script>
<style scoped>
.moveBox {
  width: 500px;
  height: 300px;
  position: fixed;
  z-index: 99998;
  background: rgb(255, 255, 255);
  box-shadow: 0 0 5px 3px #95a5a6;
}
.moveBox .moveHead {
  height: 35px;
  background-color: rgb(51, 65, 87);
  cursor: move;
  color: #fff;
  padding: 9px 0 0 11px;
}
.moveBox .close {
  position: absolute;
  right: 0;
  top: 0;
  line-height: 30px;
  font-size: 24px;
  cursor: pointer;
  display: block;
  width: 30px;
  height: 30px;
  text-align: center;
  color: #fff;
}

.v-enter,
.v-leave-to {
  opacity: 0;
  transform: scale(0.5);
}
.content {
  padding: 10px;
}
.v-enter-active,
.v-leave-active {
  transition: all 0.5s ease;
}
</style>

 
 