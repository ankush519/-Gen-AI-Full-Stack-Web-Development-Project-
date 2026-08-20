import {React,useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth';



const Register = () => {

    const navigate = useNavigate();

    //2-way binding
    const [username, setusername] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");

    const{loading, handleRegister} = useAuth()

    const handleSubmit = async(e) => {
        e.preventDefault();
        await handleRegister({username, email, password})
        navigate('/')
    }

    if(loading){
        return (<main>Loading...</main>)
    }

    return (
        <main>
            <div className="form-container">

                <h1>Register</h1>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input onChange={(e) => { setusername(e.target.value) }}
                            type="text" id="username" name='username' placeholder='Enter your username' />
                    </div>

                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input onChange={(e) => { setemail(e.target.value) }}
                            type="email" id="email" name='email' placeholder='Enter your email' />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input onChange={(e) => { setpassword(e.target.value) }}
                            type="password" id="password" name='password' placeholder='Enter your password' />
                    </div>

                    <button className='button primary-button' type='submit'>Register</button>
                </form>

                <p> Already have an account? <Link to={"/Login"}>Login</Link>
                </p>
            </div>
        </main>
    )
}

export default Register