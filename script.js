// ==========================
// ELEMENTS
// ==========================

const greeting = document.getElementById("greeting");
const time = document.getElementById("time");
const date = document.getElementById("date");
const quote = document.getElementById("quote");

const notes = document.getElementById("notes");

const todoInput = document.getElementById("todoInput");
const addTodo = document.getElementById("addTodo");
const todoList = document.getElementById("todoList");

const battery = document.getElementById("battery");
const internet = document.getElementById("internet");

// ==========================
// CLOCK
// ==========================

function updateClock(){

    const now = new Date();

    time.textContent = now.toLocaleTimeString("en-US",{
        hour:"2-digit",
        minute:"2-digit",
        second:"2-digit"
    });

    date.textContent = now.toLocaleDateString("en-US",{
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"
    });

    const hour = now.getHours();

    if(hour < 12){
        greeting.textContent = "Good Morning, Hashim 👋";
    }
    else if(hour < 17){
        greeting.textContent = "Good Afternoon, Hashim 👋";
    }
    else{
        greeting.textContent = "Good Evening, Hashim 👋";
    }

}

updateClock();

setInterval(updateClock,1000);

// ==========================
// RANDOM QUOTES
// ==========================

const quotes = [

"Stay consistent.",
"Small progress every day.",
"Discipline beats motivation.",
"Never stop learning.",
"Dream. Build. Repeat.",
"Success loves consistency.",
"Believe in yourself.",
"Focus on the process.",
"Hard work compounds.",
"Keep moving forward."

];

function randomQuote(){

    quote.textContent =
    quotes[Math.floor(Math.random()*quotes.length)];

}

randomQuote();

setInterval(randomQuote,10000);

// ==========================
// NOTES
// ==========================

notes.value = localStorage.getItem("notes") || "";

notes.addEventListener("input",()=>{

    localStorage.setItem("notes",notes.value);

});

// ==========================
// TODO
// ==========================

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos(){

    localStorage.setItem(
        "todos",
        JSON.stringify(todos)
    );

}

function renderTodos(){

    todoList.innerHTML="";

    todos.forEach((todo,index)=>{

        const li=document.createElement("li");

        li.innerHTML=`

            <span>${todo}</span>

            <button onclick="deleteTodo(${index})">
                ✕
            </button>

        `;

        li.style.display="flex";
        li.style.justifyContent="space-between";
        li.style.alignItems="center";

        todoList.appendChild(li);

    });

}

function deleteTodo(index){

    todos.splice(index,1);

    saveTodos();

    renderTodos();

}

addTodo.addEventListener("click",()=>{

    if(todoInput.value.trim()=="") return;

    todos.push(todoInput.value);

    saveTodos();

    renderTodos();

    todoInput.value="";

});

todoInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        addTodo.click();

    }

});

renderTodos();

// ==========================
// BATTERY
// ==========================

if("getBattery" in navigator){

navigator.getBattery().then(function(b){

function updateBattery(){

battery.textContent =
Math.round(b.level*100)+"%";

}

updateBattery();

b.addEventListener("levelchange",updateBattery);

});

}
else{

battery.textContent="N/A";

}

// ==========================
// INTERNET
// ==========================

function updateInternet(){

internet.textContent=
navigator.onLine ? "Online" : "Offline";

}

updateInternet();

window.addEventListener("online",updateInternet);
window.addEventListener("offline",updateInternet);

// ==========================
// SEARCH
// ==========================

const search=document.querySelector(".search input");

search.focus();

console.log("Hashim Dashboard Loaded");