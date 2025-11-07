import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Tarea {
  id?: number;
  titulo: string;
  completado?: number;
}

@Injectable({
  providedIn: 'root',
})
export class TareasService {
  private apiUrl = 'http://localhost:3000/tareas';

  constructor(private http: HttpClient) { }

  obtenerTareas(): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(this.apiUrl);
  }

  crearUnaTarea(tarea: Tarea): Observable<Tarea> {
    return this.http.post<Tarea>(this.apiUrl, tarea);
  }

  obtenerUnaTareaPorTitulo(tarea: Tarea): Observable<Tarea> {
    console.log('Servicio obtenerUnaTareaPorTitulo:', tarea);
    const url = `${this.apiUrl}/titulo/${tarea.titulo}`;
    return this.http.get<Tarea>(url);
  }

  obtenerUnaTarea(tarea: Tarea): Observable<Tarea> {
    const url = `${this.apiUrl}/${tarea.id}`;
    return this.http.get<Tarea>(url);
  }

  eliminarUnaTarea(id: Number): Observable<Tarea> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<Tarea>(url);
  }
}
