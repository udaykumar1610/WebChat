import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { RegistrationComponent } from './registration/registration.component';
import { UserNavComponent } from './navbars/user-nav/user-nav.component';
import { AdminNavComponent } from './navbars/admin-nav/admin-nav.component';
import { ChatWindowComponent } from './chat/chat-window/chat-window.component';
import { ChatPagesComponent } from './chat/chat-pages/chat-pages.component';

export const routes: Routes = [
    {path:'home',component:HomeComponent},
    {path:'login',component:LoginComponent},
    {path:'register',component:RegistrationComponent},
    {path: 'user',component: UserNavComponent,children: [
    { path: '', redirectTo: 'pages', pathMatch: 'full'
    },
    {path: 'conversation',component: ChatWindowComponent},
    {path:'pages',component:ChatPagesComponent}
  ]
},

    {path:'admin',component:AdminNavComponent},
];
