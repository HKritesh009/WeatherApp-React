import Searchbox from './Searchbox'
import Card from './Card';
import { useState } from 'react';
export default function WeatherAPP() {


  let [Datagot, setDatagot] = useState(false);
  let [data, setdata] = useState({ cityname: "", temprature: "", condi: "", state: "", country: "" });


  let APIhandler = async (inp) => {
    let city = inp.trim();
    if (!city) {
      alert('pls enter city');
      return;
    }
    let currentweatherURL =`https://api.weatherapi.com/v1/current.json?key=${import.meta.env.VITE_WEATHER_API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;
    try {
      let response = await fetch(currentweatherURL);
      if (!response.ok) {
        throw new Error("API error");
      }
      let data = await response.json();
      setdata((prev) => {
        return { ...prev, temprature: data.current.temp_c }
      })
      setdata((prev) => {
        return { ...prev, cityname: data.location.name }
      })
      setdata((prev) => {
        return { ...prev, condi: data.current.condition.text }
      })
      setdata((prev) => {
        return { ...prev, state: data.location.region }
      })
      setdata((prev) => {
        return { ...prev, country: data.location.country }
      })
      let state = data.location.region;
      let country = data.location.country;
      setDatagot(true)
    } catch (error) {
      console.log("Error occurred while fetching response", error);
      alert("Please try again, an unknown error occurred");
    }
  }

  return (
    <>
      <h2>Weather APP</h2>
      <Searchbox takeinput={APIhandler} />
        <br />
      {Datagot == true && <Card cityname={data.cityname} state={data.state} country={data.country} temprature={data.temprature} condi={data.condi}/>}
    </>
  )

}