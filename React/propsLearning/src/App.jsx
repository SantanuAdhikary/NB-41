
import Student from './components/Student'
import Product from './components/Product'

const App = () => {

  return (
    <div>
        <h1> Props Learning</h1>

        <h2> hi {age} </h2>
        <hr />

        <Student sname={"rahul"} sage={19} email={"rahul@gmail.com"}/>
        <Student sname={"rohit"} sage={17} email={"rohit@gmail.com"}/>
        <Student sname={"virat"} sage={18} email={"vk@gmail.com"}/>

        <hr />

        <h1>Products Details </h1>   


        <main>




        <Product 
         name={"mobile"} 
         price={50000} 
         ratings={4.6} 
         photo={"https://i.pinimg.com/736x/34/ee/23/34ee23c8677d8d11d03069b6adb621e6.jpg"}
         />

        <Product 
         name={"laptop"} 
         price={75000} 
         ratings={4.1} 
         photo={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAJOxdJbkEbk4v48QN9MPjInWjLWYAL6Vi1n55_OT46LvcVyanohhy5aE&s=10"}
         />

        <Product 
         name={"camera"} 
         price={45000} 
         ratings={4.9} 
         photo={"https://t3.ftcdn.net/jpg/04/69/11/88/360_F_469118808_kzokHuGGSsBgVIIhuLWCcCuAeNRkKALP.jpg"}
         />


        </main>



    </div>
  )
}

export default App