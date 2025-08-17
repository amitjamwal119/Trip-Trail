import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { FlightsComponent } from './components/flights/flights.component';
import { HotelsComponent } from './components/hotels/hotels.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { BookingsComponent } from './components/bookings/bookings.component';
import { ContactusComponent } from './contactus/contactus.component';
import { HotelDetailsComponent } from './dynamic/hotel-details/hotel-details.component';
import { FlightDetailsComponent } from './dynamic/flight-details/flight-details.component';

export const routes: Routes = [
    {path:'', component: HomeComponent},
    {path:'hotels', component: HotelsComponent},
    {path: 'hotel-details/:hotel_id/:hotel_name', component: HotelDetailsComponent},
    {path:'flights', component: FlightsComponent},
    {path:'flight-details/:flight_id/:flight_route', component: FlightDetailsComponent},
    {path:'aboutus', component: AboutComponent},
    {path:'contactus', component: ContactusComponent},
    {path:'login', component: LoginComponent},
    {path:'signup', component: SignupComponent},
    {path:'bookings', component: BookingsComponent}
];
