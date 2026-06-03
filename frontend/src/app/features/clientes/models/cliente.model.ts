export interface Cliente {
  id: number;
  nombre: string;
  telefono: string | null;
  esMostrador: boolean;
  estatusId: number;
  estatusValor: string;
  fechaRegistro: string;
  registroPor: string;
  ultimaModificacion: string | null;
  modificadoPor: string | null;
}

export interface ClienteRequest {
  nombre: string;
  telefono?: string;
  estatusId: number;
}
