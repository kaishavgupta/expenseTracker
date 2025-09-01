let city=document.querySelector('.weather_city')
let dateTime=document.querySelector('.weather_date_time')
let forecast=document.querySelector('.weather_forecast')
let icon=document.querySelector('.weather_icon')
let temperature=document.querySelector('.weather_temperature')
let minTemp=document.querySelector('.weather_min')
let maxTemp=document.querySelector('.weather_max')
let feelsLike= document.querySelector(".weather_feelsLike");

let Humidity=document.querySelector('.weather_humidity')
let Pressure=document.querySelector('.weather_pressure')
let Wind=document.querySelector('.weather_wind')
let citySearch=document.querySelector('.weather_search')



let currentLocation='lucknow'


regionNames= (code)=>{
    return cityName= new Intl.DisplayNames([code], {type: 'region'}).of(code);
}



function getCurrentTimeFromOffset(offsetInSeconds) {
    // Current UTC time
    const now = new Date();

    // Convert offset seconds to milliseconds
    const offsetMs = offsetInSeconds * 1000;

    // Get UTC time in milliseconds
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);

    // Apply target offset
    const targetTime = new Date(utc + offsetMs);

    // Format options
    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    };

    return targetTime.toLocaleString("en-US", options);
}






const fetchData=async()=>{
    const weatherUrl=`httpsx://api.openweathermap.org/data/2.5/weather?q=${currentLocation }&appid=9abf00aa048fce4754e084f85090cd8c`
    try{
        const res=await fetch(weatherUrl);
        const data = await res.json()

        
        
        const {main,name,weather,sys,wind,timezone}=data
        
        
        
        city.innerHTML=`${name} , ${regionNames(sys.country)}`
        dateTime.innerHTML=`${getCurrentTimeFromOffset(timezone)}`
        forecast.innerHTML=`${weather[0].main}`
        icon.innerHTML=`<img src="http://openweathermap.org/img/wn/${weather[0].icon}@4x.png"/>`
        temperature.innerHTML=`${(main.temp-273.15).toFixed(1)}&#176C`
        maxTemp.innerHTML=`Max: ${(main.temp_max-273.15).toFixed(1)}&#176C`
        minTemp.innerHTML=`min: ${(main.temp_min-273.15).toFixed(1)}&#176C`
        feelsLike.innerHTML=`${(main.feels_like-273.15).toFixed(1)}&#176C`
        Humidity.innerHTML=`${main.humidity}%`
        Wind.innerHTML=`${wind.speed}m/s`
        Pressure.innerHTML=`${main.pressure}mb`
    }

    catch(error){
        console.log(error);
    }
}
document.addEventListener('DOMContentLoaded',fetchData())

citySearch.addEventListener('submit',(e)=>{
    e.preventDefault();
    let cityName=document.querySelector('.city_name').value.trim()
    currentLocation=cityName
    fetchData();
    cityName.value="";
})