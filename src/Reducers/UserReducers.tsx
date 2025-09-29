import { Action, UserState } from '../Types/Action';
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
    ALL_CLEAR_ERROR,
    AFTERREFRESH_USER_LOGDIN_REQUEST,
    AFTERREFRESH_USER_LOGDIN_SUCCESS,
    AFTERREFRESH_USER_LOGDIN_FAIL
} from '../Constraints/UserConstraints'

// import { AuthState, User } from "../Types/UserTypes";

const initialState: UserState = {
    loading: false,
    isAuthenticated: false,
    user: null,
    error: null
}

export const userloginReducer = (state: UserState = initialState, action: Action): UserState => {
  switch (action.type) {
    case ALL_USER_REQUEST:
    case LOGIN_USER_REQUEST:
    case ALL_USERREGISTER_REQUEST:
    case AFTERREFRESH_USER_LOGDIN_REQUEST:
      return {
        ...state,
        loading: true,
        isAuthenticated: false,
        error: null
      };
    case ALL_USER_SUCCESS:
    case LOGIN_USER_SUCCESS:
    case ALL_USERREGISTER_SUCCESS:
    case AFTERREFRESH_USER_LOGDIN_SUCCESS:
      return {
        loading: false,
        isAuthenticated: true,
        user: action.payload,
        error: null
      };
    case LOGOUT_SUCCESS:
      return {
        loading: false,
        isAuthenticated: false,
        user: null,
        error: null
      };
    case ALL_USER_FAIL:
    case ALL_USERREGISTER_FAIL:
    case LOGIN_USER_FAIL:
    case AFTERREFRESH_USER_LOGDIN_FAIL:
      return {
        loading: false,
        isAuthenticated: false,
        user: null,
        error: action.payload
      };
    case LOGOUT_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case ALL_CLEAR_ERROR:
      return {
        ...state,
        error: null
      };
    default:
      return state;
  }
};



// export const studentsReducer = (state = {students:[]},action)=>{
//     switch(action.type){
//         case ALL_STUDENT_CLASS_REQUEST:
//             return{
//                 loading:true,
//                 isAuthenticated:false
//             }
//         case ALL_STUDENT_CLASS_SUCCESS: 
//             return{
//                 ...state,
//                 loading:false,
//                 isAuthenticated:true,
//                 students:action.payload
//             }
//         case ALL_STUDENT_CLASS_FAIL:
//             return{
//                 loading:false,
//                 isAuthenticated:false,
//                 error:action.payload,
//                 students:null
//             }
//         case ALL_CLEAR_ERROR:
//             return{
//                 ...state,
//                 error:null
//             }
//         default :
//             return state
//     }
// } 