
const passInput=document.querySelector(".password");
const reqDiv=document.querySelector(".pass-req");
const reqMinLength=document.querySelector(".min-length");
const reqUppercase=document.querySelector(".uppercase");
const reqLowercase=document.querySelector(".lowercase");
const reqNumbers=document.querySelector(".numbers");

passInput.addEventListener("focus",function(){
    reqDiv.classList.add("show");
});

//CHECK AND DISPLAY SECTION TO MAKE USER AWARE WHAT TO HAVE IN THEIR PASS
passInput.addEventListener("input",function(){
    const pass=passInput.value;
    if(pass.length>=8){
        reqMinLength.classList.add("valid");
    }else{
        reqMinLength.classList.remove("valid");
    }
    if(/[A-Z]/.test(pass)){
        reqUppercase.classList.add("valid");
    }else{
        reqUppercase.classList.remove("valid");
    }
    if(/[a-z]/.test(pass)){
        reqLowercase.classList.add("valid");
    }else{
        reqLowercase.classList.remove("valid");
    }
    if(/[0-9]/.test(pass)){
        reqNumbers.classList.add("valid");
    }else{
        reqNumbers.classList.remove("valid");
    }
});

//VALIDATE PASSWORD FUNCTION
function validatepass(pass){
    const minLength=pass.length>=8;
    const hasUppercase=/[A-Z]/.test(pass);
    const haslowercase=/[a-z]/.test(pass);
    const hasNumbers=/[0-9]/.test(pass);

    return minLength&&hasUppercase&&haslowercase&&hasNumbers;
}


document.querySelector(".signup-form").addEventListener("submit",async function(e){
    e.preventDefault();

    const password=e.target.pass1.value

    if(!validatepass(password)){
        reqDiv.classList.add("show");
        alert("Please meet all password requirements");
        return;
    }
    
    const formData={
    name2:e.target.name1.value,
    email:e.target.email1.value,
    pass:password,
    address:e.target.address1.value,
    location:e.target.location1.value
    }

    try{
        const response=await fetch("http://localhost:8800/signup",{
            method:"POST",
            headers:{"content-type":"application/json"},
            body:JSON.stringify(formData)
        });
        const result=await response.json();
        alert(result.message);
        if(response.ok){
            window.location.href="/login";
        }
}catch(err){
        console.log(err);
        alert("Something Went Wrong.");
}
});