import { useAuth } from "../hooks/useAuth";
import React from 'react';
import { Navigate } from "react-router";

const Protected = ({children}) => {

    const { loading, user } = useAuth()
    

    if(loading){
        return (
            <main>
                loading..
            </main>
        )
    }

    if(!user){
        return <Navigate to={'/Login'}/>
    } 

    return children;
}

export default Protected;
