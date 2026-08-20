import {RouterProvider} from "react-router-dom";  
import {router} from "../src/app.routes.jsx";
import { AuthProvider } from "./features/auth/auth.context.jsx";


function App() {

  return (
    <>
      <AuthProvider>
        <RouterProvider router={router}/>
      </AuthProvider>
    </>
  )
}

export default App
