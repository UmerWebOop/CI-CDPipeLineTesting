export interface User {
    id?: string;
    name?: string;
    email?: string;
    // Add more fields if needed
  }
  
  export interface AuthState {
    loading?: boolean;
    isAuthenticated?: boolean;
    user?: User | null;
    error?: string | null;
  }
  