let add=document.getElementById("add")
let str=document.querySelector("h5")

let check=0

add.addEventListener("click",function () {
    if (check===0) {
        str.innerHTML="Friend"
        str.style.color="green"
        add.innerHTML="Remove Friend"
        check=1
    }
    else{
       str.innerHTML="Stranger"
        str.style.color="red"
        add.innerHTML="Add Friend"
        check=0 
    }
  })















  


  


  
  

  

  
  
  
  //   let remove=document.getElementById("remove")


  //   remove.addEventListener("click",function () {
//         str.innerHTML="Stranger"
//         str.style.color="red"
//   })

 
