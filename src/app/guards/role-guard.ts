// role-guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export function roleGuard(allowedRoles: string[]): CanActivateFn {
  return (route, state) => {
    const router = inject(Router);
    const userStr = localStorage.getItem('user');

    if (!userStr) {
      console.warn('⚠️ No hay usuario en localStorage');
      router.navigate(['/login']);
      return false;
    }

    let user: any;
    try {
      user = JSON.parse(userStr);
    } catch {
      console.error('⚠️ user en localStorage no es JSON válido:', userStr);
      router.navigate(['/login']);
      return false;
    }

    if (!user?.role) {
      console.warn('⚠️ Usuario sin rol definido');
      router.navigate(['/login']);
      return false;
    }

    // ✅ Chequeo de roles
    if (allowedRoles.includes(user.role)) {
      return true;
    }

    console.warn(`🚫 Acceso denegado para rol: ${user.role}`);
    router.navigate(['/dashboard']);
    return false;
  };
}
