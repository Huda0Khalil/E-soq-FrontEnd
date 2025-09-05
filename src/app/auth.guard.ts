import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateFn, Router } from '@angular/router';
import { getUserRoleFromToken } from './auth-utils';
@Injectable({
  providedIn: 'root'
})
// export const authGuard: CanActivateFn = (route, state) => {
//   return true;
// };
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const token = localStorage.getItem('authToken');
    const role = token ? getUserRoleFromToken(token) : null;
    const allowedRoles = route.data['roles'] as string[]; // ['Admin'] or ['Customer']
console.log(route.data['roles']);
    console.log('Role from token:', role);
console.log('Allowed roles for this route:', allowedRoles);
  if (role && allowedRoles.includes(role)) {
    return true;
  
    } else {
      this.router.navigate(['/login']); // Redirect non-admin users to login
      return false;
    }
  }

  // private getRoleFromToken(token: string | null): string | null {debugger
  //   if (!token) return null;

  //   try {
  //     const payload = JSON.parse(atob(token.split('.')[1])); // decode JWT payload
  //     return payload.sub ? payload.sub : null; // assumes roles is an array
  //   } catch (e) {
  //     return null;
  //   }
  // }
}