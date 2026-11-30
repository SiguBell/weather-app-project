import { getMostFrequentWeatherCode , getWeatherCodeDescription } from "./weatherCode.js";



export function findLocation(city)
 {
    return fetch (`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}` )
        .then(response =>{if (!response.ok) {throw new Error("HTTP error:" + response.status)}
            return response.json() ;})
      
        
        .then(result => 
        { return result.results ??[];
         }) 

      
}

export function getCurrentWeather(selectedLocation)
{
   
    return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${selectedLocation.latitude}&longitude=${selectedLocation.longitude}&timezone=auto&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,cloud_cover,wind_speed_10m,wind_direction_10m,weather_code`)
    .then(response => {if (!response.ok){throw new Error("HTTP error:" + response.status)} return response.json()})
    .then(data => {
        
        console.log(data);
        currentResult.textContent = `
       Time: ${data.current.time} \n
        Temperature: ${data.current.temperature_2m}°C \n
        Relative Humidity: ${data.current.relative_humidity_2m}% \n
        Apparent Temperature: ${data.current.apparent_temperature}°C \n
        Is Day: ${data.current.is_day} \n
        Precipitation: ${data.current.precipitation} mm \n
        Rain: ${data.current.rain} mm \n
        Cloud Cover: ${data.current.cloud_cover}% \n
        Wind Speed: ${data.current.wind_speed_10m} km/h \n
        Wind Direction: ${data.current.wind_direction_10m}° \n
        Weather Code: ${data.current.weather_code} \n`;
        return data.current.time;
        
    })
    .then(currentTime => {return hourlyWeatherForecast(selectedLocation, currentTime);})
    .then(hourlyForecast => {
            hourlyResult.textContent = `Hourly Forecast for the next 12 hours:\n${hourlyForecast}`;
        })
        .catch(error => {
    console.error(error);
   throw error;
});
       
}

export function hourlyWeatherForecast(selectedLocation, currentTime)
{
    
    return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${selectedLocation.latitude}&longitude=${selectedLocation.longitude}&timezone=auto&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,cloud_cover,wind_speed_10m,wind_direction_10m,weather_code`)
    .then(response => {if (!response.ok){throw new Error("HTTP error:" + response.status)} return response.json()})
    .then(data => {
        console.log("HOURLY DATA:", data);
         let forecastText = "";
             const currentHourIndex= data.hourly.time.findIndex(time =>
             time === currentTime.slice(0, 13) + ":00");

            if (currentHourIndex === -1) {
        throw new Error("Unable to find the matching hourly forecast.");}
         
         const weatherCodes = data.hourly.weather_code.slice(currentHourIndex, currentHourIndex + 12); 
        const forecastTimes = data.hourly.time.slice(currentHourIndex, currentHourIndex + 12)
         const hourlyDetails = forecastTimes.map(
            (forecastTimes, index)=>{
                const weatherCode =weatherCodes[index];
                 return `At ${forecastTimes.slice(11, 16)} : ${getWeatherCodeDescription(weatherCode)} \n`})
   forecastText = `        
        Weather Summary: ${ getWeatherCodeDescription(getMostFrequentWeatherCode(weatherCodes)) }
        \n ${hourlyDetails.join("\n")} `
        ;
              
        console.log("Current time:", currentTime);
        console.log("Current hour index:", currentHourIndex);
        console.log("Matching hourly time:", data.hourly.time[currentHourIndex]);
         return forecastText;
     })   
    } 