import { Component } from '@angular/core';
import { HeaderComponent } from "./header/header.component";
import { NavbarComponent } from "./navbars/navbar/navbar.component";
import { LoaderComponent } from "./loader/loader.component";
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [HeaderComponent, NavbarComponent, LoaderComponent,CommonModule,LoaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  isLoading=true;

  ngOnInit(){
    setTimeout(()=>{
      this.isLoading=false;
    },3000)
  }
 
}
