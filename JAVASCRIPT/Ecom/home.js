
let h2 = document.getElementById("user")
let user = JSON.parse( localStorage.getItem("loginUser"))
console.log(user)
let products = []

if(!user)
    location.href = "login.html"

h2.innerText = user.name


let main = document.querySelector("main")
console.log(main)

let fetchData = async()=>{
    try{
           let res = await fetch("https://fakestoreapi.com/products");
           let data = await res.json();
           console.log(data)
           products = data;
           display(data)
    }
    catch(err)
    {
        console.log(err)
    }
}

fetchData()

display = (data)=>{

    data.map((ele)=>{
        let div = document.createElement("div")
        div.classList.add("card")
        div.innerHTML = `
                          <img src=${ele.image}>
                          <p>${ele.title}</p>
                          <p>${ele.price}</p>
                          <p>${ele.rating.rate}</p>
                          <button onclick='addCart(${ele.id})'>add to cart</button>
                        `
        main.append(div)
    })
}


let addCart =(id)=>{
    console.log(id)

    let product = products.find((ele)=> ele.id == id)
    console.log(product)

    user.cart.push(product)
    console.log(user.cart)

    localStorage.setItem("loginUser",JSON.stringify(user))
}


// logout functionality 

let logout = document.getElementById("logout")

logout.addEventListener("click",()=>{

    localStorage.removeItem("loginUser")
    location.href = "./login.html"
})