<template>
  <div id="app">
    <!-- <img src="./assets/logo.png"> -->
    <!-- <div style="width:100%;height: 50px;">标题</div>
    <div style="width:20%;float: left;">导航</div>
    <div style="width:80%;float: left;"> <router-view/></div>   -->
    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
</style>
