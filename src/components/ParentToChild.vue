<template>
    <h1>{{message}}</h1>
</template>
<script>
export default{
    name:'ParentToChild',
    props:{
        message:String
    }
}
</script>