import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-city-management',
  styleUrl: './city-management.css',
  templateUrl: './city-management.html',
})
export class CityManagement {
  show=true;
  cities=['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];


  toggleShow(){
    this.show=!this.show;
  }

  removeAllCities(){
    this.cities=[];
  }

  deleteCity(city:string){
    this.cities=this.cities.filter(c=>c!==city);
  }
}
