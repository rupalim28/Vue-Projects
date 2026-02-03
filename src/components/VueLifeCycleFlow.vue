<template>
  <div>
    <h2>Vue 2 Lifecycle Demo</h2>
    <p>Check console to see lifecycle hooks in action</p>
    <button @click="toggleMessage">Toggle Message</button>
    <p v-if="showMessage">{{ message }}</p>
  </div>
</template>

<script>
export default {
  name: "LifecycleDemo",
  data() {
    return {
      message: "Hello, Vue Lifecycle!",
      showMessage: true
    };
  },
  beforeCreate() {
    console.log("1. beforeCreate - Data & methods not yet available");
  },
  created() {
    console.log("2. created - Data & methods are now reactive");
  },
  beforeMount() {
    console.log("3. beforeMount - Template compiled, DOM not yet mounted");
  },
  mounted() {
    console.log("4. mounted - DOM is now mounted, can access $el");
  },
  beforeUpdate() {
    console.log("5. beforeUpdate - Data changed, DOM not updated yet");
  },
  updated() {
    console.log("6. updated - DOM updated after data change");
  },
  beforeDestroy() {
    console.log("7. beforeDestroy - Component is about to be destroyed");
  },
  destroyed() {
    console.log("8. destroyed - Component destroyed, cleanup done");
  },
  methods: {
    toggleMessage() {
      this.showMessage = !this.showMessage;
      console.log("Toggled showMessage:", this.showMessage);
    }
  }
};
</script>

<style scoped>
h2 {
  color: #2c3e50;
}
button {
  margin-top: 10px;
}
</style>
