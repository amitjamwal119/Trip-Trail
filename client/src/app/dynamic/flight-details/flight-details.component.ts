import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-flight-details',
  standalone: true,
  imports: [],
  templateUrl: './flight-details.component.html',
  styleUrl: './flight-details.component.css',
})
export class FlightDetailsComponent {

  constructor(private route : ActivatedRoute) {  };


 flight : any = {};

 ngOnInit() {
  this.flight = JSON.parse(localStorage.getItem('flight') || '{}');
  console.log(this.flight)
 }


}
