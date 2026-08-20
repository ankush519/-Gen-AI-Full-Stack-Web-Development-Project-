import axios from "axios"


const api = axios.create({
    baseURL:"http://localhost:3000",
    withCredentials:true
     /* "withCredentials" iska kamm ha, agr ap axious ka use krke backend pr request bhej rehe ho then apka server ha jo uske pss access rehta hai ki vo cookies me koi bhi data ko read kr skta ha, sath sath data set kr skta ha..
    */
})


export async function register({ username, email, password }) {

    try {

        const response = await api.post('/api/auth/register', {
            username, email, password
        })

        return response.data

    } catch(err){
        
        console.log(err);
        
    }

}


export async function login({email, password}){

    try{

        const response = await api.post('/api/auth/login', {
            email, password
        })

        response.data

    }catch(err){
        console.log(err);
    }
}


export async function logout(){
    try{
        const response = await api.get('/api/auth/logout')
    
        response.data

    }catch(err){
        console.log(err);
        
    }
}


export async function getme(){
    
    try{

        const response = await api.get('/api/auth/get-me')
        response.data

    }catch(err){
        console.log(err);   
    }
} 


// these funx's are used to commuincate with the baakend layers..