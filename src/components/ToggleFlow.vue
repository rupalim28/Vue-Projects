<template>
    <div>
        <button @click="alive = !alive">Toggle Msg</button>
        <h1>{{alive ? 'True msg from Ternory operator' : 'False msg' }}</h1>
        <h1 v-if="alive">msg from v-if</h1>
        <h1 v-show="alive">msg from v-show</h1>
    </div>
</template>
<script>
    export default{
        name:'ToggleFlow',
        data(){
            return{
              alive : false  
            }
        }
    }
</script>