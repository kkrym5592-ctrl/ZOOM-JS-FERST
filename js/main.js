
/*document.getElementById("saad").innerHTML = "we make dif";

document.getElementById("saad").style.textAlign = "center";

console.log('15');

//alert(123);

var x=3;
var y=5;

var z=x+y;

console.log(z)

document.writeln(z);


var f= document.getElementById('saad')

f.style.backgroundColor = "#f00";

/*var names = ["ali","saad","ahmed",9,true];

console.log(names[0]);

var dives = ["sami","ali","mosa",1,4,7,false]

console.log(dives[5])

var seeme = {
    emotion : "angry",
    filling : "saad",
    drama : "king"
}

console.log(seeme.filling);

function getData() {
    var x = 5;
    var y = 9;
    var z = x+y;
    return z;
}

var w = getData() +10;

console.log(w)

var v = prompt("what is the pricec of the object?");

if(v<20){
    alert("cheap");
}else if(v==20){
    alert("cool");
}else if(v>20){
    alert("expencive");
}else{
    alert("not A Number");
}*/

function convertDollar(){

    var dollar = document.getElementById("dollar").value ;
    var result = document.getElementById("result");

if(dollar==""){
    result.innerHTML = "ENTER DATA"
    return false;
}else if(dollar<0){
    result.innerHTML= "ENTER POSETIVE NUMBER"
     return false;
}else if(dollar==0){
    result.innerHTML = "ENTER A NUMBER RATHER THAN ZERO"
     return false;
}else if(isNaN(dollar)){
    result.innerHTML = "ENTER A NUMBER"
     return false;
}else{
 result.innerHTML = dollar*55 + "EGYPTION POUND";
    return false;
}

}


