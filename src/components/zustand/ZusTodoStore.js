import {create} from 'zustand'

export const ZusTodoStore = create((set) => ({
    users:[],
    loading: false,
    error: null,

    fetchUsers: async () => {
        set({loading:true})
        try{
            const res = await fetch('https://jsonplaceholder.typicode.com/users')
            const data = await res.json()
            set({users:data, loading:false})
        } catch (err) {
            set({error:err.message, loading:false})
        }
    } 
    
   
}))

