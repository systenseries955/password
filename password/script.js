let eyes=document.getElementById('eyeImage');
let passwords=document.getElementById('password');
eyes.onclick=function(){
    if (passwords.type=='password'){
        passwords.type="text"; //text means show
        eyes.src="image/eyeOpen.jpg"
    }
    else{
        passwords.type="password" // password type means hide
        eyes.src="image/closeEye.jpg"
    }
}

