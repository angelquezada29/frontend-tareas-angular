import { Component, OnInit } from '@angular/core';
import { TareasService } from '../tareas-service';

@Component({
  selector: 'app-listar-tareas',
  standalone: false,
  templateUrl: './listar-tareas.html',
  styleUrl: './listar-tareas.scss',
})
export class ListarTareas implements OnInit {
  listadoDeTareas: any[] = []
  
  constructor(private tareasService: TareasService) {
  }

  ngOnInit(): void {
    this.obtenerListadoDeTareas();
  }

  obtenerListadoDeTareas(): void {
    this.tareasService.obtenerTareas().subscribe((tareas) => {
      this.listadoDeTareas = tareas;
    });
  }
}
