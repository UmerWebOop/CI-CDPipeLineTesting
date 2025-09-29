import {
    ALL_USER_REQUEST,
    ALL_USER_SUCCESS,
    ALL_USER_FAIL,
    ALL_USERREGISTER_REQUEST,
    ALL_USERREGISTER_SUCCESS,
    ALL_USERREGISTER_FAIL,
    LOGIN_USER_REQUEST,
    LOGIN_USER_SUCCESS,
    LOGIN_USER_FAIL,
    LOGOUT_SUCCESS,
    LOGOUT_FAIL,
    AFTERREFRESH_USER_LOGDIN_REQUEST,
    AFTERREFRESH_USER_LOGDIN_SUCCESS,
    AFTERREFRESH_USER_LOGDIN_FAIL,
    ALL_CLEAR_ERROR
} from '../Constraints/UserConstraints'
import { Dispatch } from 'redux';
import { Action } from '../Types/Action';
import axios from 'axios';
import Cookies from 'js-cookie';

interface LoginParameters {
    email: string;
    password: string;
}

interface RegisterParameters {
    name: string;
    email: string;
    password: string;
}


    export const pageUserRefresh = () => async (dispatch: Dispatch<Action>) => {
        try {
            dispatch({ type: AFTERREFRESH_USER_LOGDIN_REQUEST });
            const  token  = Cookies.get('AuthToken');

            if(token == null || token == undefined)
            {
                dispatch({
                    type: AFTERREFRESH_USER_LOGDIN_FAIL,
                    payload: "Login failed",
                });
            }
            
            const config = {
                headers: {
                  Authorization: `Bearer ${token}` // ✅ This is the correct way
                }
              };
              
            const {data} = await axios.get('api/Users/verifyLogin',config)

            dispatch({
                type: AFTERREFRESH_USER_LOGDIN_SUCCESS,
                payload: data,
            });
            
        } catch (error: any) {
            dispatch({
                type: AFTERREFRESH_USER_LOGDIN_FAIL,
                payload: "Login failed",
            });
        }
    };



export const getUserLogin = ({email, password}: LoginParameters) => async (dispatch: Dispatch<Action>) => {
    const config = {headers: {"Content-Type": "application/json"}}
    console.log(email, password)
    try {
        dispatch({ type: ALL_USER_REQUEST });
        const { data } = await axios.post('/api/Users/login', { Email: email, Password: password }, config);
        dispatch({
            type: ALL_USER_SUCCESS,
            payload: data.user,
        });
    } catch (error: any) {
        dispatch({
            type: ALL_USER_FAIL,
            payload: error.response?.data?.message || "Login failed",
        });
    }
};

export const userRegistration = ({name, email, password}: RegisterParameters) => async (dispatch: Dispatch<Action>) => {
    const config = {headers: {"Content-Type": "application/json"}}
    console.log(name, email, password)
    try {
        dispatch({ type: ALL_USERREGISTER_REQUEST });
        const { data } = await axios.post(`/api/Users/register`, {name, email, password}, config)
        dispatch({
            type: ALL_USERREGISTER_SUCCESS,
            payload: data.user,
        });
    } catch (error: any) {
        dispatch({
            type: ALL_USERREGISTER_FAIL,
            payload: error.response?.data?.message || "Registration failed",
        });
    }
};

export const getUserLoggedIn = () => async (dispatch: Dispatch<Action>) => {
    try {
        dispatch({ type: LOGIN_USER_REQUEST });
        const { data } = await axios.get(`/api/Users/me`)
        dispatch({
            type: LOGIN_USER_SUCCESS,
            payload: data.user,
        });
    } catch (error: any) {
        dispatch({
            type: LOGIN_USER_FAIL,
            payload: error.response?.data?.message || "Failed to get user details",
        });
    }
};

export const logoutUser = () => async (dispatch: Dispatch<Action>) => {
    try {
        await axios.get(`/api/Users/logout`);
        dispatch({
            type: LOGOUT_SUCCESS,
        });
    } catch (error: any) {
        dispatch({
            type: LOGOUT_FAIL,
            payload: error.response?.data?.message || "Logout failed",
        });
    }
};

export const clearError = () => (dispatch: Dispatch<Action>) => {
    dispatch({ type: ALL_CLEAR_ERROR });
};
  