/**
 * 
 */
<template>
  <div id="qmviewer_container" style="height: 100%;">  
    <qmviewer v-bind:modelName="modelName" v-bind:isCompont="isCompont"  @callFather="callFather"></qmviewer>  
    
    <transition class="move_root">
		<!--    绑定style中top和left-->
		<div class="moveBox" :style="position" v-show="show">
			<div class="moveHead" @mousedown="mousedown" @mousemove="mousemove" @mouseup="mouseup" @mouseleave="mousemove">{{ title }}</div>
			<!--      关闭按钮-->
			<div class="close" @click="toggleShow()">X</div>
			<div class="content">
				<!--插槽-->
				<slot>
          
          <p>点击摄像机弹出div显示监控录像</p>
            <button type="button" class="el-button el-button--primary el-button--small" @click="onSetMark()">添加文字标签</button>
            <button type="button" class="el-button el-button--primary el-button--small" @click="onLookatCamera()">聚焦到摄像机</button>
            <button type="button" class="el-button el-button--primary el-button--small" @click="onCreateMark()">添加标记</button>
            <button type="button" class="el-button el-button--primary el-button--small" @click="onClearMark()">清除标记</button>
            <button type="button" class="el-button el-button--primary el-button--small" @click="onlookat()">聚焦一个构件</button>
            <button type="button" class="el-button el-button--primary el-button--small" @click="onLookatBox()">聚焦一组构件</button>
        </slot>
			</div>
		</div>

	</transition>




  </div>
</template>

