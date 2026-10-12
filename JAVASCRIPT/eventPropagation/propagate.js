
let outer = document.querySelector(".outer")
let middle = document.querySelector(".middle")
let inner = document.querySelector(".inner")


inner.addEventListener("click",(e)=>{
    e.stopPropagation()
    console.log("inner div is clicked")
})

middle.addEventListener("click",(e)=>{
    console.log("middle div is clicked")
})

outer.addEventListener("click",()=>{
    console.log("outer div is clicked")
})

let main = document.querySelector("main")
main.addEventListener("click",(e)=>{
    e.stopPropagation()
    console.log("main div is clicked")
})

document.body.addEventListener("click",(e)=>{

    console.log("body is clicked")
})


// let list = document.querySelectorAll("li")
// console.log(list)


// list.forEach((li)=>{

//     li.addEventListener("click",(e)=>{
//         console.log(e.target)
//     })
// })


let ul = document.querySelector("ul")

ul.addEventListener("click",(e)=>{

    console.log(e.target.innerText)
})