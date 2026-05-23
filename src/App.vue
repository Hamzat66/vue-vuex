<script>
import Header from './components/Header.vue';

 export default {
  components: {Header},
  data() {
    return {
      newUser: {
        name:"",
        age: "",
      }
    }
  },
  methods: {
    addUser(){
      this.$store.dispatch("addUser", {
        name: this.newUser.name,
        age: Number(this.newUser.age),
      });
    },

    deleteUser(userId){
      this.$store.dispatch("deleteUser", userId)
    }
  },
 };

 
</script>

<template>

  <Header/>
  <div class="add-form">
 
 <div class="input-form">
 
   <h3>Добавь пользователя</h3>
   <input type="text" v-model="newUser.name" placeholder="Имя..."/>
   <input type="number" v-model="newUser.age" placeholder="Возраст"/>
   <input type="text" v-model="newUser.img" placeholder="Вставьте ссылку"/>
 
   <button @click="addUser()">Добавить</button>
 </div>
 
   
 
  
  </div>
 
    <div class="user-list">
       <h3>Список пользователей:</h3>
       <div class="card" v-for="user in $store.state.users" :key="user.id">
         <img class="img" width="100px" :src="user.image"/>
            <h4>Имя: {{ user.name }}</h4>
            <p>Возраст: {{ user.age }}</p>
            <button @click="deleteUser(user.id)">Удалить</button>
            
       </div>
    </div>
    
  
 
 
 </template>
 
 <style scoped>
 .card{
   width: 200px;
     height: 224px;
     background: rgb(170, 168, 168);
     border-radius: 15px;
     margin: 25px;
     padding: 20px;
     text-align: center;
     transition: transform 700ms ease;
     border: 2px solid black;
 }
 
 .card:hover{
   transform: scale(1.1);
 }
 
 .img{
   padding: 10px;
 }
 
  button{
   color: #ffffff;
    background: rgb(0, 0, 0);
    padding: 10px 10px;
    border-radius: 10px;
    border: none;
    transition: transform 800ms ease;
    transition: background 1s ease;
    transition: color 2s ease;
    margin: 15px;
    
 }
 button:hover{
 /* transform: scale(1.1); */
 background: #fff;
 color: #000000;
 }
 
 
 
 .input-form{
   display: flex;
   justify-content: center;
 }
 
 
 .user-list{
   display: flex;
 }
 input{
   height: 10px;
   padding: 10px 15px;
   font-size: 10px;
   border-radius: 10px;
   border: 2px solid black;
   background: white;
   color: #333;
   transition: all 0.3s ease;
   margin: 10px;
 }
 </style>                                                                                                               