const btns = document.querySelectorAll('.navbar-shop-infor button.item')
btns.forEach(btn => {
    btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const target = btn.getAttribute('data-option');
        console.log(target);
        const container = document.getElementById('infor-container');

        switch(target){
            case 'shop-brif':
                container.innerHTML = '';
                renderMultipleShopBriefs('infor-container', []);    
                break;
            case 'shop-serives':
                container.innerHTML = '';
                renderCard('shopdetail');
                formattedNumber();
                break;
            case 'shop-rating':
                container.innerHTML = '';
                const cusFeedBack = createCusFeedBack('shopdetail');
                container.appendChild(cusFeedBack);
                break;
        }
    });
});

const ratingContainer = document.querySelector('.rating-container');
if(ratingContainer){
    const cusFeedBack = createCusFeedBack('servicedetail');
    ratingContainer.appendChild(cusFeedBack);
}

const recommentOntherService = document.querySelector('.recomment-onther-service');
if(recommentOntherService){
    const title = createElement('div', 'title mb-3', 'Dịch vụ khác');
    recommentOntherService.appendChild(title);
    renderCard('servicedetail');
    formattedNumber();
}

document.body.addEventListener('click', function(e){
    const favShopBtn = e.target.closest('.f-icon')
    console.log(favShopBtn)

    const icon = favShopBtn.querySelector("i");
    console.log(icon)

    const isActive = icon.classList.contains("isFav");
    if(isActive){
        console.log(isActive)
        icon.className = 'fa-regular fa-heart'
    }else{
         console.log(isActive)
         icon.className = 'isFav fa-solid fa-heart'
    }
})
