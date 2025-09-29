import {useEffect,useState} from "react";
import { Navigate,Outlet ,useLocation} from "react-router-dom"
import Cookies from "js-cookie";
import { useSelector } from "react-redux";
import { RootState } from "../Types/Action";



const ProtectedRoute = () => {

const [isAuthenticated , setisAuthenticated] = useState<boolean | null>(null);
const location = useLocation();

// Get authentication state from Redux
const { isAuthenticated: reduxAuth } = useSelector((state: RootState) => state.user);

  useEffect(() => 
  {
    const token = Cookies.get('AuthToken');
    const authenticated = !!token || reduxAuth;
    console.log("ProtectedRoute check - Token:", !!token, "ReduxAuth:", reduxAuth, "Final:", authenticated);
    setisAuthenticated(authenticated);
  }, [location.pathname, reduxAuth]); 
  
  if(isAuthenticated === null)
  {
    return <div>Loading...</div>
  }

  if(!isAuthenticated)
  {
    console.log("User not authenticated, redirecting to login");
    return <Navigate to="/login" state={{from : location}} replace/>
  }

    return <Outlet /> 
}

export default ProtectedRoute