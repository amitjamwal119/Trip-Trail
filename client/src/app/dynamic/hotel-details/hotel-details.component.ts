import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-hotel-details',
  standalone: true,
  imports: [],
  templateUrl: './hotel-details.component.html',
  styleUrl: './hotel-details.component.css',
      schemas: [CUSTOM_ELEMENTS_SCHEMA], // <-- Add this line
  
})


export class HotelDetailsComponent {

  // name :null | string="";
  // location:null | string="";
  // description: null | string="";

  constructor(private route: ActivatedRoute) {
  }


  hotel: any = {};

  ngOnInit() {

    this.hotel = JSON.parse(localStorage.getItem("hotel") || "{}");
    // console.log(this.hotel)
    let details : any = [];
    details.push(this.hotel);
    console.log("arrrrrr",details);
    
  }





}
