let main = document.querySelector("main")

let user = JSON.parse( localStorage.getItem("loginUser"))

console.log(user.cart)


 user.cart.map((ele)=>{
        let div = document.createElement("div")
        div.classList.add("card")
        div.innerHTML = `
                          <img src=${ele.image}>
                          <p>${ele.title}</p>
                          <p>${ele.price}</p>
                          <p>${ele.rating.rate}</p>
                          <button>remove</button>
                        `
        main.append(div)
 })