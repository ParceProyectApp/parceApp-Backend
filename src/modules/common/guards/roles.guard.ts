// En tu backend: src/common/guards/roles.guard.ts
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 🚀 EXTRACCIÓN DETALLADA: Busca metadatos combinando el método y la clase contenedora
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    // Si el endpoint no tiene el decorador @Roles, se considera de libre acceso a nivel de roles
    if (!requiredRoles) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // 🕵️‍♂️ LOGS DE DIAGNÓSTICO IMPRESCINDIBLES en la consola del backend:
    console.log('====== DEBUG ROLES GUARD ======');
    console.log('Ruta solicitada:', request.url, 'Método:', request.method);
    console.log('Roles requeridos por el decorador:', requiredRoles);
    console.log('Usuario inyectado por JwtAuthGuard:', user);
    console.log('===============================');

    if (!user || !user.role) {
      console.error('❌ Acceso denegado: No se encontró la propiedad "role" en el usuario.');
      return false;
    }

    // Comparamos el rol en minúsculas exactas
    const hasPermission = requiredRoles.includes(user.role.toLowerCase());
    
    if (!hasPermission) {
      console.warn(`❌ Acceso denegado: El rol "${user.role}" no coincide con los permitidos.`);
    }

    return hasPermission;
  }
}