document.addEventListener('DOMContentLoaded',()=>{
    const cityInput = document.getElementById('city-input');
    const getWeather = document.getElementById('get-weather-btn');
    const weatherInfo = document.getElementById('weather-info');
    const cityNameDisplay = document.getElementById('city-name');
    const temperatureDisplay = document.getElementById('temperature');
    const descriptionDisplay = document.getElementById('description');
    const errorDisplay = document.getElementById('error-message');
    const API_KEY = "65f9061362bdab922de5a363765ec571";


    getWeather.addEventListener('click', async()=>{
       let city =  cityInput.value.trim()
        if(!city)return;

        //it may throwe an error 
        // server /database is always take time

        try{
            const weatherData = await fetchWeatherData(city)
            DisplayWeatherData(weatherData);
        }catch(error){
            showError()
        }

    })

    async function fetchWeatherData(city){
        const url = `http://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
        const response = await fetch(url);
        console.log(typeof response);
        console.log("RESPONSE : ",response);

        if(!response.ok){
            throw new Error("City not found");
        }
        const data = await response.json();
        return data;
        
    }

    function DisplayWeatherData(data){
        //Display weather data

        const {name, main, weather} = data;
        cityNameDisplay.textContent = name;
        temperatureDisplay.textContent = `Temperature : ${main.temp}`;
        descriptionDisplay.textContent = `Weather : ${weather[0].description}`;


        weatherInfo.classList.remove('hidden');
        errorDisplay.classList.add('hidden');

       
    }


    function showError(){
        weatherInfo.classList.add('hidden');
        errorDisplay.classList.remove();
    }


})