import { Component , CUSTOM_ELEMENTS_SCHEMA} from '@angular/core'; // swiper step 2
import {  RouterOutlet } from '@angular/router';
import { HeaderComponent } from './common/header/header.component';
import { FooterComponent } from './common/footer/footer.component';
// import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,

  imports: [RouterOutlet,HeaderComponent,FooterComponent, CommonModule],  
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  schemas : [CUSTOM_ELEMENTS_SCHEMA], //swiper step2
})
export class AppComponent {
  title = 'client';
}
