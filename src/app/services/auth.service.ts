import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment'; 
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { getUserIdFromToken } from '../auth-utils';
import { response } from 'express';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private url = environment.endpoints.userService;
  constructor( private http: HttpClient) {}
    login(data : any){debugger
      console.log("data: ");
      console.log(data); 
      const formData = new FormData();
      formData.append('username', data.Username);
      formData.append('password', data.Password);
      return this.http.post<any>(`${this.url}/login`, formData).pipe(tap(res => {
        var userId = getUserIdFromToken(res.token);
      localStorage.setItem('userId', userId? userId : '');
      this.getUserInfo(userId? userId : '').subscribe({
        next: (res) => {
          console.log('User info:', res);
          localStorage.setItem('userName', res.userName);
        },
        error: (err) => {
          console.error('Failed to fetch user info', err);
        }
      });
    }));
    }
    register(data : any){debugger
      const formData = new FormData();
      formData.append('fullName', data.fullName);
      formData.append('address', data.address);
      formData.append('email', data.email);
      formData.append('phoneNumber', data.phoneNumber);
      formData.append('userName', data.Username);
      formData.append('role', data.role);
      formData.append('password', data.Password);
      return this.http.post<any>(`${this.url}/register`, formData, { responseType: 'text' as 'json' });
    }
    getUserInfo(id:string){
      return this.http.get<any>(`${this.url}/${id}`, { responseType: 'json' });
    }
    logOut(token: string): Observable<any>{      
      var headers = {
        'Authorization': `Bearer ${token}`
      };
      return this.http.post<any>(`${this.url}/logout`,{}, { headers, responseType: 'text'as 'json' });
      
    }
}
