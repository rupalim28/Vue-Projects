<template>
  <div id="app">
    <!-- <HelloWorld msg="Welcome to Your Vue.js App"/>
    <CountFlow/>
    <FormFlow/>
    <ParentToChild message="Hello from Parent"/>
    <ChildToParent @sendData="handelChild"/>
    <ToggleFlow/>
    <DBindFlow/>
    <TableFlow/>
    <OptionAPI/> -->
    <VueLifeCycleFlow/>
      <!-- <router-link to="/register">Go to Register</router-link> |
    <router-link to="/login">Go to Login</router-link> -->

    <!-- Page content -->
    <router-view></router-view>
  </div>
</template>

<script>
// import HelloWorld from './components/HelloWorld.vue'
// import CountFlow from './components/CountFlow.vue'
// import FormFlow from './components/FormFlow.vue'
// import ParentToChild from './components/ParentToChild.vue'
// import ChildToParent from './components/ChildToParent.vue'
// import ToggleFlow from './components/ToggleFlow.vue'
// import DBindFlow from './components/DBindFlow.vue'
// import TableFlow from './components/TableFlow.vue'
// import OptionAPI from './components/OptionAPI.vue'
import VueLifeCycleFlow from './components/VueLifeCycleFlow.vue'

export default {
  name: 'App',
  components: {
    // HelloWorld,
    // CountFlow,
    // FormFlow,
    // ParentToChild,
    // ChildToParent,
    // ToggleFlow,
    // DBindFlow,
    // TableFlow,
    // OptionAPI,
    VueLifeCycleFlow
  },
  methods:{
    handelChild(childmsg){
      alert(`Child says ${childmsg}`)
    }
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
