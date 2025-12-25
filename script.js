let taskData = {};

let count = document.querySelector('.count');
const todo = document.querySelector('#todo')
const progress = document.querySelector('#progress')
const done = document.querySelector('#done');
const toggleBtn = document.querySelector('#toggle-add-task');
const addTask = document.querySelector('#add-task')
let modal = document.querySelector('.modal')
let modalBox = document.querySelector('#modal-box')
let modalOverlay = document.querySelector('#overlay')
const taskTitle = document.querySelector('#task-title')
const taskDesc = document.querySelector('#task-desc');



let columns = [todo, progress, done];


const task = document.querySelectorAll('.task');


let dragElem = null

function addTaskElem(title, desc, column){
   let taskDiv = document.createElement('div');

   taskDiv.setAttribute('draggable', 'true');
   taskDiv.classList.add('task')

   taskDiv.innerHTML = `
            <h1 class="task-name">${title}</h1>
                    <p class="task-description" >${desc}</p>
                    <button class="del-btn" >Delete</button>
         `

   column.appendChild(taskDiv);

   const deleteBtn = taskDiv.querySelector('button');
   deleteBtn.addEventListener('click',()=>{
      taskDiv.remove();
      saveToLS();
   })
   
   taskDiv.addEventListener('drag', () => {
      dragElem = taskDiv;
   })
}

function saveToLS(){
    columns.forEach((item) => {

         let taskCount = item.querySelectorAll('.task');
         let count = item.querySelector('.count');



         taskData[item.id] = Array.from(taskCount).map((t) => {

            return {
               title: t.querySelector('h1').innerText,
               desc: t.querySelector('p').innerText
            }

         })
         count.innerText = taskCount.length;
         localStorage.setItem("tasks", JSON.stringify(taskData));
      })
}


if (localStorage.getItem("tasks")) {
   let lsData = JSON.parse(localStorage.getItem("tasks"));


   for (let box in lsData) {
      const column = document.querySelector(`#${box}`)
      
      lsData[box].forEach((t) => {

         addTaskElem(t.title, t.desc,column)
      })

      let countElem = column.querySelectorAll('.task')
      let count = column.querySelector('.count');
      count.innerText = countElem.length


   }

}


task.forEach((task) => {
   task.addEventListener('drag', () => {
      dragElem = task;
   })
})


function dragEvents(box) {

   box.addEventListener('dragenter', () => {
      box.classList.add('active-hover')
   })

   box.addEventListener('dragleave', () => {
      box.classList.remove('active-hover')
   })

   box.addEventListener('dragover', (e) => {
      e.preventDefault();
   })

   box.addEventListener('drop', () => {
      box.appendChild(dragElem);
      box.classList.remove('active-hover')

      saveToLS()

   })
}

dragEvents(todo)
dragEvents(progress)
dragEvents(done)


toggleBtn.addEventListener('click', () => {
   modal.classList.add('active-modal')

})

modalOverlay.addEventListener('click', () => {
   modal.classList.remove('active-modal')
})


addTask.addEventListener('click', () => {

   let taskTitleVal = taskTitle.value;
   let taskDescVal = taskDesc.value;

   addTaskElem(taskTitleVal, taskDescVal,todo);



   saveToLS();

   modal.classList.remove('active-modal')

   document.querySelector('#task-title').value = "";
   document.querySelector('#task-desc').value = "";
})

