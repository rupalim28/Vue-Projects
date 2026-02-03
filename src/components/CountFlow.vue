<template>
    <div>
        <h1>{{count}}</h1>
            <button @click = count++>Add</button>
            <button @click = count-- :disabled='count<=0'>Subt</button>
    </div>
</template>
<script> 
export default{
    name:'CountFlow',
    data(){
        return{
            count:0
        }
    }
}
</script>