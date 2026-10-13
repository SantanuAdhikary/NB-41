


// target the element

// ? syntax
/*
  element.addEventListener("eventname",()=>{

    })

*/

let box1 = document.querySelector(".box1")
console.log(box1)


box1.addEventListener("click",(e)=>{
    console.log(e)
    console.log(e.target)
    console.log(e.type)
    console.log("x axis",e.clientX)
    console.log("y axis",e.clientY)
    box1.style.backgroundColor = "red"
})

// document.body.addEventListener("mousemove",(e)=>{

//     console.log("x axis ",e.clientX)
//     console.log("y axis ",e.clientY)
// })


let add = document.getElementById("add")

add.addEventListener("click",()=>{
    alert(8 + 2)
})


let m1 = ()=>{
    console.log("i am click 1")
}

let m2 = ()=>{
    console.log("i am click 2")
}

let btn2 = document.getElementById("btn2")

btn2.addEventListener("click",()=>{
    console.log("i am click1 from js")
})

btn2.addEventListener("click",()=>{
    console.log("i am click2 from js")
})


let subjects = document.querySelectorAll("li")
console.log(subjects)


subjects.forEach((list)=>{

   list.addEventListener("click",(e)=>{
     console.log(e.target.innerText)
     e.target.style.backgroundColor = "pink"
   })

})


// ! keyboard event 

let inp1 = document.getElementById("inp1")
// console.log(inp1)

inp1.addEventListener("keypress",(e)=>{
    console.log("key is pressed => ",e.key)
})

inp1.addEventListener("keyup",()=>{
    console.log("key is up")
})

let inp2 = document.getElementById("inp2")
let article = document.querySelector("article")

inp2.addEventListener("keyup",(e)=>{

    console.log(e.target.value)

    article.innerHTML = `<h2> ${e.target.value} </h2>`
})


