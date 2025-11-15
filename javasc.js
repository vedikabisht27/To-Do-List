const inputBox= document.getElementById("input-box");

const list= document.getElementById("list");

function addTask(){
    if(inputBox.value === ''){
        alert("You must write something!")  //pop up if input field is empty
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        list.appendChild(li);  //add task in list
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";  //add the cross
        li.appendChild(span);
    }
     inputBox.value = "";   //Clear the input field

     saveData();  //it with save every task in browser after each task entry
}    

list.addEventListener("click" ,function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");    //if task is done in list it is toggle with check

        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
} , false);

function saveData(){
    localStorage.setItem("data",list.innerHTML);    //save all the data in browser
}
function showList(){
    list.innerHTML = localStorage.getItem("data");
}

showList();