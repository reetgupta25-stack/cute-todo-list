const container = document.createElement("div");
container.className = "container";



const heading = document.createElement("h1");
heading.className = "heading";
heading.innerText = "Don't Forget ✨";



const inputBox = document.createElement("div");
inputBox.className = "input-box";



const input = document.createElement("input");
input.placeholder = "Enter your task...";



const button = document.createElement("button");
button.innerText = "Add";
button.className = "add-btn";



const ul = document.createElement("ul");



inputBox.append(input, button);

container.append(heading, inputBox, ul);

document.body.appendChild(container);





button.onclick = function () {

  if (input.value.trim() === "") {

    alert("Please enter a task");

    return;
  }

  addTask(input.value);

  input.value = "";
};





function addTask(text) {

  const li = document.createElement("li");



  const span = document.createElement("span");
  span.innerText = text;





  const taskButtons = document.createElement("div");
  taskButtons.className = "task-buttons";





  const edit = document.createElement("button");
  edit.innerText = "Edit";
  edit.className = "edit-btn";



  edit.onclick = function () {

    const newText = prompt("Edit task:", span.innerText);

    if (newText && newText.trim() !== "") {

      span.innerText = newText;
    }
  };





  const del = document.createElement("button");
  del.innerText = "Delete";
  del.className = "delete-btn";



  del.onclick = function () {

    li.remove();
  };





  taskButtons.append(edit, del);

  li.append(span, taskButtons);

  ul.appendChild(li);
}