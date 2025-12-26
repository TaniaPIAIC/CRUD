import supabase from "./config.js";

// signup  function start here

let userName = document.getElementById("name")
let email = document.getElementById("exampleInputEmail1")
let password = document.getElementById("exampleInputPassword1")
let signUpForm = document.getElementById("form")

async function signUp(e){
    e.preventDefault()
    console.log(email.value , password.value)
    if(!email.value){
        alert("Please fill email")
    }

    try {
        const { data, error } = await supabase.auth.signUp({
  email: email.value,
  password:password.value,
  options: {
    data:{
     userName:userName.value
    }
  }
})
if (data){
    console.log('user ka data',data)
    location.href = 'profile.html'
    email.value = ''
    password.value = ''
}
    } catch (error) {
        
    }
}

signUpForm && signUpForm.addEventListener('submit',signUp)

//  signup function complete here

// login function

let loginEmail = document.getElementById("exampleInputEmail")
let loginPassword = document.getElementById("exampleInputPassword")
let loginForm = document.getElementById("loginForm")

async function login(e){
    e.preventDefault()
    console.log(loginEmail.value, loginPassword.value)
    try {
        const { data, error } = await supabase.auth.signInWithPassword({
  email:loginEmail.value,
  password: loginPassword.value,

})
if(data){
    console.log(data)
    location.href = 'profile.html'
}
    } catch (error) {
        
    }
}
loginForm && loginForm.addEventListener("submit", login)


// login function complete here


// profile function

// welcome user from its name on profile.html

let welcome = document.getElementById("welcome")
async function getUser(){
    try {
       const { data,error } = await supabase.auth.getUser()
       if(error) {
        console.log(error)
        return
       }

       const user = data.user
       console.log("profile user",getUser)

       welcome.innerText = `Hello, ${user.user_metadata.userName}`


    } catch (error) {
        
    }
}
getUser()

// logout button function

let logoutBtn = document.getElementById("logoutBtn")

logoutBtn.addEventListener("click",async function(){
    const { error } = await supabase.auth.signOut()

    if(error){
        console.log(error.message)
    }else{
        location.href = 'login.html'
    }
})