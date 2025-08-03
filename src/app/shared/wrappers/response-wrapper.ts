export interface ResponseWrapper<T> {
    pageNumber: number;
    pageSize: number;
    totalItems: number;
    succeeded: boolean;
    message: string | null;
    erros: any;
    data: T;
    httpCode: number;
}
