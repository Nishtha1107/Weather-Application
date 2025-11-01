let apiKey = "fa723bde35e2d721716470955d0a2808";
let weatherBtn = document.querySelector("#weather-btn");
let weatherData = document.querySelector(".weather-data")

const getWeather = async () =>{
    let cityName = document.querySelector("#cityName").value.trim();
    if(cityName ===""){
        weatherData.innerHTML = `<p>Please Enter a valid city Name</p>`
        return
    }

   const api = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
    
   try{
     let response =  await fetch(api);
    // console.log(response);

     if(!response.ok){
        weatherData.innerHTML = `<p>City not Found</p>`;
        return
     }

     let data =await response.json()
     //console.log(data);

     weatherData.innerHTML =`
     <h2>${data.name},${data.sys.country}</h2>
     <p>Tempreture: ${data.main.temp}°C</p>
     <p>Wind speed:${data.wind.speed} m/s </p>
     <p>Weather Description: ${data.weather[0].description}</P>`;



   } catch (error) {
    console.log(error,"Something went wrong");
   }
   
};

weatherBtn.addEventListener("click", getWeather);
   
