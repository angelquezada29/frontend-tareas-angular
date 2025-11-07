import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EliminarUnaTarea } from './eliminar-una-tarea';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { TareasService } from '../tareas-service';
import { ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [EliminarUnaTarea],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: '', component: EliminarUnaTarea }]),
    ReactiveFormsModule,
    HttpClientModule,
  ],
  providers: [TareasService]
})
export class EliminarUnaTareaModule { }
