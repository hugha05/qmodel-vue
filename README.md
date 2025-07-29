# bim-model-viewer+revit plugin

#### 介绍
前端静态集成BIM模型浏览器，其中模型是使用Revit插件进行转换。这个库包含了Revit插件和网页组件Demo，有问题可以私聊我。


#### 软件架构
软件架构说明

1、根目录下web_publish，是编译后的web网站，index.html可以直接放到iis或nginx中搭建本地网站访问

2、web_src是这个网站的源码，该框架基于vue2开发，可以使用npm run dev进行编译运行。其他前端框架都是支持的，见其他开源库。

3、模型是用Revit插件转的，该插件放在revit_addin中。

本插件支持导出轻量化后的模型文件，放到前端web_publish的static\localmodel中就可以使用网页访问，跟加载图片一样简单。

支持在网页上集成二次开发。


#### 安装教程

1.  revit插件使用方法：model2020对应为revit2020的插件，运行AppStart.exe一次，会在revit的配置文件增加插件配置。360等防火墙会误判，请不要担心。
2.  model插件导入的模型文件是压缩包，放到前端localmodel时，请注意解压
3.  本插件支持批量自动导出，作为服务器后台任务机。
4. 【监视器】功能运行时，把rvt放到指定目录即可自动完成转换，批量完成。
欢迎私聊，技术交流。
