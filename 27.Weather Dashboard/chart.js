let days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
let temp = [30,32,29,35,33,31,28];
let rain = [20,10,30,5,15,25,35];

new Chart(document.getElementById("lineChart"),{
type:"line",
data:{
labels:days,
datasets:[{
label:"Temperature °C",
data:temp,
borderColor:"blue",
fill:false
}]
}
});

new Chart(document.getElementById("barChart"),{
type:"bar",
data:{
labels:days,
datasets:[{
label:"Rainfall %",
data:rain,
backgroundColor:"green"
}]
}
});

new Chart(document.getElementById("pieChart"),{
type:"pie",
data:{
labels:["Sunny","Rainy","Cloudy"],
datasets:[{
data:[4,2,1],
backgroundColor:["orange","blue","gray"]
}]
}
});