export interface Usuario {
  id: number;
  username: string;
  nombre: string;
  estatusId: number;
  estatusValor: string;
  roles: string[];
  fechaRegistro: string;
  registroPor: string;
}

export interface UsuarioRequest {
  username: string;
  password?: string;
  nombre: string;
  estatusId: number;
  roles: string[];
}
