async function getData() {

    const response = await fetch("http://localhost:3000/photos");
    
    const data = await response.json();
    console.log(data)
    const photosContainer=document.getElementById("photos")
    
    data.forEach(element => {
        
      photosContainer.innerHTML+=`<img src=${element.url} />`  
    
    });
    }
    
    getData();


    let input=document.getElementById("input");
    let btn=document.getElementById("btn");
    
    btn.addEventListener("click",()=>{

        let inputValue=input.value;


    fetch("http://localhost:3000/url",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            url:input.value
        })
    })

 input.value = "";

 getData();


})
