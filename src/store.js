import Vuex from 'vuex';


export default new Vuex.Store({
    state: {
        users: [{id: 1, name: "Максим", age: 23, image: "https://images.icon-icons.com/3081/PNG_WM/256/detective_avatar_man_person_investigation_icon_191300.png"}]
    },

    mutations: {
        ADD_USER(state, user){
            state.users.push(user)
        },
        DELETE_USER(state, userId){
            state.users = state.users.filter((user) => user.id !== userId );
        },
    },

    actions: {
        addUser({commit} , userData){
            commit('ADD_USER', {
                id: Date.now(),
                name: userData.name,
                age: userData.age,
            })
        },

        deleteUser({commit}, userId){
            commit('DELETE_USER', userId)
        }
    },
});
