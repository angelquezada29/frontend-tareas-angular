import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RegistrarUnaTarea } from './registrar-una-tarea';



@NgModule({
  declarations: [RegistrarUnaTarea],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: '', component: RegistrarUnaTarea }])
  ]
})
export class RegistrarUnaTareaModule { }
