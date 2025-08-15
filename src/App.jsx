import Todo from "./Todo"
import Actors from "./Actors"
import Singer from "./Singer";

function App() {
 const heros = ["sakib khan", "shalman sha", "slman khan", "omor sany", "moahiur rahman sumon"];
 const singerlist = [
  {name: "Dr. Mahfuj", age: 68},
  {name: "eva rahnam", age:58},
  {name: "prince mahfux", age: 25}
 ]
  return (
    <>
      <h1>Vite + React</h1>
      {
        singerlist.map(ls => <Singer singer={ls}></Singer>)
      }
      <Actors name="lizar bor" ></Actors>
      {heros.map(hero => <Actors name={hero}></Actors>)}
      {/* <Todo task= "Learn React" isDone={true}></Todo>
      <Todo task= "Core concepts" isDone={false}></Todo>
      <Todo task= "try jsx" isDone={true}></Todo> */}
    </>
  )
}

export default App
