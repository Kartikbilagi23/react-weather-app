import { useState } from 'react'
import Searchbar from "./components/Searchbar"
import Wheathercard from "./components/Wheathercard"
import "./App.css"
function App() {
  const [error,setError]=useState("");
  const [wheather, setwheather] = useState(null);
  const fetchwhether=async (city) => {
    try {
      setError("");
      const res=await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=9512978afd5e5d0a6d066a457eab4710`
      )
      const data=await res.json();
      if (data.cod=="404") {
        setError("City not found")
        setwheather(NULL);
      }
      else{
        setwheather(data);
      }
    } catch (error) {
      setError("Something went wrong,try again later")
    }
  }
  // const condition=wheather?.wheather?.[0]?.main||"Default"
  return (
    <>
      <div className='app'>
        <h1> Weather App</h1>
        <Searchbar onSearch={fetchwhether}/>
        {error &&<p className='error'>{error}</p>}
        {wheather&&<Wheathercard wheather={wheather}/>}
      </div>
    </>
  )
}
export default App
