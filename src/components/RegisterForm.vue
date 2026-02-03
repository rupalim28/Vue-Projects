<template>
    <div>
        <input class="d-block mb-2" type="text" placeholder="Enter Firstname" v-model="fname"/>
        <input class="d-block mb-2" type="text" placeholder="Enter lastname" v-model="lname"/>
        <input class="d-block mb-2" type="text" placeholder="Enter Email Id" v-model="emailid"/>
        <!-- <router-link to="/login">Go to Login</router-link> -->
        <button class="me-2" @click.prevent="handelRegister()">Register</button>
        <button @click.prevent="goToRegister()">Login-> </button>
    </div>
</template>
<script>
export default{
    name:'RegisterForm',
    data(){
        return{
            fname:'',
            lname:'',
            emailid:''
        }
    },
    methods:{
        async handelRegister(){
            if(this.fname !='' && this.lname !='' && this.emailid !=''){
                alert('Registered successfully')
            }else{
                alert('Please provide required fields')
            }
            
        },
        async goToRegister(){
            console.log("hello")
            this.$router.push({ name: 'LoginForm' })
        }
    }
}
</script>
