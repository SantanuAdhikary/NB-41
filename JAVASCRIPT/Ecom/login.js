
let form = document.querySelector("form")

form.addEventListener("submit",(e)=>{
    e.preventDefault();

    let loginEmail = document.getElementById("loginEmail").value
    let loginPass = document.getElementById("loginPass").value
    let loginPass2 = document.getElementById("loginPass2").value

    console.log(loginEmail,loginPass,loginPass2)

    if(loginPass !== loginPass2)
        return alert("check your password")

    let Users = JSON.parse( localStorage.getItem("Users"))

    // console.log(Users)

    let loginUser = Users.find((user)=> user.email === loginEmail && user.pass === loginPass)
    // console.log(loginUser)

    if(!loginUser)
        return alert("wrong credentials")

    localStorage.setItem("loginUser",JSON.stringify(loginUser))
    alert("login done")

    location.href = "./home.html"
})


