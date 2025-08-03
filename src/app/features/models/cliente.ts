import { TipoGeneral } from "../../shared/models/tipo-general";

export interface Cliente {
    personaId: number;
    nombres: string;
    generoId: number;
    genero: TipoGeneral;
    edad: number;
    identificacion: string;
    direccion: string;
    telefono: string;
    contrasena: string;
    estadoId: number;
    estado: TipoGeneral;
}
