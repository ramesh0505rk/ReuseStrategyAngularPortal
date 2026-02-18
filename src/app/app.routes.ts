import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    {
        path: 'home',
        component: HomeComponent,
        children: [
            { path: '', redirectTo: 'works', pathMatch: 'full' },
            { path: 'works', loadComponent: () => import('./works/works.component').then(m => m.WorksComponent) },
            { path: 'about', loadComponent: () => import('./about/about.component').then(m => m.AboutComponent) },
            { path: 'contact', loadComponent: () => import('./contact/contact.component').then(m => m.ContactComponent) }
        ]
    },
];
