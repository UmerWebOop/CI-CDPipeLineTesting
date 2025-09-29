export interface Action {
    type: string;
    payload?: any;
}

export interface UserState {
    loading: boolean;
    isAuthenticated: boolean;
    user: any | null;
    error: string | null;
}

export interface MenuState {
    loading: boolean;
    menuData: any | null;
    error: string | null;
}

export interface DocumentMenuState {
    loading: boolean,
    ducumentMenuData: any | null,
    error:string | null
  }
  



export interface RootState {
    user: UserState;
    menu: MenuState;
    documentMenu:DocumentMenuState
}




export default Action;