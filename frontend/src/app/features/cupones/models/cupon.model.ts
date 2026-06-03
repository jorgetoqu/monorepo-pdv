export type CuponTipo = 'PORCENTAJE' | 'FIJO';

export interface Cupon {
  id: number;
  codigo: string;
  tipo: CuponTipo;
  valor: number;
  fechaInicio: string;
  fechaFin: string;
  usosMaximos: number | null;
  usosActuales: number;
  estatusId: number;
  estatusValor: string;
  fechaRegistro: string;
  registroPor: string;
}

export interface CuponRequest {
  codigo: string;
  tipo: CuponTipo;
  valor: number;
  fechaInicio: string;
  fechaFin: string;
  usosMaximos?: number;
  estatusId: number;
}

export interface CuponValidarResponse {
  codigo: string;
  descuento: number;
  mensaje: string;
}
