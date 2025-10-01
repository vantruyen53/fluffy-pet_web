
// -----------------------------------------Add class for Nav item-----------------------------------------//
document.addEventListener('DOMContentLoaded', function (){
    const currentPathName = window.location.pathname.split("/");
    let concatPathName = "";
    for(let i = 0; i <currentPathName.length; i++){
        concatPathName = concatPathName + " " + currentPathName[i];
    }
    
    const navLink = document.querySelectorAll(".nav-item");
    navLink.forEach((item) =>{
        item.classList.remove('navclick')
    })

    if(concatPathName.includes('spas')){
        navLink[1].classList.add('navclick');
    }else if(concatPathName.includes('group')){
        navLink[2].classList.add('navclick');
    } else if(concatPathName.includes('product')){
        navLink[3].classList.add('navclick');
    }else{
        navLink[0].classList.add('navclick');
    }
});

// -----------------------------------------Drop Menu-----------------------------------------//

const openDropMenu = document.getElementById('dropdown');
if(openDropMenu){
    openDropMenu.onclick = () =>{
        document.querySelector('.nav-drop-menu').style.display = "flex";
        document.querySelector('.nav-drop-menu ul').style.width = "380px";
    }
    const closeDropMenu = document.getElementById('close-drop-mennu');
    closeDropMenu.onclick = () =>{
        document.querySelector('.nav-drop-menu').style.display = "none";
        document.querySelector('.nav-drop-menu ul').style.width = "0";
    }
}

// --------------------Adding a comma as a thousands separator to an integer string--------------------//
function formattedNumber(){
    document.querySelectorAll('span.price').forEach(p =>{
        const price = parseInt(p.textContent);
        const formatter  = new Intl.NumberFormat('en-US');
        const formattedNumber = formatter.format(price);
        p.innerHTML = formattedNumber;
    })
}
formattedNumber();


const backPage = document.querySelector('.pre-page-btn');
if(backPage){
    backPage.addEventListener('click', function() {
    window.history.back();
    });
}