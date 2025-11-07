import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListarTareas } from './listar-tareas';
import { RouterModule } from '@angular/router';
import { TareasService } from '../tareas-service';
import { HttpClientModule } from '@angular/common/http';



@NgModule({
  declarations: [ListarTareas],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: '', component: ListarTareas }]),
    HttpClientModule,
  ],
  providers: [TareasService]
})
export class ListarTareasModule { }
