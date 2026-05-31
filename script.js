let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter="all";

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function addTask(){

let text=document.getElementById("taskInput").value;
let due=document.getElementById("dueInput").value;
let priority=document.getElementById("priorityInput").value;

if(text==="") return;

tasks.push({
text:text,
due:due,
priority:priority,
done:false
});

saveTasks();
render();

document.getElementById("taskInput").value="";
}

function toggleTask(index){
tasks[index].done=!tasks[index].done;
saveTasks();
render();
}

function deleteTask(index){
tasks.splice(index,1);
saveTasks();
render();
}

function filterTasks(mode){
currentFilter=mode;
render();
}

function render(){

let list=document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{

if(currentFilter==="active" && task.done) return;
if(currentFilter==="done" && !task.done) return;

let li=document.createElement("li");

let pClass="medium";

if(task.priority==="高") pClass="high";
if(task.priority==="低") pClass="low";

li.className=pClass;

li.innerHTML=`
<div class="task-left">
<span class="${task.done ? 'completed':''}">
${task.text}
</span>
<small>
期限:${task.due || "なし"} /
優先:${task.priority}
</small>
</div>

<div>
<button onclick="toggleTask(${index})">
${task.done ? "戻す":"完了"}
</button>

<button onclick="deleteTask(${index})">
削除
</button>
</div>
`;

list.appendChild(li);

});

let remain=tasks.filter(t=>!t.done).length;
document.getElementById("count").textContent=
"残り "+remain+" 件";
}

render();