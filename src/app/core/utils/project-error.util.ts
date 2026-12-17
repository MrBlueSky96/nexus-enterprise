import { HttpErrorResponse } from '@angular/common/http';

export function getProjectErrorMessage(error: HttpErrorResponse): string {
  switch (error.status) {
    case 0:
      return 'No se pudo conectar con el servidor.';

    case 400:
      return 'Los datos enviados no son válidos.';

    case 401:
      return 'Debes iniciar sesión.';

    case 403:
      return 'No tienes permiso para realizar esta operación.';

    case 404:
      return 'El proyecto solicitado no existe.';

    case 500:
      return 'Se ha producido un error interno del servidor.';

    default:
      return 'Ha ocurrido un error inesperado.';
  }
}
