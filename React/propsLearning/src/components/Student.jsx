
const Student = (props)=>{

    console.log(props)

    let {sname, sage , email} = props

    return(
        <div>
             <h2> sname : {sname} </h2>
             <h3>sage : {sage} </h3>
             <h4>email : {email}</h4>
        </div>
    )
}

export default Student