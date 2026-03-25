import React from 'react'
import axios from 'axios';

export default function Weather() {
    const [city, setCity] = React.useState();
    const [weather, setWeather] = React.useState(null);
    const handleCityChange = (event) => {
        setCity(event.target.value);
    }
    const fetchWeather = async ()=> {
        try {
            const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${'0bb72392fda8beaebb2229e5eaa3ebab'}`);
            console.log(response);
            setWeather(response);
        } catch (error) {
            console.log("Error fetching weather data: ", error);
        }
    }
    const handleClick = () => {       
        fetchWeather();
    }
  return (
    <div className='weather-container'>
        <input type="text" placeholder='Enter the city name: ' value={city} onChange={handleCityChange}/>
        <button onClick={handleClick}>Get Weather</button>
        {weather && ( <>    
            <div className='weather-info'>
                <h3>Weather in {weather.data.name}</h3>
                <p>Temperature: {(weather.data.main.temp - 273.15).toFixed(2)} °C</p>
                <p>Weather: {weather.data.weather[0].description}</p>
            </div>
            </>
        )}
    </div>
  )
}
    