import Vue from 'vue'
import Router from 'vue-router'
import RegisterForm from '@/components/RegisterForm.vue'
import LoginForm from '@/components/LoginForm.vue'

Vue.use(Router)

export default new Router({
    mode:'history',
    routes:[
        {
            path:'/register',
            name:'RegisterForm',
            component: RegisterForm
        },
        {
            path:'/login',
            name:'LoginForm',
            component: LoginForm
        }
    ]
});

