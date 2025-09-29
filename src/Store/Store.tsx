import {createStore,combineReducers,applyMiddleware} from 'redux'
import { thunk } from 'redux-thunk'
import { userloginReducer } from '../Reducers/UserReducers'
import { menuReducer } from '../Reducers/MenuReducers'
import { getDocumentMenuDataReducer } from '../Reducers/MenuReducers'

const reducer = combineReducers({
    user: userloginReducer,
    menu: menuReducer,
    documentMenu:getDocumentMenuDataReducer
})

const initialstate = {
    user: {
        loading: false,
        isAuthenticated: false,
        user: null,
        error: null
    },
    menu :{
        loading: false,
        menuData: null,
        error: null
    },
    documentMenu: {
        loading: false,
        ducumentMenuData: null,
        error: null
    }
}

const middleware = [thunk]

const store = createStore(
    reducer,
    initialstate,
    applyMiddleware(...middleware)
)

export type AppDispatch = typeof store.dispatch
export default store