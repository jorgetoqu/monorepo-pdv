export interface Proveedor {
  folio: string;
  nombreComercial: string;
  razonSocial: string | null;
  telefono: string | null;
  email: string | null;
  contactoPrincipal: string | null;
  direccion: string | null;
  estatusId: number;
  estatusValor: string;
  fechaRegistro: string;
  registroPor: string;
  ultimaModificacion: string | null;
  modificadoPor: string | null;
}

export interface ProveedorRequest {
  nombreComercial: string;
  razonSocial?: string;
  telefono?: string;
  email?: string;
  contactoPrincipal?: string;
  direccion?: string;
  estatusId: number;
}
