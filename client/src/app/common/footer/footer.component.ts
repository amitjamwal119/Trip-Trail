import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FlightsComponent } from '../../components/flights/flights.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink,FlightsComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {

}
