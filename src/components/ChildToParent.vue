<template>
    <button @click="$emit('sendData','Good Morning To Parent')">Child's Msg</button>
</template>
<script>
export default{
    name:'ChildToParent'
}
</script>