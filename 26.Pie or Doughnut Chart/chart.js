let ctx = document.getElementById("myChart");

new Chart(ctx,{
type:"doughnut",
data:{
labels:["Present","Absent","Leave"],
datasets:[{
data:[75,15,10],
backgroundColor:[
"green",
"red",
"orange"
]
}]
},
options:{
responsive:true
}
});