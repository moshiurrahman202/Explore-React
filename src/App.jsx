import Todo from "./Todo"
import Actors from "./Actors"
import Singer from "./Singer";
import Boollist from "./Boollist";
import Datalist from "./Datalist";

function App() {
 const heros = ["sakib khan", "shalman sha", "slman khan", "omor sany", "moahiur rahman sumon"];
 const singerlist = [
  {name: "Dr. Mahfuj", age: 68},
  {name: "eva rahnam", age:58},
  {name: "prince mahfux", age: 25}
 ]
 const books = [
  {id: 1, name: "jamati joddha", price: 323},
  {id: 2, name: "shibir jonggi", print: 78878},
  {id: 3, name: "mujib badh", price: 765},
  {id: 4, name: "inclabe murdabadh", print: 467}
 ]
 const listofdata = [
  {name: "sumon", age: 23, company: "google"},
  {name: "riyaz", age: 25, company: "instagram"},
  {name: "rony", age: 26, company: "linkdin"},
  {name: "ashif", age: 77, company: "marajmidiya"},
  {name: "jishan", age: 30, company: "bdjods"}
 ]
  return (
    <>
      <h1>Vite + React</h1>
      <Datalist datas={listofdata}></Datalist>
      <Boollist books={books}></Boollist>
      {/* {boollist.map(book => <Boollist book={book}></Boollist>)} */}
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
