import './LoginSignUp.css'
import * as yup from 'yup'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSelector, useDispatch } from 'react-redux';
import { getUserLogin, pageUserRefresh,clearError } from '../../../Actions/UserActions';
import { RootState } from '../../../Types/Action';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppDispatch } from '../../../Store/Store';
import { GoogleOAuthProvider ,GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
// import Cookies from 'js-cookie';

interface IFormInput 
{
    email: string,
    password: string,
    remember?: boolean
}

const schema = yup.object({
    email: yup.string().email("Invalid Email").required("Email is required."),
    password: yup.string().min(6, "At least 6 Character").required("Password is required."),
    // remember:yup.boolean()
}).required();

const Login = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    // Get user state from Redux store
    const { loading, isAuthenticated, error } = useSelector((state: RootState) => state.user);

    const { register, handleSubmit, formState: { errors } } = useForm<IFormInput>({
        resolver: yupResolver(schema),
    })

    useEffect(() => {
        dispatch(clearError() as any);
    }, [dispatch]);

    useEffect(() => {
        if (isAuthenticated) 
        {
            navigate('/Dashboard');
        }
    }, [isAuthenticated, navigate]);

    useEffect(() => 
    {
        dispatch(pageUserRefresh()as any)
        
        // Debug: Check if Google Client ID is available
        console.log('Google Client ID:', import.meta.env.VITE_GOOGLECLIENT_ID);
        console.log('Environment variables:', import.meta.env);
        console.log('Current URL:', window.location.origin);
        console.log('Current Protocol:', window.location.protocol);
        console.log('Current Host:', window.location.host);
    }, []);
    


    const submitHandler = async (data: IFormInput) => {
        console.log("Form data", data);
        dispatch(getUserLogin({
            email: data.email,
            password: data.password
        }) as any);
    }

    return (
        <div className="background">
            <div className="login-container">
                <div className="login-sidebar">
                    <h2>Welcome Back!</h2>
                    <p>Sign in to your account to continue your journey with our warehouse management system.</p>
                </div>
                <div className="login-form-section">
                    <h3>Sign In</h3>
                    
                    {/* Display error message if login fails */}
                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit(submitHandler)}>
                        <div className="input-group">
                            <span className="input-group-text">👤</span>
                            <input 
                                type="email" 
                                className="form-control" 
                                placeholder="Enter your email" 
                                {...register("email")}
                                disabled={loading}
                            />
                        </div>
                        {errors.email && (<div className="error-message">{errors.email.message}</div>)}
                        
                        <div className="input-group">
                            <span className="input-group-text">🔒</span>
                            <input 
                                type="password" 
                                className="form-control" 
                                placeholder="Enter your password" 
                                {...register("password")}
                                disabled={loading}
                            />
                        </div>
                        {errors.password && (<div className="error-message">{errors.password.message}</div>)}

                        <div className="form-options">
                            <label className="remember-me">
                                <input type="checkbox" {...register("remember")} disabled={loading} />
                                Remember me
                            </label>
                            <a href="#" className="forgot-password">Forgot Password?</a>
                        </div>
                        
                        <button 
                            type="submit" 
                            className="login-btn" 
                            disabled={loading}
                        >
                            {loading ? 'Signing In...' : 'Sign In'}
                        </button>
                        
                        {/* Test backend connection */}
                        <button 
                            onClick={() => {
                                
                                window.location.href = `https://github.com/login/oauth/authorize?client_id=${import.meta.env.VITE_GITHUBCLIENT_ID}&scope=user&redirect_uri=http://localhost:3000/auth/callback`;
                            }}
                        >
                            Login With GitHub
                        </button>
                        <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLECLIENT_ID || '338331386969-h5grot51rkfka8fss38jnld6s5jbfc31.apps.googleusercontent.com'}>
                            <GoogleLogin
                                onSuccess={credentialResponse => {
                                    const token = credentialResponse.credential;
                                    console.log('Google token received:', token ? 'Token present' : 'No token');
                                    console.log('Current origin:', window.location.origin);
                                    console.log('Google Client ID being used:', import.meta.env.VITE_GOOGLECLIENT_ID || 'Using fallback ID');
                                    
                                    // Send this token to your API
                                    axios.post('/api/Users/authgoogle', 
                                        { idToken: token },
                                        { 
                                            headers: { 'Content-Type': 'application/json' },
                                            timeout: 10000 // 10 second timeout
                                        }
                                    )
                                    .then(res => {
                                        console.log('Google login response:', res.data);
                                        if (res.data.success) {
                                            localStorage.setItem('jwt', res.data.token);
                                            localStorage.setItem('user', JSON.stringify(res.data.user));
                                            console.log('Google login successful:', res.data.user);
                                            // Navigate to dashboard after successful login
                                            navigate('/Dashboard');
                                        } else {
                                            console.error('Login failed:', res.data.message);
                                            alert('Google login failed: ' + res.data.message);
                                        }
                                    })
                                    .catch(error => {
                                        console.error('Google login error:', error);
                                        console.log('Login Failed:', error.response?.data?.message || error.message);
                                        
                                        // Handle specific error cases
                                        if (error.response?.status === 400) {
                                            alert('Invalid Google token. Please try again.');
                                        } else if (error.response?.status === 500) {
                                            alert('Server error. Please try again later.');
                                        } else if (error.code === 'ECONNABORTED') {
                                            alert('Request timeout. Please check your connection.');
                                        } else if (!error.response) {
                                            alert('Network error. Please check if the backend server is running.');
                                        } else {
                                            alert('Login failed: ' + (error.response?.data?.message || error.message));
                                        }
                                    });
                                }}
                                onError={() => {
                                    console.log('Google Login Failed - User cancelled or error occurred');
                                    alert('Google login was cancelled or an error occurred.');
                                }}
                            />
                        </GoogleOAuthProvider>
                    </form>
                    <div className="signup-link">
                        Don't have an account?
                        {/* <a href="#">Sign up here</a> */}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login