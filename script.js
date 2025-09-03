 
        const apiKey="d8ff2f0aa7dfee90fe16d29aad261b05";
const apiUrl="https://api.weatherstack.com/current?&units=m";
 let weather_description="";
async function checkWeather(city){
    const response=await fetch(apiUrl+`&query=${city}`+`&access_key=${apiKey}`);
//  if(response.status==404){
//         alert("No weather found.");
//         return;
//     }

    var data=await response.json();
    console.log(data);
    weather_description= data.current.weather_descriptions[0];
    document.querySelector(".city").innerHTML=data.location.name;
    document.querySelector(".temp").innerHTML=Math.round(data.current.temperature)+"°C";
    document.querySelector(".speed").innerHTML=data.current.wind_speed+" km/h";
    document.querySelector(".humid").innerHTML=data.current.humidity+"%";
    // alert(weather);

     if(weather_description=="Light rain shower") {
        weatherIcons.src="images/rain.png";
    } else if(weather_description=="Sunny") {
        weatherIcons.src="images/clear.png";
    } else if(weather_description=="Partly Cloudy") {
        weatherIcons.src="images/cloud.png";
    } else if(weather_description=="Snow") {
        weatherIcons.src="images/snow.png";
    } else if(weather_description=="Patchy rain nearby") {
        weatherIcons.src="images/drizzle.png";
    } else {
        weatherIcons.src="images/mist.png";
    }


    document.querySelector(".weather").style.display="flex";
}

const searchBtn=document.querySelector(".search button");
const searchBar=document.querySelector(".search input");
const weatherIcons=document.querySelector(".weather-icon");
//   const weather_description= data.current.weather_descriptions[0];
   

searchBtn.addEventListener("click",function(){
    let city=searchBar.value;
    checkWeather(city);
});

searchBar.addEventListener("keydown", function(event) {
    if (event.key === "Enter") { // Check if Enter key is pressed
      let city=searchBar.value;
      checkWeather(city);
    }
  });


   