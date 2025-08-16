import Showdata from "./Showdata";
export default function Datalist({datas}){
    return(
        <div>
            <h4>Data Langth: {datas.length}</h4>
            {
                datas.map(data => <Showdata data={data}></Showdata>)
            }
        </div>
    );
}