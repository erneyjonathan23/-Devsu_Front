export interface TipoGeneral {
    tipoGeneralId: number;
    tipoCategoriaId: number;
    codigo: string;
    descripcion: string;
    tipoCategoria?: TipoCategoria;  // Referencia opcional a TipoCategoria
}

export interface TipoCategoria {
    tipoCategoriaId: number;
    nombre: string;
}
