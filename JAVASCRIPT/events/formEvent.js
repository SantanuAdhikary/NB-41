

console.log("form event in js ")

let form = document.querySelector("form")
console.log(form)

form.addEventListener("submit",(e)=>{
    e.preventDefault()   // very much important 

    let sname = document.getElementById("sname").value
    let semail = document.getElementById("semail").value
    let sage = document.getElementById("sage").value

    console.log(sname , semail,sage)
    console.log("form is submitted")
})


console.log("----------------")



let form2 = document.getElementById("form2")
console.log(form2)

let h1 = document.getElementById("output")

form2.addEventListener("submit",(e)=>{
    e.preventDefault()

    let num1 = document.getElementById("num1").value
    let num2 = document.getElementById("num2").value 

    if(!num1 || !num2)
        return alert("fill both the input fields")

    let sum = Number(num1) + Number(num2) 

    h1.innerText = `the addition of ${num1} and ${num2} is ${sum}`
})

//  change event by using select tag

let select = document.querySelector("select")
console.log(select)

select.addEventListener("change",(e)=>{

    console.log(e.target.value)

    document.body.style.backgroundColor = e.target.value

    console.log("color changed")
})

