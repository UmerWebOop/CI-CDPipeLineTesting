import {
    ALL_Document_REQUEST,
    ALL_Document_SUCCESS,
    ALL_Document_FAIL,
    ALL_DocumentMenuData_REQUEST,
    ALL_DocumentMenuData_SUCCESS,
    ALL_DocumentMenuData_FAIL,
    ALL_CLEAR_ERROR
} from '../Constraints/MenuConstraints'

import { Dispatch } from 'redux';
import { Action } from '../Types/Action';
import axios from 'axios';
import Cookies from 'js-cookie';


interface DocumentMenuData 
{
    tag :string
}


export const getMenuData = () => async (dispatch: Dispatch<Action>) => 
{
    const  token  = Cookies.get('AuthToken');

    if(token == null || token == undefined)
    {
        dispatch({type: ALL_Document_FAIL, payload: "Login failed",});
    }

    const config = {headers: {Authorization: `Bearer ${token}`}}
    try 
    {
        dispatch({ type: ALL_Document_REQUEST });
        const { data } = await axios.get('/api/Documents/allDoc', config);

        dispatch({ type: ALL_Document_SUCCESS, payload: data, });
    } 
    catch (error: any) 
    {
        dispatch({ type: ALL_Document_FAIL, payload: error.response?.data?.message || "Failed to fetch menu data", });
    }
};


export const getDocmentMenuData = ({tag}:DocumentMenuData) => async (dispatch: Dispatch<Action>) => 
{
    const  token  = Cookies.get('AuthToken');

    if(token == null || token == undefined)
    {
        dispatch({type: ALL_Document_FAIL,payload: "Login failed",});
    }

    const config = {headers: {Authorization: `Bearer ${token}`}}
    try 
    {
        dispatch({ type: ALL_DocumentMenuData_REQUEST });
        const { data } = await axios.get(`/api/Documents/selectedDocMenu?tag=${tag}`,config);

        console.log(data)
        dispatch({ type: ALL_DocumentMenuData_SUCCESS, payload: data, });
    } 
    catch (error: any) 
    {
        dispatch({
            type: ALL_DocumentMenuData_FAIL,
            payload: error.response?.data?.message || "Failed to fetch menu data",
        });
    }
};
    

export const clearError = () => (dispatch: Dispatch<Action>) => 
{
    dispatch({ type: ALL_CLEAR_ERROR });
};