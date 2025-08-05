let center=document.querySelector(".center")
let first=document.querySelector(".first")
let second=document.querySelector(".second")

var count=1
function create(){
    let p=document.querySelector("p")
    p.id=`p${count}`
    p.innerHTML=`this is paragraph p${count}`
    second.appendChild(p)
    count++
}
// let

//  var count=1
//  function create(){
//     let p=document.createElement("p")
//     p.id=`p${count}`
//     p.innerHTML=`this is paragraph p${count}`
//     second.appendChild(p)
//         count++

//  }

//  function deleteFirst(){
//     if(second.childNodes.length>1){
//         second.removeChild(second.childNodes[1])
//     }
//  }
//  function deleteAll(){
//     second.innerHTML=""
//     // count =1
//  }