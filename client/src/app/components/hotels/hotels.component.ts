import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-hotels',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './hotels.component.html',
  styleUrl: './hotels.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA], // <-- Add this line

})
export class HotelsComponent {

  hotels = [
    {
      hotel_id: '1',
      hotel_name: 'The Leela Ambience Gurugram',
      hotel_location: 'Gurugram',
      hotel_description: 'Luxurious stay 15 mins from Delhi Airport, next to Ambience Mall, and close to DLF & Aerocity. Comfort and convenience await.',
      img1_url: '../../../assets/hotels-assets/h1/img1h1.png',
      img2_url: '../../../assets/hotels-assets/h1/img2h1.png',
      img3_url: '../../../assets/hotels-assets/h1/img3h1.png',


      hotel_amenities: [
        {
          amenity_category: "General_Facilities",
          amenity_types: ["Free wifi in public areas", "24hrs front-desk", "Elevator/lift", "Lobby lounge", "Luggage storage", "Power backup", "Business center"]
        }
        , {
          amenity_category: "Food & Beverage",
          amenity_types: ["On-site restaurant", "Café/coffee shop", "Bar/lounge", "Complimentary breakfast", "Room service (24-hour or limited)"]
        }
        , {
          amenity_category: "Recreation & Leisure",
          amenity_types: ["Swimming pool (indoor/outdoor)", "Spa & wellness center", "Gym/fitness center", "Sauna/steam room", "Game room", "Kids’ play area"]
        }
        , {
          amenity_category: "Transportation",
          amenity_types: ["Airport shuttle service", "Valet parking", "Car rental service", "Free parking"]
        }
        , {
          amenity_category: "Business/Events",
          amenity_types: ["Conference rooms", "Banquet halls", "Meeting rooms"]
        }
        , {
          amenity_category: "Other Services",
          amenity_types: ["Laundry/dry cleaning", "Concierge service", "Tour desk", "Pet-friendly facilities"]
        }
      ],
      hotel_rooms: [
        {
          room_id: "1",
          room_featuers: [
            {
              feature_category: "Basic-comfort",
              feature_types: ["Air conditioning", "Heating", "Fan", "Blackout curtains", "Soundproof windows"]
            }
            ,
            {
              feature_category: "Food & Drinks",
              feature_types: ["Tea/coffee maker", "Mini-fridge/minibar", "Complimentary bottled water"]
            }
            ,
            {
              feature_category: "Connectivity",
              feature_types: ["Wi-Fi", "Smart TV with streaming apps"]
            }
            ,
            {
              feature_category: "Interiors",
              feature_types: ["Comfortable bedding (king/queen/twin)", "Wardrobe/closet", "Private bathroom"]
            }
            ,
            {
              feature_category: "Extras",
              feature_types: ["Key card access", "Iron/ironing board (on request)"]
            }

          ],
          room_price: "5000",
          room_availability: true
        },
        {
          room_id: "2",
          room_featuers: [
            {
              feature_category: "Basic-comfort",
              feature_types: ["Air conditioning", "Heating", "Fan"]
            }
            ,
            {
              feature_category: "Food & Drinks",
              feature_types: ["Tea/coffee maker", "Mini-fridge/minibar", "Complimentary bottled water"]
            }
            ,
            {
              feature_category: "Connectivity",
              feature_types: ["Wi-Fi", "Smart TV with streaming apps"]
            }
            ,
            {
              feature_category: "Interiors",
              feature_types: ["Comfortable bedding-king", "Wardrobe", "Private bathroom"]
            }
            ,
            {
              feature_category: "Extras",
              feature_types: ["Key card access", "ironing board (on request)"]
            }

          ],
          room_price: "9000",
          room_availability: true
        },
        {
          room_id: "3",
          room_featuers: [
            {
              feature_category: "Basic-comfort",
              feature_types: ["Air conditioning", "Heating", "Fan", "Blackout curtains", "Soundproof windows"]
            }
            ,
            {
              feature_category: "Food & Drinks",
              feature_types: ["Tea/coffee maker", "Mini-fridge/minibar", "Complimentary bottled water"]
            }
            ,
            {
              feature_category: "Connectivity",
              feature_types: ["Wi-Fi", "Smart TV with streaming apps"]
            }
            ,
            {
              feature_category: "Interiors",
              feature_types: ["Comfortable bedding-king", "Wardrobe", "Private bathroom"]
            }
            ,
            {
              feature_category: "Extras",
              feature_types: ["Key card access", "Iron"]
            }

          ],
          room_price: "7000",
          room_availability: true
        },
        {
          room_id: "4",
          room_featuers: [
            {
              feature_category: "Basic-comfort",
              feature_types: ["Air conditioning", "Heating", "Fan", "Blackout curtains", "Soundproof windows"]
            }
            ,
            {
              feature_category: "Food & Drinks",
              feature_types: ["Tea/coffee maker", "Mini-fridge/minibar", "Complimentary bottled water"]
            }
            ,
            {
              feature_category: "Connectivity",
              feature_types: ["Wi-Fi", "Smart TV with streaming apps"]
            }
            ,
            {
              feature_category: "Interiors",
              feature_types: ["Comfortable bedding (king/queen/twin)", "Wardrobe/closet", "Private bathroom"]
            }
            ,
            {
              feature_category: "Extras",
              feature_types: ["Key card access", "Iron/ironing board (on request)"]
            }

          ],
          room_price: "9000",
          room_availability: true
        },
        {
          room_id: "2",
          room_featuers: [
            {
              feature_category: "Basic-comfort",
              feature_types: ["Air conditioning", "Fan", "Blackout curtains"]
            }
            ,
            {
              feature_category: "Food & Drinks",
              feature_types: ["Mini-fridge/minibar", "Complimentary bottled water"]
            }
            ,
            {
              feature_category: "Connectivity",
              feature_types: ["Wi-Fi", "Smart TV with streaming apps"]
            }
            ,
            {
              feature_category: "Interiors",
              feature_types: ["Comfortable bedding-king ", "Wardrobe", "Private bathroom"]
            }
            ,
            {
              feature_category: "Extras",
              feature_types: ["Key card access", "Iron/ironing board (on request)"]
            }

          ],
          room_price: "7000",
          room_availability: true
        },
        {
          room_id: "3",
          room_featuers: [
            {
              feature_category: "Basic-comfort",
              feature_types: ["Heating", "Fan"]
            }
            ,
            {
              feature_category: "Food & Drinks",
              feature_types: ["Tea/coffee maker"]
            }
            ,
            {
              feature_category: "Connectivity",
              feature_types: ["Wi-Fi", "Smart TV with streaming apps"]
            }
            ,
            {
              feature_category: "Interiors",
              feature_types: ["Comfortable bedding-twin", "closet", "Private bathroom"]
            }
            ,
            {
              feature_category: "Extras",
              feature_types: ["Key card access", "Iron/ironing board (on request)"]
            }

          ],
          room_price: "5000",
          room_availability: true
        },
      ]


    },
    {
      hotel_id: '2',
      hotel_name: 'Crown Plaza Lucknow by IHG',
      hotel_location: 'Lucknow',
      hotel_description: 'Luxurious stay 15 mins from Delhi Airport, next to Ambience Mall, and close to DLF & Aerocity. Comfort and convenience await.',
      img1_url: '../../../assets/hotels-assets/h2/h2.png',
      img2_url: '../../../assets/hotels-assets/h2/i2-h2.png',
      img3_url: '../../../assets/hotels-assets/h2/i3-h2.png',
    },
    {
      hotel_id: '3',
      hotel_name: 'Four Seasons Hotel Mumbai',
      hotel_location: 'Mumbai',
      hotel_description: 'Stay more & Save More - inclusive of Breakfast, transfers & Discounts on dining, for 3 nights stay, Sea-Facing Modern Palace.',
      img1_url: '../../../assets/hotels-assets/h3/h3.png',
      img2_url: '../../../assets/hotels-assets/h3/i2h3.png',
      img3_url: '../../../assets/hotels-assets/h3/i3h3.png',
    },
    {
      hotel_id: '4',
      hotel_name: 'The Royal Palace Chennai',
      hotel_location: 'Chennai',
      hotel_description: 'Stay more & Save More - inclusive of Breakfast, transfers & Discounts on dining, for 3 nights stay, Sea-Facing Modern Palace.',
      img1_url: '../../../assets/hotels-assets/h4/h4.png',
      img2_url: '../../../assets/hotels-assets/h4/i2h4.png',
      img3_url: '../../../assets/hotels-assets/h4/i3h4.png',
    },
    {
      hotel_id: '5',
      hotel_name: 'Marriott Executive Apartments',
      hotel_location: 'Navi Mumbai',
      hotel_description: 'Experience a new way to stay in Lucknow. Modern spaces, global cuisine, and warm hospitality, now open to welcome you.',
      img1_url: '../../../assets/hotels-assets/h5/h5.png',
      img2_url: '../../../assets/hotels-assets/h5/i3h5.png',
      img3_url: '../../../assets/hotels-assets/h5/i5h5.png',
    },
  ]





  constructor(private router: Router) { }
  getHotelDetails(hotels: any) {

    this.router.navigate(['/hotel-details', hotels.hotel_id, hotels.hotel_name])
    // , { queryParams: { name: hotels.hotel_name, location: hotels.hotel_location, description: hotels.hotel_description } }
    localStorage.setItem("hotel", JSON.stringify(hotels));

  }


  isVisible = false;

  handleGuestDetails(event: MouseEvent) {
    event.preventDefault()

    this.isVisible = !this.isVisible;
  }



  guestsPerRoom: number = 4;

  totalAdults: number = 1;
  totalChildren: number = 0;

  // disabled : any =false;


  handleAdultDecrement() {
    this.totalAdults--
   
  }



  handleAdultIncrement() {
    this.totalAdults++

   
  }



  handleChildDecrement() {
    this.totalChildren--
   
  }




  handleChildIncrement() {
    this.totalChildren++
  }














}
