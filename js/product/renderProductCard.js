const mainContainer = document.querySelector('.main-container')
const lbl = createElement("div", "empty-lbl text-center");
const txt = createElement("i", null, "* Bạn chưa đăng phụ kiện nào! *");
lbl.appendChild(txt);


function filterRole(typeOf){
    const result = [];
    dataTemplate.forEach((data) =>{
        if(data.role === typeOf){
            result.push(data);
        }
    });

    return result;
}

function disPlayProduct(typeOfProduct){
    const result = filterRole(typeOfProduct);

    if(result.length === 0){
        mainContainer.appendChild(lbl);
    }else{
        const removeEl = document.querySelector('.empty-lbl');
        if(removeEl){removeEl.remove();}

        renderProductCards(result);
    }
}



const pSHPage = document.querySelector('.list-menu-nav .p-2nd.active');
const sPPage = document.querySelector('.list-menu-nav .p-p.active');
const myPHPage = document.querySelector('.list-menu-nav .my-product.active');

if(pSHPage){
    mainContainer.innerHTML = '';
    disPlayProduct('user')
} else if(sPPage){
    mainContainer.innerHTML = '';
    disPlayProduct('shop');
} else if(myPHPage){
    mainContainer.innerHTML = '';
    disPlayProduct('my-product');
}