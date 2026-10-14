
let form = document.querySelector("form")
console.log(form)

form.addEventListener("submit",(e)=>{
    e.preventDefault();

    let sName = document.getElementById("sName").value 
    let sEmail = document.getElementById("sEmail").value 
    let sPass = document.getElementById("sPass").value 
    let sPass2 = document.getElementById("sPass2").value 

    // console.log(sName,sEmail,sPass,sPass2)

    if(sPass !== sPass2)
         return alert("check your password")

    let newUser = {
        id : Date.now(),
        name : sName,
        email : sEmail,
        pass : sPass,
        cart : []
    }

    //! we have to take existing Users from the localstorage 

   let Users = JSON.parse( localStorage.getItem("Users")) || []
   
   //! append the new user inside that
   Users.push(newUser)

  //! upload the updated Users inside localstorage

    localStorage.setItem("Users",JSON.stringify(Users))

    alert("signup done successfully")

    location.href = "./login.html"
})



