<template>
    <form @submit.prevent="handelform()">
        <input type="text" v-model="fnm" placeholder="enter the fullname" />
        <button type="submit">submit</button>
    </form>
</template>
<script>
    export default{
        name:'FormFlow',
        data(){
            return{
                 fnm:''
            }
        },
        methods:{
             handelform(){
                alert(`form submited against ${this.fnm}`)
                console.log(this.fnm)
             }
        }
    }
</script>