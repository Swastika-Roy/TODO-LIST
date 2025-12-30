 let todoList = [
      {
        item : 'Buy Milk',
        dueDate:"2025/10/02",
      },
      {
        item : 'Go to college',
        dueDate:"2025/10/02",
      }
    ];
display();

function addTodo(){
  let inputElement = document.querySelector("#todo-input");

   let dateElement = document.querySelector("#todo-date");
  
  let todoitem = inputElement.value;

  let todoDate = dateElement.value;

  todoList.push(
    {item : todoitem, dueDate : todoDate}
  );

  inputElement.value='';

  dateElement.value='';

  display();
}

function display(){
  let containerElement = document.querySelector('.todo-container');

  let newHtml = '';

  for(let i=0;i<todoList.length;i++){
    
  let {item,dueDate} = todoList[i];

    newHtml += `
    <span> ${item}</span>
    <span> ${dueDate}</span>
    <button class='btn-delete'
    onclick='todoList.splice(${i},1);display();'>Delete</button>    
    `;
  }
  containerElement.innerHTML = newHtml;
}




