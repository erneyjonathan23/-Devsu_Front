import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout.component';

export const routes: Routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            {
                path: 'clientes',
                loadComponent: () => import('./features/clientes/components/list-clientes/list-clientes.component').then(m => m.ListClientesComponent)
            },
            // Agregar aquí las demás rutas (cuentas, movimientos, reportes)
        ]
    },
    { path: '**', redirectTo: 'clientes' }
];
