import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./pages/home.page/home.page')
                .then(m => m.HomePage)
    },
    {
        path: 'search',
        loadComponent: () =>
            import('./pages/prop-search.page/prop-search.page')
                .then(m => m.PropSearchPage)
    },
    {
        path: 'register',
        loadComponent: () =>
            import('./pages/prop-register.page/prop-register.page')
                .then(m => m.PropRegisterPage)
    },
];
