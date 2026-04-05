import React, {useState} from 'react'
import './App.css'


function App() {
      const [weather, setWeather] = useState(null);
      const [city, setCity] = useState("");

      function checkWeather() {
      fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=b24cefd7cd2094a835b5c519f0df98eb&units=metric`)
      .then(response => response.json())
      .then(data => setWeather(data))
      .catch(err => console.log("Error Occured", err))
      }
                  
  return (
      <div>
        
        <nav className='bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animated-gradient-slow shadow-lg top-0 p-4 m-3 flex justify-between items-center rounded-xl'>
          <h1 className='font-bold text-2xl text-white'>WEATHER CHECK</h1>

          <div className='flex items-center gap-4'>
            <input className='p-2 rounded-lg outline-none text-black' value={city} onChange={(e) => setCity(e.target.value)} placeholder='Enter city'/>
            <button className='bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600' onClick={checkWeather}>Search</button>
          </div>
        </nav>
        
        
        {weather && weather.main &&(
          <div className="float">
            <div className='flex justify-center mt-10'>
              <div className='bg-gradient-to-r from-indigo-300 via-purple-200 to-pink-300  shadow-xl rounded-2xl p-6 w-80 text-center animated-gradient-fast transition-all duration-500 hover:scale-105 hover:shadow-pink-300/50'>
                 <h2 className='text-2xl font-bold mb-2'>{weather.name}, {weather.sys.country}</h2>
                 <p className='text-2xl font-bold text-gray-700'><i className="fa-solid fa-temperature-high"></i>Temperature : {weather.main.temp}°C</p>
               <div className='mt-4 text-xl text-gray-700 font-semibold'>
                  <p className='m-5'><i className="fa-solid fa-droplet"></i>Humidity : {weather.main.humidity}%</p>
                  <p><i className="fa-solid fa-wind"></i> Wind : {weather.wind.speed}m/s</p>
               </div>
              </div>
            </div>
          </div>  
        )}

      </div>
  )
}

export default App
