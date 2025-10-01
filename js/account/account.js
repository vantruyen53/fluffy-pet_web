document.querySelectorAll('.pre-page-btn').forEach(btn =>{
    btn.onclick=(e)=>{
        e.preventDefault();
        window.history.back();
    }
})

const fb = document.getElementById('login-by-fb'); 
const gg = document.getElementById('login-by-gg');

const loginMethod = [
    {method: fb},
    {method: gg}
];
if(loginMethod){
    loginMethod.forEach((item) =>{
        item.onclick = ()=>{
            alert('Chỉ demo. Chưa thể dùng !');
        }
    })
}

const login = document.getElementById('login');
    if(login){
        login.onclick = (e) =>{
            e.preventDefault();
            document.querySelector('.input_wapper a.login').click();
        }
    }

const nextToSignUp = document.querySelector('#next-to-sign-up');
if(nextToSignUp){
    nextToSignUp.onclick = (e) => {
        e.preventDefault(); // Ngăn form submit
        document.querySelector('form.verify-phone').style.display = 'flex';
        document.getElementById('fisrt-otp-input').focus();
        document.getElementById('close-modal-otp').onclick=()=>{
            document.querySelector('form.verify-phone').style.display = 'none';
        };
    }
}

document.querySelector('.resend-btn').onclick = ()=>{
    alert('Chỉ demo. Chưa thể dùng !');
}

document.getElementById('continueBtn').onclick=(e)=>{
    e.preventDefault();
    document.querySelector('form.sign-up-form').style.display = "none";
    document.querySelector('form.verify-phone').style.display = "none ";
    document.querySelector('form.input-user').style.display = "flex";
}

const doneSignUp = document.querySelector('.done');
if(doneSignUp){
    doneSignUp.onclick=(e)=>{
        e.preventDefault();
        document.querySelector('.signup-success-message').style.visibility = "visible";
    }
}

const nextToChangePW = document.querySelector('.next-to-change-pw-btn');
if(nextToChangePW){
    nextToChangePW.onclick=(e)=>{
        e.preventDefault();
        document.querySelector('.verify-phone').style.display = "flex";
        document.getElementById('fisrt-otp-input').focus();
        document.getElementById('close-modal-otp').onclick=()=>{
                document.querySelector('form.verify-phone').style.display = 'none';
            };
    }
}

const doneChangePW = document.querySelector('.done-change-pw-btn');
if(doneChangePW){
    doneChangePW.onclick=(e)=>{
        e.preventDefault();
        document.querySelector('.changpw-success-message').style.visibility = 'visible';
    }
}

const ctnDoneChangepw = document.querySelector('.continue-changepw-btn');
if(ctnDoneChangepw){
    ctnDoneChangepw.onclick=(e)=>{
        e.preventDefault();
        document.querySelector('form.forgot-pw-form').style.display = "none";
        document.querySelector('form.verify-phone').style.display = "none";
        document.querySelector('form.new-pw-form').style.display = "flex";
    }
}




