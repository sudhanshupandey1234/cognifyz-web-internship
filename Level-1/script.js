
function changeColor(btn){
    btn.style.background = "red";
}


function greeting(){
    let hour = new Date().getHours();
    if(hour < 12){
        alert("Good Morning");
    }
    else if(hour < 18){
        alert("Good Afternoon");
    }
    else{
        alert("Good Evening");
    }
}


function addNumbers(){
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    document.getElementById("result").innerText = a + b;
}
