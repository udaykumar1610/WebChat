import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterOutlet, RouterLinkActive,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  //  token:any=sessionStorage.getItem('token');

   get token(): string | null {
    return sessionStorage.getItem('token');
  }
   

   ngOnInit(){
    // console.log("token",this.token);
   }
  //  console.log(token);

}
