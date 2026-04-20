import { Routes } from '@angular/router';


export const routes: Routes = [
    {
        path:'',
      redirectTo:'home',
        pathMatch:'full'
    },
    {
        path:'home',
      
          loadComponent: () =>
      import('./pages/home/home.component').then(m => m.HomeComponent)
    },
      {
        path:'register',
         loadComponent: () =>
      import('./pages/register/register.component').then(m => m.RegisterComponent)
    },
      {
        path:'application',
       loadComponent: () =>
      import('./pages/new-application/new-application.component').then(m => m.NewApplicationComponent)
    },
      {
        path:'list',
         loadComponent: () =>
      import('./pages/application-list/application-list.component').then(m => m.ApplicationListComponent)
    },
 

];
