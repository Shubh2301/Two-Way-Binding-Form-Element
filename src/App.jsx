import React, { useState } from 'react'


const App = () => {
  const [todos, settodos] = useState([
    { id: 1, title: "Hello", isCompleted: false }
  ])

  const [title, settitle] = useState("");
  const [completed, setcompleted] = useState(false);
  const [gender, setgender] = useState("male");
  const [city, setcity] = useState("pune")


  return (
    <div>
      <h1>Create Tasks</h1>
      <form >
        <input type="text" placeholder='Title' onChange={(e) => settitle(e.target.value)} value={title} /> <br /> <br />

        <input type="checkbox" onChange={(e) => setcompleted(e.target.checked)} checked={completed} /> Completed <br /> <br />
        <br />

        <input type="radio" value="male" onChange={(e) => setgender(e.target.value)} checked={gender == "male" && true} />Male
        <br /><br />

        <input type="radio" value="female" onChange={(e) => setgender(e.target.value)} checked={gender == "female" && true} />Female
        <br /><br />

        <select onChange={(e) => setcity(e.target.value)} >
          <option value="kolhapur">Kolhapur</option>
          <option value="pune">Pune</option>
          <option value="mumbai">Mumbai</option>
        </select>
        <br /> <br />
        
        <button>Create Todo</button>
      </form>
    </div>
  )
}

export default App
