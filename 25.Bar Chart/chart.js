let ctx = document.getElementById("myChart");

new Chart(ctx,{
type:"bar",
data:{
labels:["CSE","IT","ENTC","Mechanical","Civil"],
datasets:[{
label:"Students",
data:[120,95,80,60,45],
backgroundColor:[
"red",
"blue",
"green",
"orange",
"purple"
]
}]
},
options:{
responsive:true
}
});