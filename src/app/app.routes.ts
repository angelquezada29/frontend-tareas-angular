import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    {
        path: 'tareas/registrar-una-tarea',
        loadChildren: () => import('./registrar-una-tarea/registrar-una-tarea-module').then(m => m.RegistrarUnaTareaModule)
    },
    {
        path: 'home',
        component: Home,
    },
    {
        path: 'tareas/listar-tareas',
        loadChildren: () => import('./listar-tareas/listar-tareas-module').then(m => m.ListarTareasModule)
    },
    {
        path: 'tareas/eliminar-una-tarea',
        loadChildren: () => import('./eliminar-una-tarea/eliminar-una-tarea-module').then(m => m.EliminarUnaTareaModule)
    },
];
