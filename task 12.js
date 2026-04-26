
function sayHello(){

    let box = document.querySelector(".container");
    let heading = document.getElementById("heading");
    let text = document.getElementById("text");
    let buttons = document.querySelectorAll("button");

   
    heading.innerText = "its M Ismail !";
    text.innerText = "Welcome to DOM Manipulation Practical.";

    
    box.style.backgroundColor = "#1e3a8a";

  
    heading.style.color = "yellow";
    text.style.color = "white";

    buttons.forEach(function(btn){
        btn.style.backgroundColor = "yellow";
        btn.style.color = "red";
    });
}


function toggleTheme(){

    let box = document.querySelector(".container");
    let heading = document.getElementById("heading");
    let text = document.getElementById("text");
    let buttons = document.querySelectorAll("button");

    if(box.style.backgroundColor == "white"){

        box.style.backgroundColor = "#0d1117";
        heading.style.color = "white";
        text.style.color = "#9ca3af";

        buttons.forEach(function(btn){
            btn.style.backgroundColor = "#00cfff";
            btn.style.color = "black";
        });

    }else{

        box.style.backgroundColor = "white";
        heading.style.color = "black";
        text.style.color = "black";

        buttons.forEach(function(btn){
            btn.style.backgroundColor = "purple";
            btn.style.color = "white";
        });
    }
}