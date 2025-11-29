// import { Injectable } from '@angular/core';
// // import {baseUrl} from '../../config/urls';
// import { baseUrl } from '../../config/urls'
// import { Observable } from 'rxjs';
// import { HttpClient } from '@angular/common/http';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private apiUrl=`${baseUrl}/auth`

//   constructor(private http:HttpClient) { }

//   login(data:any):Observable<any>{
//       return this.http.post(`${this.apiUrl}/auth/login`,data);
//   }

//   register(data:any):Observable<any>{
//     return this.http.post(`${this.apiUrl}/auth/register`,data);
//   }

// }


import { Injectable } from '@angular/core';
import { baseUrl } from '../../config/urls';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${baseUrl}/auth`;

  constructor(private http: HttpClient) {}

  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, data);
  }

  register(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, data);
  }

  logout(){
    sessionStorage.clear();
  }
  isAuthenticates():boolean{
    const token=sessionStorage.getItem('token');
    return token?true:false;
  }

  profileEdit(id:number,data:any):Observable<any>{
    console.log("id",id)
    return this.http.put(`${this.apiUrl}/profile-edit/${id}`,data);
  }

  getUserData(id:number):Observable<any>{
    return this.http.get(`${this.apiUrl}/data/${id}`);
  }

}
