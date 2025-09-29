import {
    ALL_Document_REQUEST,
    ALL_Document_SUCCESS,
    ALL_Document_FAIL,
    ALL_DocumentMenuData_REQUEST,
    ALL_DocumentMenuData_SUCCESS,
    ALL_DocumentMenuData_FAIL,
    ALL_CLEAR_ERROR
} from '../Constraints/MenuConstraints'
import { MenuState,Action,DocumentMenuState } from '../Types/Action';


const initialState: MenuState = {
    loading: false,
    menuData: null,
    error: null
}


const initialStateMenu: DocumentMenuState = {
  loading: false,
  ducumentMenuData: null,
  error: null
}


export const menuReducer = (state: MenuState = initialState, action: Action): MenuState => {
    switch (action.type) {
      case ALL_Document_REQUEST:
      case ALL_DocumentMenuData_REQUEST:
        return {
          ...state,
          loading: true,
          error: null
        };
      case ALL_Document_SUCCESS:
        return {
          loading: false,
          menuData: action.payload,
          error: null
        };
      case ALL_Document_FAIL:
        return {
          loading: false,
          menuData: null,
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


export const getDocumentMenuDataReducer = (state: DocumentMenuState = initialStateMenu, action: Action): DocumentMenuState =>{
  switch(action.type)
  {
    case ALL_DocumentMenuData_REQUEST:
      return({
        ...state,
        loading:true,
        error : null
      })
    case ALL_DocumentMenuData_SUCCESS:
      return({
        loading:false,
        ducumentMenuData:action.payload,
        error:null
      })
    case ALL_DocumentMenuData_FAIL:
      return({
        loading:false,
        ducumentMenuData: null,
        error:null
      })
    case ALL_CLEAR_ERROR:
      return({
        ...state,
        error:null
      })
    default:
    return state
  }
}