
const App = () => {

  let subjects = ["html","css","js","react","node","express","mongodb"]

  const indianPlayers = [
  {
    id:1,
    name: "Virat Kohli",
    sport: "Cricket",
    country: "India",
    age: 38,
    role: "Batsman"
  },
  {
    id:2,
    name: "Rohit Sharma",
    sport: "Cricket",
    country: "India",
    age: 39,
    role: "Batsman"
  },
  {
    id:3,
    name: "MS Dhoni",
    sport: "Cricket",
    country: "India",
    age: 45,
    role: "Wicketkeeper"
  },
  {
    id:4,
    name: "Jasprit Bumrah",
    sport: "Cricket",
    country: "India",
    age: 32,
    role: "Bowler"
  },
  {
    id:5,
    name: "Hardik Pandya",
    sport: "Cricket",
    country: "India",
    age: 33,
    role: "All-rounder"
  },
  {
    id:6,
    name: "Suryakumar Yadav",
    sport: "Cricket",
    country: "India",
    age: 36,
    role: "Batsman"
  },
  {
    id:7,
    name: "Shubman Gill",
    sport: "Cricket",
    country: "India",
    age: 27,
    role: "Batsman"
  },
  {
    id:8,
    name: "KL Rahul",
    sport: "Cricket",
    country: "India",
    age: 34,
    role: "Wicketkeeper"
  },
  {
    id:9,
    name: "Ravindra Jadeja",
    sport: "Cricket",
    country: "India",
    age: 37,
    role: "All-rounder"
  },
  {
    id:10,
    name: "Rishabh Pant",
    sport: "Cricket",
    country: "India",
    age: 29,
    role: "Wicketkeeper"
  }
];
  return (
    <div>

      <header>

        <h1>List And key</h1>
      </header>

        <ol>

          { 
            subjects.map((ele,index)=>{
              return <li key={index}> {ele}</li>
            })

          }

        </ol>


        <main>

              {
                  indianPlayers.map((ele)=>{
                    return <div key={ele.id} className="card">
                        <h1>{ele.name}</h1>
                        <h2>{ele.age}</h2>
                        <h3>{ele.role}</h3>
                    </div>
                  })
              }
        </main>

    </div>
  )
}

export default App