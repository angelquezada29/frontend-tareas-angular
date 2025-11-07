import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListarTareas } from './listar-tareas';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [ListarTareas],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: '', component: ListarTareas }])
  ]
})
export class ListarTareasModule { }
