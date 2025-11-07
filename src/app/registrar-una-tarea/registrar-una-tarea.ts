import { Component } from '@angular/core';
import { TareasService } from '../tareas-service';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registrar-una-tarea',
  standalone: false,
  templateUrl: './registrar-una-tarea.html',
  styleUrl: './registrar-una-tarea.scss',
})
export class RegistrarUnaTarea {
  // tarea: any = {};
  formularioTarea: FormGroup = new FormGroup({});

  constructor(
    private tareasService: TareasService,
    private router: Router,
  ) {
    this.buildFormulario();
  }

  ngOnInit(): void {
  }

  buildFormulario() {
    this.formularioTarea = new FormGroup({
      titulo: new FormControl('asdfasdfsad'),
    });
  }

  guardarTarea(): void {
    this.tareasService.crearUnaTarea(this.formularioTarea.value).subscribe((respuesta) => {
      console.log('Tarea guardada:', respuesta);
      this.formularioTarea.reset();
      this.router.navigate(['/tareas/listar-tareas']);
    });
  }

  restablecerFormulario() {
    this.formularioTarea.reset();
  }

  cancelarTarea() {
    this.router.navigate(['/tareas/listar-tareas']);
  }
}
