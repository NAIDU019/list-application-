
function addTask() {
  let input = document.getElementById("task");
  let task = input.value.trim();

  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.textContent = task + " ";

  let done = document.createElement("button");
  done.textContent = "Done";
  done.onclick = function() {
    li.style.textDecoration = "line-through";
  };

  let remove = document.createElement("button");
  remove.textContent = "Delete";
  remove.onclick = function() {
    li.remove();
  };

  li.appendChild(done);
  li.appendChild(remove);

  document.getElementById("list").appendChild(li);
  input.value = "";
}
