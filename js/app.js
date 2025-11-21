document.addEventListener("DOMContentLoaded", handleLoad);

function getTodaysWeatherInfos(weatherInfos) {
    const todaysWeatherInfos = weatherInfos.filter((weather)=> 
        isToday(new Date(weather.dt_txt))
    );
    return todaysWeatherInfos;
}
function findClosest(todays) {
    if(!todays) return {};
    const now = Date.now();

    let closest = todays[0];
    let minDiff = Math.abs(now - new Date(closest.dt_txt).getTime());

    for(let i = 1; i < todays.length; i++) {
        const t = todays[i];
        const diff = Math.abs(now - new Date(t.dt_txt).getTime());

        if(diff < minDiff) {
            closest = t;
            minDiff = diff;
        }
    }
    
    return closest;
}

function renderRecentForecasts(weatherInfos) {
    let output = `<div class="d-flex flex-column justify-content-between align-items-center" style="flex:1">
        <span class="text-gray-500 text-capitalie fw-bold fs-lg-6 fs-md-6 fs-sm-6 fs-7">
            <span class ="d-block">${dateSuffixWithMonth(
                weatherInfos[0].dt_txt
            )}</span>
            <span>${timeWithSuffix(weatherInfos[0].dt_txt)}</span>
        </span>
        <img src="../images/icons/${weatherInfos[0].weather[0].icon}.svg" class="img-fluid w-50 h-50">
        <div class=" fs-5 text-white fw-bolder">${Math.round(
            weatherInfos[0].main.temp
        )} <sup>o</sup></div>
        </div>` ; 

    for (let i=1;i<weatherInfos.length;i++) {
        const c=weatherInfos[i];
        output += `
        <div class="vr border"></div>
        <div class="d-flex flex-column justify-content-between align-items-center" style="flex:1">
        <span class="text-gray-500 text-capitalie fw-bold fs-lg-6 fs-md-6 fs-sm-6 fs-7">
            <span class ="d-block">${dateSuffixWithMonth(
                c.dt_txt
            )}</span>
            <span>${timeWithSuffix(c.dt_txt)}</span>
        </span>
        <img src="../images/icons/${c.weather[0].icon}.svg" class="img-fluid w-50 h-50">
        <div class=" fs-5 text-white fw-bolder">${Math.round(
            c.main.temp
        )} <sup>o</sup></div>
        </div>` ;
    }
    document.querySelector("#recentForecasts").innerHTML=output;
}


function getMinMaxTemp(weatherInfos,d) {
    const requiredWeatherInfos = weatherInfos.filter(info => isEquals(info.dt_txt,d));
    const minMax = {
        min : requiredWeatherInfos[0].main.temp_min,
        max : requiredWeatherInfos[0].main.temp_max
    };

    for(let i =1; i<requiredWeatherInfos.length; i++) {
        const c=requiredWeatherInfos[i];
        if(c.main.temp_min < minMax.min) {
            minMax.min = c.main.temp_min
        }
        if(c.main.temp_max > minMax.max) {
            minMax.max = c.main.temp_max
        }
    }

    return minMax;
}

function getWeatherDescriptionsAndIcons(weatherInfos) {
    const requiredWeatherInfos = weatherInfos.filter((_,index) => index % 8 ===0) ;
    const descriptions = requiredWeatherInfos.map(info => info.weather[0].main);
    const icons = requiredWeatherInfos.map(info => info.weather[0].icon);

    return {
        descriptions,
        icons
    }
}
function renderFiveDayForecasts (weatherInfos) {
    const dates = weatherInfos.filter((_,index) => index % 8 ===0).map(item => item.dt_txt);
    let output = "";
    const descriptionsAndIcons = getWeatherDescriptionsAndIcons(weatherInfos);
    console.log(descriptionsAndIcons);
    dates.forEach(function(date,index) {
        const minMax = getMinMaxTemp(weatherInfos,date);

        output += `
    <div class="d-flex justify-content-between align-items-center text-white w-100 p-2">
        <span class="text-gray-500 text-capitalize w-30">${getFullDayName(date)}</span>
        <div class="w-40">
            <div class="d-flex justify-content-between align-items-center gap-2 w-40 h-40">
                <img src="../images/icons/${descriptionsAndIcons.icons[index]}.svg" class="img-fluid">
                <span class="text-gray-400 fw-bold text-capitalize">${descriptionsAndIcons.descriptions[index]}</span>
            </div>
        </div>
        <div class="text-gray-500">
            <span class="fw-bold text-gray-400">${Math.round(minMax.max)}</span> /${Math.round(minMax.min)}
        </div>
    </div>
    `;


        if(index < dates.length - 1){
            output+= `<div class="seperator border-gray-700"></div>`;
        }
    });

    document.querySelector('#fiveDayForecastItems').innerHTML = output;
}

function processWeatherInfo(weatherInfo) {
    document.querySelector("#cityName").textContent = weatherInfo.city.name;
    const todaysWeatherInfos = getTodaysWeatherInfos(weatherInfo.list);
    const closestToday = findClosest(todaysWeatherInfos);
    renderTodaysForecast(closestToday);
    renderRecentForecasts(weatherInfo.list.filter((_,index)=> index <6));
    renderFiveDayForecasts(weatherInfo.list);
}

function renderTodaysForecast(todaysForecast) {
    document.querySelector("#pop").textContent = Math.round(Number(todaysForecast.pop)*100);
    document.querySelector("#mainTemp").textContent = Math.round(todaysForecast.main.temp);
    document.querySelector("#realFeel").textContent = Math.round(todaysForecast.main.feels_like);
    document.querySelector("#humidity").textContent = Math.round(todaysForecast.main.humidity);
    document.querySelector("#windSpeed").textContent = Math.round(todaysForecast.wind.speed * 3.6);
    document.querySelector("#windDeg").textContent = Math.round(todaysForecast.wind.deg);
    document.querySelector("#mainIcon").src= `../images/icons/${todaysForecast.weather[0].icon}.svg`;
}

function handleSearchByCity(evt) {
    evt.preventDefault();
    const txtCity = document.querySelector('#txtCity').value;
    getWeatherByCity(txtCity)
        .then(processWeatherInfo)
        .catch(err => console.warn(err));
}
function registerEvents() {
    document.querySelector('#searchByCity').addEventListener('submit',handleSearchByCity);
}
function handleLoad() {
    registerEvents();
    window.navigator.geolocation.getCurrentPosition(function(data) {
        const lat = data.coords.latitude;
        const lng = data.coords.longitude;
        getWeatherByLatLng(lat,lng)
            .then(processWeatherInfo)
            .catch(err => console.warn(err));
    },function(err) {
        console.warn(err);
    });
}