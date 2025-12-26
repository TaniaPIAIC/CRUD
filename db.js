import supabase from "./config.js";

let profileForm = document.getElementById("profileform")
let title = document.getElementById("title")
let priority = document.getElementsByName("priority")
let description = document.getElementById("description")
let addTodoBtn = document.getElementById("addtodobtn")
let main = document.getElementById("main")

// this tells if we r in add mode or edit mode
let editId = null;

// CREATE + UPDATE

async function addTodo(e) {
  e.preventDefault()
  let selectedPri;
  console.log(title.value, description.value)
  for (let p of priority) {
    if (p.checked) {
      selectedPri = p.value
    }
  }

  if (!title.value) {
    alert("please enter a title");
    return;
  }


  // Edit to do function 

  // ADD MODE


  try {
    if (editId === null) {
      const { error } = await supabase
        .from("todos")
        .insert({ title: title.value, status: selectedPri, description: description.value })
      if (error) {
        console.log(error)
        return
      }
    } else {
      // EDIT MODE
      const { error } = await supabase
        .from("todos")
        .update({ title: title.value, status: selectedPri, description: description.value })
        .eq('id', editId)

      if (error) {
        console.log(error)
        return
      }

      // BACK TO ADD MODE
      editId = null
      addTodoBtn.innerHTML = "AddTodo"
    }
    // CLEAR FORM + RELOAD LIST
    profileForm.reset()
    await allTodos()

  } catch (err) {
    console.log(err)
  }
}



// when form is submit run this function

profileForm && profileForm.addEventListener('submit', addTodo)

// Read all todos

async function allTodos() {

  try {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
    if (data) {
      showAllTodos(data)
    }
  } catch (error) {
    console.log(error)

  }
}

//  show all todos on the page UI
allTodos()

// show data on screen and loop through each todo and print it as a card

async function showAllTodos(todos) {
  main.innerHTML = "";

  todos.forEach(todo => {
    main.innerHTML += `
      <div class="card">
        <div class="card-body">
          ${todo.title}
        </div>

        <div class="card-body">
          ${todo.status}
        </div>

        <div class="card-body">
          ${todo.description || ""}
        </div>
        <div><button class='btn' onclick='deleteTodo(${todo.id})'>🗑️</button></div> 
        <div><button class="btn" onclick="editTodo(${todo.id}, '${todo.title}', '${todo.description || ""}', '${todo.status}')">🖊️</button></div> 
        
      </div> `
  });
}

// DElete todo function
//  we use window to make deleteTodo a global function.

window.deleteTodo = async function (id) {
  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', id)

  if (error) {
    console.log(error.message)
    return
  }

  await allTodos()
}

window.editTodo = function (id) {
  console.log("Edit clicked for id:", id)
}


// EDIT: FILL FORM & SWITCH TO EDIT MODE



window.editTodo = (id, tit, des, stat) => {
  console.log(id, tit, des, stat);
  title.value = tit;
 description.value = des;
  priority.forEach(p => {
    console.log(p);

    p.checked = p.value === stat
  })
  addTodoBtn.innerHTML = 'Edit Todo'
  editId = id;
  //    REMEBER WHICH TO DO TO EDIT


}

