let subjects = ["Math","Science","English","Java","DBMS"];
let marks = [85,78,90,88,82];

new Chart(document.getElementById("barChart"),{
type:"bar",
data:{
labels:subjects,
datasets:[{
label:"Marks",
data:marks,
backgroundColor:"blue"
}]
}
});

new Chart(document.getElementById("lineChart"),{
type:"line",
data:{
labels:["Week1","Week2","Week3","Week4"],
datasets:[{
label:"Attendance %",
data:[80,85,90,95],
borderColor:"green",
fill:false
}]
}
});

new Chart(document.getElementById("pieChart"),{
type:"pie",
data:{
labels:["Completed","Pending"],
datasets:[{
data:[75,25],
backgroundColor:["orange","red"]
}]
}
});