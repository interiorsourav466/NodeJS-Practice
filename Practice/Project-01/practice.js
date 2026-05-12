// const button = document.getElementById("get-location-button");
// async function getData(lat, long) {
//     const promise = await fetch(
//         `http://api.weatherapi.com/v1/current.json?key=c4e380deac0f43ddbfe132512261203&q=${lat},${long}&aqi=yes`
//     )
//     return await promise.json();
// }
// async function gotLocation(position) {
//     const result = await getData(
//         position.coords.latitude,
//         position.coords.longitude)
//     console.log(result);
// }
// function failedToGet() {
//     console.log("There was some issue ");
// }
// button.addEventListener("click", async() => {
//     navigator.geolocation.getCurrentPosition(gotLocation, failedToGet)
// })

// const button = document.querySelector("#stop-button");

// function showTime() {
//     const currentTime = new Date();
//     const time = `${currentTime.getHours()}:${currentTime.getMinutes()}:${currentTime.getSeconds()}`
//     document.querySelector("#time").innerText = time;
// }
// let interval = setInterval(showTime, 1000);

// button.addEventListener("click", () => {
//     clearInterval(interval)
// })

function add(a, b) {
    return a + b;
}
function multiply(a) {
    return a[0] * a[1];
}
function square(val) {
    return val * val
}
const c2f=(fn1,fn2)=>(a,b)=>fn2(fn1(a,b))

const compose=
(...fns)=>
(...val)=>
fns.reduce((a,b)=>b(a),val)

const task=compose(multiply,square)

console.log(task(2,3));
