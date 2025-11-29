import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-user-nav',
  imports: [RouterLink,RouterLinkActive,RouterOutlet],
  templateUrl: './user-nav.component.html',
  styleUrl: './user-nav.component.css'
})
export class UserNavComponent {

  constructor(private authService:AuthService,private router:Router){}

  logout(){
    this.authService.logout();
    this.router.navigate(['login'])
  }

}
