import React,{useState} from "react";

function App() {
  const [city, setCity] = useState("");
const [weatherData, setWeatherData] = useState(null);
const getWeather = async()=>{
  const url  = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=`
   const response =await fetch(url);
   const data=await response.json();
   console.log(data);
   if (data.cod !== 200) {
    alert("City not found!");
    return;
  }

   setWeatherData(data);
}
  return (
  
    <div className="min-h-screen  flex items-center justify-center bg-pink-200 shadow-lg rounded-xl">
      <div>
        <h1 className="font-serif font-bold text-center mb-10">Weather App </h1>
        <label>Enter City: </label>
        <input className="border border-gray-800 rounded-md mb-5" value={city} onChange={(e)=>setCity(e.target.value)} /><br/>
        <div className="flex items-center justify-center">
        <button className=" hover:bg-pink-400 bg-pink-400 py-2 px-4 rounded content-center mr-7" onClick={getWeather}>Search</button><br/>

        {weatherData && (
  <div>
    <h2>{weatherData.name}</h2>
    <p>Temperature: {weatherData.main.temp}</p>
    <p>Humidity: {weatherData.main.humidity}</p>
  </div>
)}
      </div>
      </div>
    </div>


  );
}

export default App;
