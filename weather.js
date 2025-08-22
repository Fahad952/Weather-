let apiKey = "24989209fec2ab7076b879fe54f7942f";
let input = document.querySelector("input");

let City = document.querySelector(".City");
let temperatour = document.querySelector(".tamperatour");
let condition = document.querySelector(".Condition");

let button = document.querySelector("button");

button.addEventListener("click",getWeather);

async function getWeather(){
    let city = input.value.trim();
    if(city == '')return alert("Enter Your City Name");

    try{ 
        let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`)
        let data = await res.json();

        console.log(data);
        City.innerHTML = `${data.name},${data.sys.country}`;
        temperatour.innerHTML = `${data.main.temp} C`;

    }catch(error){
            console.log(error);
    }
}