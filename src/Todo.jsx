// conditional rendering 1
// export default function Todo({task, isDone}){
//     if(isDone === true){
//         return <li>{task}: done</li>
//     }else{
//         return <li>fulfull your {task}</li>
//     }

// }
// conditional rendaring 2
// export default function Todo({task, isDone}){
//     if(isDone){
//         return <li>{task}: done</li>
//     }
//     return <li>fulfull your {task}</li>


// }
// conditional rendaring 3
// export default function Todo({task, isDone}){
//     return(
//         <li>{isDone? "Finish": "go to learn: "} {task}</li>
//     )

// }
// conditioinal rendering 4
// export default function Todo({task, isDone}){
//     return(
//         <li>{isDone && "done"} {task}</li>
//     )
// }
// conditional rendering 5
export default function Todo({task, isDone}){
    return(
        <li>{isDone || "Do it"} {task}</li>
    )


}