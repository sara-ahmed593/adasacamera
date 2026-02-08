
import { Routes } from '@angular/router';


export const routes: Routes = [
    
{path: '', loadComponent: () => import('./components/home/home').then(c => c.Home), title: 'home page' },
{path: 'about', loadComponent: () => import('./components/about/about').then(c => c.About), title: 'about page'},
{path: 'blog', loadComponent: () => import('./components/blog/blog').then(c => c.Blog), title: 'blog page'},
{path: 'details', loadComponent: () => import('./components/details/details').then(c => c.Details), title: 'details page'},
{path: '**', loadComponent: () => import('./components/notfound/notfound').then(c => c.Notfound), title: 'page not found'}
];
