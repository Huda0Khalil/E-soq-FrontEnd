import { jwtDecode } from 'jwt-decode';
export function getUserRoleFromToken(token: string): string | null {
  try {
    const decodedToken: any = jwtDecode(token);
    return decodedToken['role'] || decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || null;
  } catch (error) {
    return null;
  }
}

export function getUserIdFromToken(token: string): string | null {
  try {
    const decodedToken: any = jwtDecode(token);

    return (
      decodedToken['userId'] ||
      decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'] ||
      null
    );
  } catch {
    return null;
  }
}