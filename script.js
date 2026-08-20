const generate_btn = document.querySelector(".btn")
const copy_btn = document.querySelector(".copy-icon")
const input = document.querySelector("#input")
const alert_ctn = document.querySelector(".alert-ctn")


generate_btn.addEventListener("click",()=> { createPassword()});

copy_btn.addEventListener("click",()=> {copypassword()});
let password = ""
//function to create password
function createPassword(){
    const chars= "0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passwordLenght = 14;
    for (let index = 0; index < passwordLenght; index++) {
        const randomNum = Math.floor(Math.random() * chars.length)
        password += chars.substring(randomNum, randomNum+1)   
       console.log(randomNum, password)
    }
    input.value = password;
}

function copypassword(){
    input.select();
    input.setSelectionRange(0,9999);
    navigator.clipboard.writeText(input.value);
    alert_ctn.innerHTML =`${password} copied successfully`;
    alert_ctn.classList.remove("activate");
}