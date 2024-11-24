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
    <!-- <div ref="svg1" style="position: absolute; width: 100%; height: 100%"></div> -->
    <transition class="move_root">
      <!--    绑定style中top和left-->
      <div id="popupDiv" class="moveBox" :style="position" v-show="show">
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
            <p>点击构件弹出div显示窗口</p>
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
              定位相机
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
            <!-- <button
              type="button"
              class="el-button el-button--primary el-button--small"
              @click="onMove()"
            >
              标签随灯往上移
            </button> -->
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
      //你需要打开的模型名称放这里。
      modelName: "rac_basic_sample_project.rvt",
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

      //通常情况下，qmodel是个全局变量，qmodel可直接使用。
      qmodel.set_mark_click_callback(function (cmpId, markId, pngIndex) {
        if (markId == "26e07856-3db3-4e08-b663-b1c55b23432") {
          console.log("已经绑定了的设备，弹出自己期望显示的业务");
          // clickOne();
          popupDiv.style.display = "block";
          popupDiv.style.left = document.body.clientWidth / 2 - 400 + "px";
        }
        if (markId == "6a5d17e4-b2ff-4730-be1f-c331b26bd120") {
          qmodel.set_camera_json(
            '{"eye":{"x":69.49357890491628,"y":-13.136196627740283,"z":36.720009519250326},"center":[69.52208437245262,-3.182057679951878,31.909883991950235],"up":{"x":0,"y":0,"z":1},"rotation":{"isEuler":true,"_x":1.1206555605691817,"_y":-0.0025784111816608162,"_z":-0.0012459602331788891,"_order":"XYZ"},"target":{"x":69.52208437245262,"y":-3.182057679951878,"z":31.909883991950235}}'
          );
        }
        if (markId == "26e07856-3db3-4e08-b663-b1c55b53f77a") {
          qmodel.set_camera_json(
            '{"eye":{"x":43.861859287948846,"y":18.93042115671141,"z":37.80756456606391},"center":[51.153319113356154,8.651613856413835,32.12936101908768],"up":{"x":0,"y":0,"z":1},"rotation":{"isEuler":true,"_x":-1.0660981808888346,"_y":-0.5556633043481443,"_z":-2.8580400844031018,"_order":"XYZ"},"target":{"x":51.153319113356154,"y":8.651613856413835,"z":32.12936101908768}}'
          );
        }
        qmodel.remove_mark_byid(markId);
      });
      qmodel.set_select_callback(function (id) {
        var cmps = JSON.parse(id);
        console.log(cmps);
        if (cmps.cmpid == "*1723^0^d85573c2-f8d5-46ae-966a-ac82fa18f500-000664a9") {
          console.log("已经绑定了的设备，弹出自己期望显示的业务");
          // clickOne();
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
        '{"eye":{"x":77.81049515217032,"y":-10.206596741124923,"z":16.72460490400909},"center":[53.226324466260124,-6.7505374918505225,1.1811021566390991],"up":{"x":0,"y":0,"z":1},"rotation":{"isEuler":true,"_x":0.21878834174356265,"_y":0.9960418689080575,"_z":1.3118327813335866,"_order":"XYZ"},"target":{"x":53.226324466260124,"y":-6.7505374918505225,"z":1.1811021566390991}}'
      );
    },
    onCreateMark() {
      qmodel.reset_marks(
        '[{"rid":"*1723^0^05305b4b-b8cf-4c6b-ab67-2f5e121c1c6f-000be0b4","position":[53.226324466260124,-6.7505374918505225,1.1811021566390991],"pngNum":8,"markId":"c06e9566-1c04-4027-850c-4970b9edd428"}]'
      );
    },
    onClearMark() {
      qmodel.remove_all_marks();
    },
    onMove() {
      var start = { x:15.412470938370802,y:2.0725881652827116,z:28.588106499498366 };
      var end = { x: 6, y: -1, z: 40 };
      //start可以不传，表示在原始的位置出发。这个位置可以通过鼠标点击获取一个大概，相对原点的距离单位是英尺
      qmodel.set_animation(
        null,
        end,
        5,
        false,
        "*1723^0^4269d745-d78a-4cca-860f-a55b170715ad-000775b1",
        0xff0000
      );
    },

    onlookat() {
      qmodel.lookat_comp("*1723^0^705e25a1-127e-4d76-b5f5-4e766ef073a3-000f0a9c");
    },
    onLookatBox() {
      var a = qmodel.get_cmps_box3(
      ['*1723^0^05305b4b-b8cf-4c6b-ab67-2f5e121c1c6f-000be04c', '*1723^0^d5881ba7-c6fb-4696-aebc-8d7ab6f02f63-000c3654', '*1723^0^d5881ba7-c6fb-4696-aebc-8d7ab6f02f63-000c367d', '*1723^0^d5881ba7-c6fb-4696-aebc-8d7ab6f02f63-000c367f', '*1723^0^d5881ba7-c6fb-4696-aebc-8d7ab6f02f63-000c3656', '*1723^0^d5881ba7-c6fb-4696-aebc-8d7ab6f02f63-000c3618']
      );
      qmodel.lookat_box(a, true);
    },
    onAddDom() {
      var domMap = this.domMap;
      qmodel.set_camera_json(
      '{"eye":{"x":13.549785838549292,"y":64.68202268318444,"z":65.74573200863995},"center":[15.957474217427894,1.5082252766749757,29.174747927783276],"up":{"x":0,"y":0,"z":1},"rotation":{"isEuler":true,"_x":-1.0460399128169064,"_y":-0.032972042324058266,"_z":-3.122511083623815,"_order":"XYZ"},"target":{"x":15.957474217427894,"y":1.5082252766749757,"z":29.174747927783276}}'
      );
      var markInfos = [];
      markInfos.push({
        id: "mark-1",
        AName: "文字说明1",
        AValue: "LD-AS-033",
        position: {
          x:16.646529804350347,y:1.9004678116519695,z:28.767021400051007
        },
      });
      markInfos.push({
        id: "mark-2",
        AName: "文字说明2",
        AValue: "DZ-AS-034",
        position: {
         x:-8.484584828221255,y:9.433747410774231,z:11.07797387774523
        },
      });
      var testMarkMove = "*1723^0^4269d745-d78a-4cca-860f-a55b170715ad-000775b1";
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
        '[{"rid":"0^6935fb4c-680f-4619-8a02-08c35d35e531-00087694","position":[66.75674154693428,-3.311463331983633,32.0655518088643],"pngNum":7,"markId":"6a5d17e4-b2ff-4730-be1f-c331b26bd120"}]',
        "产品生命周期管理（product lifecycle management，PLM）"
      );

      qmodel.set_mark(
        ' [{"rid":"0^d85573c2-f8d5-46ae-966a-ac82fa18f500-000664a1","position":[51.352375991811584,8.547770372554739,31.955901842864414],"pngNum":12,"markId":"26e07856-3db3-4e08-b663-b1c55b53f77a"}]',
        "QModel越来越好！！！"
      );
      qmodel.set_mark(
        ' [{"rid":"0^d85573c2-f8d5-46ae-966a-ac82fa18f500-000664a9","position":[59.31106995119104,2.651030231962594,31.877241317781422],"pngNum":12,"markId":"26e07856-3db3-4e08-b663-b1c55b23432"}]',
        "QModel标签点击弹窗"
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

 
 