<script>
import qmviewer from '../../components/qmviewer'
export default {
  name: "Demo1",
  data() {
    return {
      viewerDemo:null,
      modelName:"路灯、摄像机合设.rvt",
      isCompont:true,
      //移动窗体的属性
      title:"常规示例操作",
      show: true, //是否显示
			x: 300, //left:x
			y: 60, //top:y
			leftOffset: 0, //鼠标距离移动窗口左侧偏移量
			topOffset: 0, //鼠标距离移动窗口顶部偏移量
			isMove: false, //是否移动标识
    }
  },
  // 注册组件
  components: {
    qmviewer
  },
  /**
   * 数据发生改变
   */

  /**
   * 创建完毕
   */
  beforeCreate(){

  },
  created() {
    //console.log(this._data);
   //通常情况下，qmodel是个全局变量，qmodel可直接使用。
   qmodel.set_mark_click_callback(function(cmpId, markId, pngIndex) {
                if (markId == 'c06e9566-1c04-4027-850c-4970b9edd428') {
                    console.log("已经绑定了的设备，弹出自己期望显示的业务");
                    clickOne();
                    popupDiv.style.display = "block";
                    popupDiv.style.left = (document.body.clientWidth / 2 - 400) + 'px';
                }
                if (markId == '6a5d17e4-b2ff-4730-be1f-c331b26bd120') {
                    qmodel.set_camera_json('{"eye":{"x":-0.1688275661215355,"y":4.416251250003322,"z":8.568297278938749},"center":[-1.6436239187885207,-1.1655796787119854,1.8992263607385382],"up":{"x":0,"y":0,"z":1},"rotation":{"_x":-0.6366947634658644,"_y":0.1671367997042032,"_z":2.9202904757770347,"_order":"XYZ"},"target":{"x":-1.705786169643683,"y":-1.0000325953296567,"z":1.2432429923990966}}');
                }
                if (markId == '26e07856-3db3-4e08-b663-b1c55b53f77a') {
                    qmodel.set_camera_json('{"eye":{"x":-33.33892420121393,"y":6.369234671988828,"z":26.710389169725765},"center":[-2.0939587472649652,-0.9799506471581321,17.61388356575832],"up":{"x":0,"y":0,"z":1},"rotation":{"_x":-0.679547364772498,"_y":-1.212658538345548,"_z":-2.2825869153665237,"_order":"XYZ"},"target":{"x":-2.0939587472649652,"y":-0.9799506471581321,"z":17.61388356575832}}');
                }
                qmodel.remove_mark_byid(markId);
            });
    qmodel.set_select_callback(function(id) {
                var cmps = JSON.parse(id);
                if (cmps.cmpid == '0^aac36e3c-204c-4850-b3f4-3981d74199a8-00031fae') {
                    console.log("已经绑定了的设备，弹出自己期望显示的业务");
                    clickOne();
                    popupDiv.style.display = "block";
                    popupDiv.style.left = (document.body.clientWidth / 2 - 400) + 'px';
                }
            });
   qmodel.set_mark_mouse_callback(function(cmpId, markId, pngIndex, position, inorout) {
                if (inorout == 'in')
                    console.log('鼠标进来了，pngIndex=' + pngIndex + ',cmpId=' + cmpId + ',markId=' + markId + 'position=' + JSON.stringify(position));
                else
                    console.log('鼠标出去了');
            });
            
  },
  computed: {
		//top与left加上px
		position() {
			return `top:${this.y}px;left:${this.x}px;`
		},
	},
  /**
   * 里面的方法只有被调用才会执行
   */
  methods: {
   
    // 搜索事件
    search() {

    },
        // 分页插件事件
    callFather(parm) {
      this.viewerDemo=parm;
      console.log('组件Demo',parm);
    },
    onLookatCamera() {
            qmodel.set_camera_json('{"eye":{"x":1.7739444682529881,"y":3.8909847363431505,"z":28.028321084419353},"center":[-1.1206373760724215,-0.8691064129465396,25.472137039997243],"up":{"x":0,"y":0,"z":1},"rotation":{"_x":-1.0779862148471873,"_y":0.491825115063195,"_z":2.8932362076657947,"_order":"XYZ"},"target":{"x":-1.1206373760724215,"y":-0.8691064129465396,"z":25.472137039997243}}');
        },
        onCreateMark() {
            qmodel.reset_marks('[{"rid":"0^aac36e3c-204c-4850-b3f4-3981d74199a8-00031fae","position":[-1.2362111553966582,-1.1062629893716025,25.868793776596398],"pngNum":8,"markId":"c06e9566-1c04-4027-850c-4970b9edd428"}]');
        },
        onClearMark() {
            qmodel.remove_all_marks();
        },

        onlookat() {
            qmodel.lookat_comp('0^aac36e3c-204c-4850-b3f4-3981d74199a8-00032dcb');
        },
        onLookatBox() {
           var a= qmodel.get_cmps_box3(["0^aac36e3c-204c-4850-b3f4-3981d74199a8-00031fae", "0^aac36e3c-204c-4850-b3f4-3981d74199a8-00032dcb"]);
                qmodel.lookat_box(a, true);
           

        },   
        onSetMark() {
            qmodel.set_mark('[{"rid":"0^aac36e3c-204c-4850-b3f4-3981d74199a8-00031fb4","position":[-1.6436239187885207,-1.1655796787119854,1.8992263607385382],"pngNum":7,"markId":"6a5d17e4-b2ff-4730-be1f-c331b26bd120"}]',
                '产品生命周期管理（product lifecycle management，PLM）');

            qmodel.set_mark(' [{"rid":"0^aac36e3c-204c-4850-b3f4-3981d74199a8-00031fb4","position":[-2.2109116729363345,-1.0376837245370663,10.173347638387316],"pngNum":12,"markId":"26e07856-3db3-4e08-b663-b1c55b53f77a"}]',
                'QModel越来越好！！！');
        },
    // 关闭编辑、增加弹出框
    closeDialog() {
   
    },
    //控制打开关闭
		toggleShow(data) {
			this.x = 100
			this.y = 50
 
			this.show = !this.show
		},
		mousedown(event) {
			//鼠标按下事件
			this.leftOffset = event.offsetX
			this.topOffset = event.offsetY
			this.isMove = true
		},
		//鼠标移动
		mousemove(event) {
			if (!this.isMove) {
				return
			}
			this.x = event.clientX - this.leftOffset
			this.y = event.clientY - this.topOffset
		},
		//鼠标抬起
		mouseup() {
			this.isMove = false
		},

  }
}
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
.moveBox	.moveHead {
		height: 35px;
		background-color: rgb(51, 65, 87);
		cursor: move;
		color: #fff;
		padding: 9px 0 0 11px;
	}
  .moveBox	.close {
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

 
 