import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RegistrarUnaTarea } from './registrar-una-tarea';
import { ReactiveFormsModule } from '@angular/forms';
import { TareasService } from '../tareas-service';
import { HttpClientModule } from '@angular/common/http';



@NgModule({
  declarations: [RegistrarUnaTarea],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: '', component: RegistrarUnaTarea }]),
    ReactiveFormsModule,
    HttpClientModule,
  ],
  providers: [TareasService]
})
export class RegistrarUnaTareaModule { }
