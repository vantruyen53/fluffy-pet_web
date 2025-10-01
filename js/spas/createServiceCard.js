const data = [
    {
        sName : 'Dịch vụ 1',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 1',
        sQuantity : '5',
        sPrice : '120000'
    },
    {
        sName : 'Dịch vụ 2',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 2',
        sQuantity : '10',
        sPrice : '300000'
    },
    {
        sName : 'Dịch vụ 3',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 1',
        sQuantity : '1',
        sPrice : '70000'
    },
    {
        sName : 'Dịch vụ 4',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 3',
        sQuantity : '20',
        sPrice : '200000'
    },
    {
        sName : 'Dịch vụ 5',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 3',
        sQuantity : '5',
        sPrice : '230000'
    },
    {
        sName : 'Dịch vụ 6',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 3',
        sQuantity : '12',
        sPrice : '250000'
    },
    {
        sName : 'Dịch vụ 7',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 4',
        sQuantity : '2',
        sPrice : '200000'
    },
    {
        sName : 'Dịch vụ 8',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 5',
        sQuantity : '4',
        sPrice : '150000'
    },
    {
        sName : 'Dịch vụ 9',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 4',
        sQuantity : '8',
        sPrice : '270000'
    },
    {
        sName : 'Dịch vụ 10',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 5',
        sQuantity : '0',
        sPrice : '320000'
    },
    {
        sName : 'Dịch vụ 11',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 4',
        sQuantity : '1',
        sPrice : '150000'
    },
    {
        sName : 'Dịch vụ 12',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 6',
        sQuantity : '3',
        sPrice : '240000'
    },
    {
        sName : 'Dịch vụ 13',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 5',
        sQuantity : '5',
        sPrice : '199000'
    },
    {
        sName : 'Dịch vụ 12',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 6',
        sQuantity : '9',
        sPrice : '299000'
    },
    {
        sName : 'Dịch vụ 13',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 6',
        sQuantity : '5',
        sPrice : '149000'
    },
    {
        sName : 'Dịch vụ 14',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 7',
        sQuantity : '2',
        sPrice : '150000'
    },
    {
        sName : 'Dịch vụ 15',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 8',
        sQuantity : '10',
        sPrice : '300000'
    },
    {
        sName : 'Dịch vụ 16',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 9',
        sQuantity : '0',
        sPrice : '350000'
    },
    {
        sName : 'Dịch vụ 17',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 10',
        sQuantity : '7',
        sPrice : '249000'
    },
    {
        sName : 'Dịch vụ 18',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 9',
        sQuantity : '9',
        sPrice : '299000'
    },
    {
        sName : 'Dịch vụ 19',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 9',
        sQuantity : '3',
        sPrice : '100000'
    },
    {
        sName : 'Dịch vụ 20',
        sDesc : 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
        img : '../image/unimg.jpg',
        storeName : 'Shop Demo 10',
        sQuantity : '5',
        sPrice : '120000'
    }
]


function createElement(tag, className = "", content = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = content;
  return element;
}

function createElementWithAttrs(tag, attributes = {}) {
  const element = document.createElement(tag);
  Object.keys(attributes).forEach((key) => {
    if (key === "textContent") {
      element.textContent = attributes[key];
    } else if (key === "innerHTML") {
      element.innerHTML = attributes[key];
    }
    else {
      element.setAttribute(key, attributes[key]);
    }
  });
  return element;
}

function createCard(data){
    const sCard = createElement("div", "service-card");
    const cardContent = createElement('div', 'card-content');

    // Create header 
    const sName = createElementWithAttrs('a', {
        href : 'servicedetail.php',
        class : 'name',
        textContent : data.sName
    });
    const sDesc = createElement('div', 's-description', data.sDesc);

    const cHeader = createElement('div', 'c-header');
    cHeader.append(sName, sDesc);

    // Create img 
    const imgFrame = createElementWithAttrs('a', {
        href : 'servicedetail.php',
        class : 'c-img'
    });
    const img = createElementWithAttrs('img', {
        src : data.img,
        class : 'img'
    })

    imgFrame.appendChild(img);

    // Create footer 
    const storeIcon = createElement('span', 'material-symbols-outlined', 'store');
    const storeName = createElement('span', 's-name', data.storeName)
    const shopInfor = createElement('div', 'shop-name d-flex align-items-center gap-1');
    shopInfor.append(storeIcon, storeName);

    const quantity = createElement('span', 's-quantity', data.sQuantity);
    const sQuantity = createElement('div', 's-quantity align-self-center', 'Lượt Đặt ');
    sQuantity.appendChild(quantity);

    const thumNail = createElement('div', 'thum-nail d-flex justify-content-between main-color');
    thumNail.append(shopInfor, sQuantity);

    const price = createElement('span', 'price', data.sPrice);
    const sPrice = createElement('div', 's-price main-color', 'VND ');
    sPrice.appendChild(price);

    const cFooter = createElement('div', 'c-footer');
    cFooter.append(thumNail, sPrice)

    

    cardContent.append(cHeader, imgFrame, cFooter);
    sCard.append(cardContent);

    return sCard;
}

function renderCard(page = null){

    const mainContainer = document.getElementById('main-container');
    const listMoreService = document.querySelector('.list-more-service');
    const shopInfor = document.querySelector('.infor-container');
    const serviceDetail = document.querySelector('.recomment-onther-service');

    if(mainContainer){
        const sContainer = createElement('div', 'services-container');

        mainContainer.innerHTML = '';

        for(let i = 0; i < data.length; i++){
            sContainer.appendChild(createCard(data[i]));
        }
        mainContainer.append(sContainer);   
    } else if(listMoreService){
        const sContainer = createElement('div', 'services-container');

        listMoreService.innerHTML = '';

        for(let i = 0; i < 10; i++){
            sContainer.appendChild(createCard(data[i]));
        }
        listMoreService.append(sContainer);  
    } else if(shopInfor && page === 'shopdetail'){
        const sContainer = createElement('div', 'services-container');

        for(let i = 0; i < 10; i++){
            sContainer.appendChild(createCard(data[i]));
        }
        shopInfor.append(sContainer);  
    } else if(serviceDetail && page === 'servicedetail'){
        const sContainer = createElement('div', 'services-container');
        for(let i = 0; i < 10; i++){
            sContainer.appendChild(createCard(data[i]));
        }
        serviceDetail.append(sContainer);  
    }
}

renderCard();