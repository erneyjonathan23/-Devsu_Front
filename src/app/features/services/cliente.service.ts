import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Cliente } from '../models/cliente';
import { ResponseWrapper } from '../../shared/wrappers/response-wrapper';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Cliente`;

  getAll(): Observable<ResponseWrapper<Cliente[]>> {
    return this.http.get<ResponseWrapper<Cliente[]>>(`${this.apiUrl}`);
  }


  getById(id: number): Observable<ResponseWrapper<Cliente>> {
    return this.http.get<ResponseWrapper<Cliente>>(`${this.apiUrl}/${id}`);
  }

  create(cliente: Cliente): Observable<ResponseWrapper<number>> {
    return this.http.post<ResponseWrapper<number>>(this.apiUrl, cliente);
  }

  update(id: number, cliente: Cliente): Observable<ResponseWrapper<number>> {
    return this.http.put<ResponseWrapper<number>>(`${this.apiUrl}/${id}`, cliente);
  }

  delete(id: number): Observable<ResponseWrapper<number>> {
    return this.http.delete<ResponseWrapper<number>>(`${this.apiUrl}/${id}`);
  }
}
