<template>
    <div>
        <input class="d-block mb-2" type="text" placeholder="Enter Email Id" v-model="emailid"/>
        <!-- <router-link to="/register">Go to Register</router-link>  -->
        <button class="me-2" @click.prevent="handelLogin()">Login</button>
        <button @click.prevent="goToLogin()">Back To Register</button>
    </div>
</template>
<script>
export default{
    name:'LoginForm',
    data(){
        return{
            emailid:''
        }
    },
    methods:{
        async handelLogin(){
            if(this.emailid !=''){
                alert('Login in successfully go to Dashboard..')
            }else{
                alert('Please provide required fields')
            }
            
        },
        async goToLogin(){
            this.$router.push({name:'RegisterForm'})
        }
    }
}
</script>