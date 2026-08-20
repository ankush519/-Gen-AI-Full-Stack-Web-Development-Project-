import React,{useState} from 'react'
import '../auth.form.scss'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth} from '../hooks/useAuth'


const Login = () => {

    const{loading, handleLogin} = useAuth()

    const navigate = useNavigate()

    //2-way binding
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");

    const handleSubmit = async(e) => {
        e.preventDefault();
        await handleLogin({email, password})
        navigate('/')
    }

    if(loading){
        return (<main>Loading...</main>)
    }


    return (
        <main>
            <div className="form-container">

                <h1>Login</h1>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input onChange={(e)=>{setemail(e.target.value)}}
                        type="email" id="email" name='email' placeholder='Enter your email' />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input onChange={(e)=>{setpassword(e.target.value)}} 
                        type="password" id="password" name='password' placeholder='Enter your password' />
                    </div>

                    <button className='button primary-button' type='submit'>Login</button>
                </form>

                <p> Don't have an account? <Link to={"/Register"}>Register</Link>
                </p>

            </div>
        </main>
    )
}

export default Login