


 let subjects = ["html","css","js","react","node","express","mongodb"]

 let ol = document.querySelector("ol")
 subjects.map((ele)=>{
   
    let li = document.createElement("li")
    li.innerText = ele 
    ol.append(li)
 })