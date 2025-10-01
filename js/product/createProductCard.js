const dataTemplate = [
    {
        username: "Van B", 
        role: "user", 
        productname : "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magnam pariatur facilis distinctio eaque mollitia vitae omnis",
        price: "120000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Pet care", 
        role: "shop", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "150000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Thi B", 
        role: "user", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "70000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Love Pet", 
        role: "shop", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "100000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Van C", 
        role: "user", 
        productname : "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magnam pariatur facilis distinctio eaque mollitia vitae omnis",
        price: "20000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Shop Pet", 
        role: "shop", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "350000",
        img: '../image/unimg.jpg'
    },
    {
        username: "King Pet", 
        role: "shop", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "170000",
        img: '../image/unimg.jpg'
    },
    {
        username: "ToTo Kid", 
        role: "shop", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "500000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Van D", 
        role: "user", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "110000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Thi E", 
        role: "user", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "40000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Van B", 
        role: "user", 
        productname : "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magnam pariatur facilis distinctio eaque mollitia vitae omnis",
        price: "120000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Pet care", 
        role: "shop", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "150000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Thi B", 
        role: "user", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "70000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Love Pet", 
        role: "shop", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "100000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Van C", 
        role: "user", 
        productname : "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magnam pariatur facilis distinctio eaque mollitia vitae omnis",
        price: "20000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Shop Pet", 
        role: "shop", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "350000",
        img: '../image/unimg.jpg'
    },
    {
        username: "King Pet", 
        role: "shop", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "170000",
        img: '../image/unimg.jpg'
    },
    {
        username: "ToTo Kid", 
        role: "shop", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "500000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Van D", 
        role: "user", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "110000",
        img: '../image/unimg.jpg'
    },
    {
        username: "Thi E", 
        role: "user", 
        productname : "Magnam pariatur facilis distinctio eaque mollitia vitae omnis, laboriosam maxime voluptate numquam.",
        price: "40000",
        img: '../image/unimg.jpg'
    }
];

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

function createProductCard(data){
    const pImg = createElement('div', 'product-img');
    const img = createElementWithAttrs('img',{
        src:data.img,
        class: 'img'
    })
    pImg.appendChild(img)

    const pInfor = createElement('div', 'product-infor');

    // tên sản phẩm
    const pName = createElement('div', 'pro-name', data.productname)
    
    // thông tin sản phẩm
    const pCore = createElement('div', 'product-core d-flex');

    const buyer = createElement('div', 'buyer')
    let buyerIcon = null;
    switch(data.role){
        case 'user':
        case 'my-product':
            buyerIcon = createElement('i','fa-solid fa-user')
            break;
        case 'shop':
            buyerIcon = createElement('i','fa-solid fa-shop')
            break;
    }
    const typeOfBuyer = createElement('span', 'buyer-name', data.username);
    buyer.append(buyerIcon, typeOfBuyer)

    const pPrice = createElement('div', 'price', 'VND ')
    const priceTxt = createElement('span', 'price', data.price)
    pPrice.appendChild(priceTxt);

    pCore.append(buyer, pPrice)

    // nút hành động 
    const actionBtn = createElement('div', 'action-btn d-flex justify-content-end gap-2')

    const buyProduct = createElement('button', 'buy-btn button main-bg-color text-white', 'Đặt mua')
    const chat = createElement('button', 'open-chat-btn button main-color d-flex align-items-center')
    const chatIcon = createElement('span', 'material-symbols-outlined','chat')
    chat.appendChild(chatIcon)

    actionBtn.append(buyProduct, chat)

    pInfor.append(pName,pCore,actionBtn)

    const pContent = createElement('div', 'product-content');
    pContent.append(pImg,pInfor);

    const pCard = createElement('div', 'product-item')
    pCard.append(pContent);

    return pCard;
}

function renderProductCards(datas){
    const mainContainer = document.querySelector('.main-container');
    const listProducts = document.querySelector('.list-products');

    if(listProducts){
        datas.forEach(data =>{
            const pCard = createProductCard(data);
            listProducts.append(pCard)
        })
        mainContainer.append(listProducts);
    } else{
        const listProducts = createElement('div', 'list-products');
        mainContainer.innerHTML = '';

        datas.forEach(data =>{
            const pCard = createProductCard(data);
            listProducts.append(pCard)
        })
        mainContainer.append(listProducts);
    }
    return mainContainer;
}

renderProductCards(dataTemplate);

