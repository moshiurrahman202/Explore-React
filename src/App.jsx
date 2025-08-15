import Todo from "./Todo"
import Actors from "./Actors"

function App() {
 const heros = ["sakib khan", "shalman sha", "slman khan", "omor sany", "moahiur rahman sumon"];

  return (
    <>
      <h1>Vite + React</h1>
      <Actors name="lizar bor" ></Actors>
      {heros.map(hero => <Actors name={hero}></Actors>)}
      {/* <Todo task= "Learn React" isDone={true}></Todo>
      <Todo task= "Core concepts" isDone={false}></Todo>
      <Todo task= "try jsx" isDone={true}></Todo> */}
    </>
  )
}

export default App
