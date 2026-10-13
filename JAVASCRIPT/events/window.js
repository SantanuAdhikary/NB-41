


// 1. load event 

window.addEventListener("load",()=>{

    let h2 = document.createElement("h2")
    h2.innerText = "page is loaded"

    let h1 = document.querySelector("h1")
    h1.after(h2)

    setTimeout(()=>{
        h2.remove()
    },2000)

    console.log("my page is loaded")
})


// 2. scroll

window.addEventListener("scroll",()=>{

    console.log("scrolling",window.scrollY)
})

// 3. resize

window.addEventListener("resize",()=>{
    console.log("size is changing ",window.innerWidth)
})