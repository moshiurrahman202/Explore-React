import Todo from "./Todo"

function App() {


  return (
    <>
      <h1>Vite + React</h1>
      <Todo task= "Learn React" isDone={true}></Todo>
      <Todo task= "Core concepts" isDone={false}></Todo>
      <Todo task= "try jsx" isDone={true}></Todo>
    </>
  )
}

export default App
