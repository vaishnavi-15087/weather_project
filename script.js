// const checkweather=async(name)=>{
//     const apiid="a86e58b8c8a51949252fcf282447cb4d"
//     const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${apiid}`
//     const res=await fetch(apiurl)
//     const data=await res.json()
//     console.log(data)

//     document.querySelector("#country").innerHTML=data.name
//     document.querySelector("#temp").innerHTML=data.main.temp+"°C"
//     document.querySelector("#des").innerHTML=data.weather[0].description
//     document.querySelector("#humidity").innerHTML=data.main.humidity+"%"
//     document.querySelector("#wind").innerHTML=data.wind.speed+"km/hr"
// }

// document.querySelector(".inp button").addEventListener("click",()=>{
//     const location=document.querySelector(".inp input").value;
//     checkweather(location)
// })
const loader = document.querySelector("#loader");
const error = document.querySelector("#err");

const checkweather = async (name) => {
  loader.style.display = "block";
  error.style.display = "none";

  const apiid = "a86e58b8c8a51949252fcf282447cb4d";
  const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${apiid}`;

  try {
    const res = await fetch(apiurl);
    const data = await res.json();

    if (data.cod === "404") {
      loader.style.display = "none";
      error.style.display = "block";
      return;
    }

    document.querySelector("#country").innerHTML = data.name;
    document.querySelector("#temp").innerHTML =
      Math.round(data.main.temp - 273.15) + "°C";
    document.querySelector("#des").innerHTML = data.weather[0].description;
    document.querySelector("#humidity").innerHTML = data.main.humidity + "%";
    document.querySelector("#wind").innerHTML = data.wind.speed + " km/hr";

    loader.style.display = "none";
  } catch (err) {
    loader.style.display = "none";
    error.style.display = "block";
  }
};

document.querySelector(".inp button").addEventListener("click", () => {
  const location = document.querySelector(".inp input").value;
  document.querySelector(".inp input").addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    checkweather(e.target.value);
  }
});

  if (location !== "") {
    checkweather(location);
  }
});


