import { Component } from '@angular/core';
import { TareasService } from '../tareas-service';
import { Router } from '@angular/router';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-eliminar-una-tarea',
  standalone: false,
  templateUrl: './eliminar-una-tarea.html',
  styleUrl: './eliminar-una-tarea.scss',
})
export class EliminarUnaTarea {
  formularioBuscarTarea: FormGroup = new FormGroup({});
  unaTarea: any = {id: 0, titulo: '', completado: 0};

  btnEliminarEstado = true;
  
  constructor(
    private tareasService: TareasService,
    private router: Router,
  ) {
    this.buildFormulario();
  }

  ngOnInit(): void {
  }

  obtenerUnaTarea(): void {
    const tarea = this.formularioBuscarTarea.value;
    this.tareasService.obtenerUnaTareaPorTitulo(tarea).subscribe((tarea) => {
      this.unaTarea = tarea;
      this.btnEliminarEstado = false;
    });
  }

  buildFormulario() {
    this.formularioBuscarTarea = new FormGroup({
      titulo: new FormControl(''),
    });
  }

  restablecerFormulario() {
    this.formularioBuscarTarea.reset();
  }

  cancelarTarea() {
    this.router.navigate(['/tareas/listar-tareas']);
  }

  buscarUnaTarea() {
    
  }

  eliminarUnaTarea() {
    this.tareasService.eliminarUnaTarea(this.unaTarea.id).subscribe(() => {
      this.formularioBuscarTarea.reset();
      this.router.navigate(['/tareas/listar-tareas']);
    });
  }
}
