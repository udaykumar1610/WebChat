export interface User{
   id?: number;
  name: string;
  email: string;
  password?: string;
  confirmPassword?: string;
  number: number;
  gender: string;
  city: string;
  role: 'user' | 'admin';
  token?: string;

}

export interface AuthState{
    user:User | null;
    loading:boolean;
    error:string | null;
      success: string | null;
      token:string|null;
}