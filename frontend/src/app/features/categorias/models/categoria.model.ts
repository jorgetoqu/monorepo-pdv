export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string | null;
  estatusId: number;
  estatusValor: string;
  fechaRegistro: string;
  registroPor: string;
  ultimaModificacion: string | null;
  modificadoPor: string | null;
}

export interface CategoriaRequest {
  nombre: string;
  descripcion?: string;
  estatusId: number;
}
