export default function Showdata({data}){
    const {name, age, company} = data
    return(
        <div>
            <h1>Name: {name}</h1>
            <p>Age: {age}</p>
            <p>Company: {company}</p>
        </div>
    );
}