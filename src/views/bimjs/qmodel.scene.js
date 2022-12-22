var qmodelSceneOption = {
    //以下参数未加入界面配置       
    showTree: true, //显示目录树
    showCube: true, //显示视角盒子
    showPty: true, //是否默认显示属性
    setWalk: false, //初始化完成后，直接进度漫游
    loadDefaultviews: true, //在加载模型完成后，自动定位到封面视角
    materialOffer: false, //材质的偏移因子。开启后可以一定程度消除偏移，反复刷新模型可能会造成叠面闪烁。
    randerType: 0, //真实模式或着色模式（暂不支持）
    offtype: 2, //=1使用高深度。=2使用材质偏移。可用于调优模型闪烁的情况。
    keepRender: false, //持续渲染。目前在测试,使用旋转动画时必须开启。
    openBloom: false, //开Bloom泛光,keepRender必须要开。与skybox冲突，打开后将会关闭掉天空盒，效率降低。
    autoZoom: false, //点击时，自动缩放到合适的位置   
    zoomLock: true, //在室外，鼠标缩放时，以鼠标中心为锚点。会消耗算力，模型过大时会增加延迟
    markCulling: true, //标记如果被遮挡，会从视野中剔除。
    selectedEdge: true, //选中的时候显示透视效果
    modelLod: false, //会创建一个模型盒子。用盒子替换模型提升效率。 debugger 
    modelAutoClear: false, //当显示 盒子的时候，会强行释放掉模型的几何信息，直接下次加载，重新载入回来。//debugger error
    showExt: true, //显示设备编辑
    selectOnTop: true, //选中的构件是否在顶层显示。别选太多，选多了效率低。
    mergeInstance: 2, //请根据每个模型的特性去调优。值越大，内存消耗越大，但是合批越多，带来性能上的提升。不建议超过100。
    rayByOctree: false, //通过八叉树进行模型检测碰撞。小模型没关系，大模型的点击选中有一点提升。(bug1:合并后的构件，拆解后没有重置树。0607.rvt)
    enableMenu: true, //启用右键菜单。如果您不想用自带的右键菜单，而要自己实现，可以关闭此项。
};
export { qmodelSceneOption }