
function weatherFunction() {
    
    const apiKey="8648605bddcf1867b6697e714d2e3dd6";
    const city= document.getElementById("city").value;
    const URL="https://api.openweathermap.org/data/2.5/weather?q="+city+"&appid="+apiKey+"&units=metric";
    fetch(URL)
    .then(response=>response.json())
    .then(data=>{
        if (data.cod !== 200) {
    document.getElementById("result").innerHTML = "City not found!";
    return;
}
        console.log(data);

        const temp= data.main.temp;
        const humidity=data.main.humidity;
        const wind = data.wind.speed;

        document.getElementById("result").innerHTML=

        ` <h1> ${city} </h1>
        <span>
        Temperature: ${temp}°C<br> </span>
        <span>Humidity: ${humidity}%  </span>
 <span>wind: ${wind}m/s</span>
        `
            })
            
            .catch(error => {
        console.error("Error:", error);
    });
}