import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-flights',
  standalone: true,
  imports: [CommonModule, RouterOutlet,RouterLink], //, MatFormFieldModule,  MatInputModule,MatDatepickerModule, , ReactiveFormsModule
  // template :`<span class="total-travellers">{{totalTravellers}} Traveller</span>`,
  templateUrl: './flights.component.html',
  styleUrl: './flights.component.css',
  
})






export class FlightsComponent {

 flights = [ 
  {
  flight_id : "1",
  flight_route : "Jaipur to Mumbai",
  flight_date :  "Monday 09 Aug 2025",
  flight_price : "₹3,524"
 },
  {
  flight_id : "2",
  flight_route : "Kolkata to Delhi",
  flight_date :  "Thursday 15 Aug 2025",
  flight_price : "₹3,887"
 },
  {
  flight_id : "3",
  flight_route : "Ahmedabad to Bangalore",
  flight_date :  "Sunday 19 Aug 2025",
  flight_price : "₹4,555"
 },
  {
  flight_id : "4",
  flight_route : "Hyderabad to Goa",
  flight_date :  "Monday 21 Aug 2025",
  flight_price : "₹3,559"
 },
  {
  flight_id : "5",
  flight_route : "Lucknow to Chennai",
  flight_date :  "Friday 25 Aug 2025",
  flight_price : "₹5,957"
 },
  {
  flight_id : "6",
  flight_route : "Surat to Pune",
  flight_date :  "Sunday 28 Aug 2025",
  flight_price : "₹3,557"
 }
 ]



constructor(private router : Router) { }

 getFlightDetails(flights: any) {
  this.router.navigate(['/flight-details', flights.flight_id, flights.flight_route]);
  localStorage.setItem("flight",JSON.stringify(flights));
 }











  isVisible: boolean = false;

  handlePassengers(event: MouseEvent) {
    // console.log("you clicked button function gets called");
    // console.log("event type", event.type);


    this.isVisible = !this.isVisible;
    // if (this.isVisible == false) {
    //   this.isVisible = true;
    // } else {
    //   this.isVisible = false;
    // }
  }

  totalAdults: number = 1;

  totalChildren: number = 0;

  totalInfants: number = 0;

  totalTravellers: number = 1;

  travellers: string = "traveller";


  handleAdultDecrement() {
    if (this.totalAdults == 1) {
      alert("Minimum 1 passenger required")
    }

    else {
      this.totalAdults--
      this.totalTravellers = this.totalAdults + this.totalChildren + this.totalInfants;
      this.travellers = "travellers";
      if (this.totalTravellers == 1) {
        this.travellers = "traveller"
      }
    }
  }


  handleAdultIncrement() {
    if (this.totalAdults >= 9) {
      alert("only 9 passengers are allowed")
      console.log(this.totalAdults)
    }
    else if (this.totalTravellers >= 9) {
      alert("Only 9 passengers allowed")

    }

    else {

      this.totalAdults++
      this.totalTravellers = this.totalAdults + this.totalChildren + this.totalInfants;
      this.travellers = "travellers";
      if (this.totalTravellers == 1) {
        this.travellers = "traveller"
      }
    }

  }



  handleChildDecrement() {
    if (this.totalChildren == 0) {
      alert("Enter valid passengers")
    }

    else {
      this.totalChildren--
      this.totalTravellers = this.totalAdults + this.totalChildren + this.totalInfants;
      this.travellers = "travellers";
      if (this.totalTravellers == 1) {
        this.travellers = "traveller"
      }


    }
  }


  handleChildIncrement() {
    if (this.totalChildren == 8) {
      alert("Only 9 passengers allowed")
    }
    else if (this.totalTravellers >= 9) {
      alert("Only 9 passengers allowed")

    }
    else {

      this.totalChildren++
      this.totalTravellers = this.totalAdults + this.totalChildren + this.totalInfants;
      this.travellers = "travellers";
      if (this.totalTravellers == 1) {
        this.travellers = "traveller"
      }
    }
  }


  handleInfantsDecrement() {
    if (this.totalInfants == 0) {
      alert("Enter valid passengers")
    }
    else {

      this.totalInfants--
      this.totalTravellers = this.totalAdults + this.totalChildren + this.totalInfants;
      this.travellers = "travellers";
      if (this.totalTravellers == 1) {
        this.travellers = "traveller"
      }

    }
  }


  handleInfantsIncrement() {
    if (this.totalInfants >= this.totalAdults) {
      alert("Infants can't travel more than Adults")
    }
    else if (this.totalTravellers >= 9) {
      alert("Only 9 passengers allowed")

    }
    else {

      this.totalInfants++
      this.totalTravellers = this.totalAdults + this.totalChildren + this.totalInfants;
      this.travellers = "travellers";
      if (this.totalTravellers == 1) {
        this.travellers = "traveller"
      }


    }
  }

  // if (this.totalTravellers > 1) {
  //     this.travellers:string = "travellers"
  //   }



}


// console.log(totalTravellers);
