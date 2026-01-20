import { Routes } from '@angular/router';
import { About } from './about/about';
import { ContactUs } from './contact-us/contact-us';
import { Home } from './home/home';
import { Login } from './login/login';
import { PageNotFound } from './page-not-found/page-not-found';


export const routes: Routes = [
  {path:'',component:Home},
  {path:'About',component:About},
  {path:'Login',component:Login},
  {path:'ContactUs',component:ContactUs},
  // {path:'profile',component:Profile,data:{name:'Akanksha Vadnekar'}},
  // {path:'user/:id/:name',component:User},
  {path:'**',component:PageNotFound},
  // {path:'admin',component:Admin},
  {path:'admin',loadComponent:()=>import('./admin/admin').then((m)=>m.Admin)}
];