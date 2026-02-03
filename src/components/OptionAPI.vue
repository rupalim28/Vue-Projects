<template>
    <table border=1>
        <thead>
            <tr>
                <th>Id</th>
                <th>Index</th>
                <th>Users</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for = "i,index in Users" :key="i.id" :style="{'background-color': i.id % 2 === 0 ? 'pink' : 'yellow'}">
                <th>{{i.id}}</th>
                <th>{{index}}</th>
                <th>{{i.name}}</th>
            </tr>
        </tbody>
    </table>
</template>
<script>
export default{
    name:'OptionAPI',
    data(){
        return{
            Users:[]
        }
    },
    mounted(){
        this.tabledata()
    },
    methods:{
       async tabledata(){
            try{
                const result = await fetch('https://jsonplaceholder.typicode.com/users')
                this.Users = await result.json()
            }catch(error){
                console.log(error,"consolemsg")
                console.error(error,"consoleerror")
            }
        }
    }
}
</script>
