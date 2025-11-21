
const http = new slhttp();

const API_KEY ="0a299831d86077007709eb8cac73a854";
const BASE_URL= `https://api.openweathermap.org/data/2.5/forecast?appid=${API_KEY}&units=metric`;


async function getWeatherByCity(cityName) {

    const url= BASE_URL+ `&q=${cityName}`;
    const data=await http.get(url)
    return data;
}

async function getWeatherByLatLng(lat,lng){
    const url = BASE_URL+`&lat=${lat}&lon=${lng}`;
    const data=await http.get(url)
    return data;

}

// getWeatherByLatLng("44.34","10.99")
//     .then(data=> console.log(data))