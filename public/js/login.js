document.querySelector(".login").addEventListener("submit",async function(e){
    e.preventDefault();

    const formData={
        email:e.target.email1.value,
        pass:e.target.pass1.value,
    }
    try{
        const response=await fetch("http://localhost:8800/login",{
            method:"POST",
            headers:{"content-type":"application/json"},
            body:JSON.stringify(formData)
        });
        const result=await response.json();
        

        sessionStorage.setItem("user",JSON.stringify(result.user));
        if(response.ok){
            alert(result.message)
            window.location.href="/mainpage";
        }else{alert(result.message)}
    }catch(error){
        console.error(error);
        alert("Something Went Wrong. Please Try Again.")
    }
})