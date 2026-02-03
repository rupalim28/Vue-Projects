<template>
    <div>
        <button @click="alive = !alive">DBind Text</button>
        <h1 :style="{color: alive ? 'red' : 'green' }">This is dynamic Style Minding!!!!</h1>
        <h1 class="active">This is Class Binding </h1>
    </div>
</template>
<script>
export default{
    name:'DBindFlow',
    data(){
        return{
            alive:false
        }
        
    }
}
</script>
<style scoped>
.active{
    color:pink
}
</style>