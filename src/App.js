import React from 'react';
import './App.css';
import { useState } from 'react';
import axios from 'axios';

function App() {

const [city, setCity] = useState("")
const [weather, setWeather] = useState(null)
const [error, setError] = useState(null)

const fetchWeather = async () =>{
  const Api_Key = "d33e50a2d5df04faa3795e49f5d7d144"
  const URL = "https://api.openweathermap.org/data/2.5/weather"
  if(!navigator.onLine){
    setError("مثل اینکه آنلاین نیستی😞")
    return;
  }  

  //

  setError(null)
  try{

    const {data} = await axios.get(URL, {
      params:{
        q: city,
        units: "metric",
        APPID: Api_Key
      }
    })

    setWeather(data)
    setCity("")
  }catch(error){
    setError("شهری رو که دنبالشی رو پیدا نکردم😐")
    setCity("")
    setWeather(null)
  }

}

  return (
    <div className="App">
      <header className="App-header">
        <p className=''>
          هواشناسی
        </p>
        <input type='text' className='block w-full rounded-md border-0 py-1.5 pl-7 pr-20 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" placeholder="0.00' value={city} onChange={(e) => setCity(e.target.value)} onKeyDown={e => e.key === "Enter" ? fetchWeather() : null}  />
        {
          error && (
            <div>
              <p>
                {error}
              </p>
            </div>
          )
        }
        {
          weather && (
            <div>
              <h2>{weather.name}</h2>
              <h3>{weather.sys.country}</h3>
              <h6>{`دما: ${Math.round(weather.main.temp)}`}<sup>&deg;C</sup></h6>
              `<img
                className=''
                style={{ height: "200px", width: "200px" }}
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              />`
            </div>
          )
        }
        
      </header>
    </div>
  );
}

export default App;
