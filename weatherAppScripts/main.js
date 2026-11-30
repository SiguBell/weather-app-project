import { getCurrentWeather ,findLocation } from "./weatherAPI.js";
import { createListOfLocations } from "./weatherUI.js";     



const searchButton = document.getElementById ('searchBtn');
const cityInput  = document.getElementById ('cityInput');
const hourlyResult = document.getElementById('hourlyResult');
const currentResult = document.getElementById('currentResult');
const locationTeller= document.getElementById("locationTeller");


searchButton.addEventListener ('click', () => {
     if (cityInput.value.trim() === "") {  locationTeller.textContent = "Please enter a city name."; hourlyResult.textContent="";} 
        else {findLocation (cityInput.value.trim())
          .then ( locations=> locationsFound(locations))
          .catch(error => {
          console.error(error);
          locationTeller.textContent = "Unable to retrieve locations. Please try again.";
          hourlyResult.textContent = "";
});
        }})
        



  export function onLocationSelected (location){
            locationTeller.textContent = `Weather In : ${location.name}, ${location.country}`;
            getCurrentWeather(location);
           

            cityInput.value= "";}


export function locationsFound (locations)
{
           if (locations.length === 0) {
                locationTeller.textContent = "City not found.";
                hourlyResult.textContent= "";} 
           else if (locations.length === 1) { 
               locationTeller.textContent = ` Location found:
                ${locations[0].name}, ${location[0].country} `;
                getCurrentWeather(locations[0]); }
           else { locationTeller.textContent = "Multiple locations found. Please select a city.";
                createListOfLocations(locations ,onLocationSelected); }
}
export function errorMessage ()
{ locationTeller.textContent = error.message+ "unable to retrieve location. please try again."
     hourlyResult.textContent = "";
}