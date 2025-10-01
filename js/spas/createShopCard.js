const sampleShopData =[
    {
        shopName: "Shop demo 1",
        avatar: "../image/unavatar.png",
        averageRating: 4.8,
        ratingQuantity: 50,
        address: "66, Vo Van Tan, Thanh Thue, Da Nang",
        workingTime: "8:00 - 21:00",
        description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit.",
        services: [
            {
                name: "Tắm và cắt tỉa lông",
                image: "../image/unimg.jpg",
                bookingCount: 25,
                price: 100000
            },
            {
                name: "Nhộm lông",
                image: "../image/unimg.jpg",
                bookingCount: 12,
                price: 300000
            },
            {
                name: "Masssage",
                image: "../image/unimg.jpg",
                bookingCount: 5,
                price: 200000
            }
        ]
    },
    {
        shopName: "Shop demo 2",
        avatar: "../image/unavatar.png",
        averageRating: 5,
        ratingQuantity: 12,
        address: "123, Dien Bien Phu, Thanh Thue, Da Nang",
        workingTime: "7:30 - 21:30",
        description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit.",
        services: [
            {
                name: "Tắm và cắt tỉa lông",
                image: "../image/unimg.jpg",
                bookingCount: 25,
                price: 100000
            },
            {
                name: "Nhộm lông",
                image: "../image/unimg.jpg",
                bookingCount: 12,
                price: 300000
            },
            {
                name: "Masssage",
                image: "../image/unimg.jpg",
                bookingCount: 5,
                price: 200000
            }
        ]
    },
    {
        shopName: "Shop demo 3",
        avatar: "../image/unavatar.png",
        averageRating: 4.8,
        ratingQuantity: 50,
        address: "456, Le Do, Thanh Thue, Da Nang",
        workingTime: "7:00 - 22:00",
        description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit.",
        services: [
            {
                name: "Tắm và cắt tỉa lông",
                image: "../image/unimg.jpg",
                bookingCount: 25,
                price: 100000
            },
            {
                name: "Nhộm lông",
                image: "../image/unimg.jpg",
                bookingCount: 12,
                price: 300000
            },
            {
                name: "Masssage",
                image: "../image/unimg.jpg",
                bookingCount: 5,
                price: 200000
            }
        ]
    }
]

// ------------------------------Tạo shop card element động sử dụng document.createElement--------------------------------
// Utility function để tạo element với class và nội dung
function createElement(tag, className = '', content = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.textContent = content;
    return element;
}
// Utility function để tạo element với nhiều attributes
function createElementWithAttrs(tag, attributes = {}) {
    const element = document.createElement(tag);
    Object.keys(attributes).forEach(key => {
        if (key === 'textContent') {
            element.textContent = attributes[key];
        } else if (key === 'innerHTML') {
            element.innerHTML = attributes[key];
        } else {
            element.setAttribute(key, attributes[key]);
        }
    });
    return element;
}

// Tạo service item element
function createServiceItem(serviceData) {
    // Main service item container
    const serviceItem = createElement('div', 'service-item d-flex gap-2');
    
    // Avatar image container
    const avtImg = createElementWithAttrs('a', {
        class:'avt-img',
        href: '/fluffy/spas/servicedetail.php'
    });
    const img = createElementWithAttrs('img', {
        'src': serviceData.image,
        'alt': '',
        'class': 'img',
    });
    avtImg.appendChild(img);
    
    // Service content container
    const serviceContent = createElement('div', 'service-content d-flex flex-column');
    
    // Service name
    const serviceName = createElement('div', 'service-name');
    const nameLink = createElementWithAttrs('a', {
        'href': '/fluffy/spas/servicedetail.php',
        'class': 'name',
        'textContent': serviceData.name
    });
    serviceName.appendChild(nameLink);
    
    // Thumbnail container
    const thubNail = createElement('div', 'thub-nail d-flex justify-content-between');
    
    // Service detail
    const serviceDetail = createElement('div', 'service-detail');
    
    const quantily = createElement('div', 'quantily');
    const quantilySpan = createElement('span', '', serviceData.bookingCount.toString());
    quantily.appendChild(quantilySpan);
    quantily.appendChild(document.createTextNode(' Lượt đặt'));
    
    const price = createElement('div', 'price');
    const priceSpan = createElement('span', '', serviceData.price.toLocaleString());
    price.appendChild(priceSpan);
    price.appendChild(document.createTextNode(' VND'));
    
    serviceDetail.appendChild(quantily);
    serviceDetail.appendChild(price);
    
    // Thumbnail button
    const thubNailBtn = createElement('div', 'thub-nail-btn d-flex align-items-end');
    const serviceAdd = createElementWithAttrs('a', {
        'href': '/fluffy/spas/servicedetail.php',
        'class': 'service-add',
        'innerHTML': '<i class="fa-solid fa-plus"></i>'
    });
    thubNailBtn.appendChild(serviceAdd);
    
    // Assemble thumbnail
    thubNail.appendChild(serviceDetail);
    thubNail.appendChild(thubNailBtn);
    
    // Assemble service content
    serviceContent.appendChild(serviceName);
    serviceContent.appendChild(thubNail);
    
    // Assemble service item
    serviceItem.appendChild(avtImg);
    serviceItem.appendChild(serviceContent);
    
    return serviceItem;
}

// Tạo services list element
function createServicesList(services) {
    const servicesList = createElement('div', 'services-list');
    
    // Services title
    const sTxt = createElement('div', 's-txt', 'Một dịch vụ phổ biến của Spa');
    servicesList.appendChild(sTxt);
    
    if (services && services.length > 0) {
        // Sắp xếp và lấy top 3 services
        const topServices = services
            .sort((a, b) => b.bookingCount - a.bookingCount)
            .slice(0, 3);
        
        topServices.forEach((service, index) => {
            // Tạo service item
            const serviceItem = createServiceItem(service);
            servicesList.appendChild(serviceItem);
            
            // Thêm hr-custom nếu không phải item cuối
            if (index < topServices.length - 1) {
                const hrCustom = createElement('div', 'hr-custom');
                servicesList.appendChild(hrCustom);
            }
        });
    }
    
    return servicesList;
}

// Tạo header card element
function createHeaderCard(shopData,isFav=false) {
    let icon ='';
    if(!isFav){
        icon = '<i class="fa-regular fa-heart"></i>';
    } else{
        icon = '<i class="isFav fa-solid fa-heart"></i>'
    }
    const headerCard = createElement('div', 'header-card d-flex gap-4 align-items-center');
    
    // Avatar image
    const avtImg = createElementWithAttrs('a',{
        class:'avt-img',
        href: '/fluffy/spas/shopdetail.php'
    });
    const img = createElementWithAttrs('img', {
        'src': shopData.avatar || '../image/unavatar.png',
        'alt': '',
        'class': 'img'
    });
    avtImg.appendChild(img);
    
    // Header text
    const headerText = createElement('div', 'header-text');
    
    // Hero section
    const hero = createElement('div', 'hero d-flex justify-content-between');
    const shopName = createElementWithAttrs('a', {
        'class': 'shop-name name',
        'textContent': shopData.shopName,
        href: '/fluffy/spas/shopdetail.php'
    });
    const fIcon = createElementWithAttrs('div', {
        'class': 'f-icon',
        'innerHTML': icon
    });
    hero.appendChild(shopName);
    hero.appendChild(fIcon);
    
    // Header sub section
    const headerSub = createElement('smail', 'header-sub d-flex');
    
    const star = createElement('div', 'star d-flex align-items-center');
    star.innerHTML = '<i class="fa-solid fa-star"></i>';
    const averageRating = createElementWithAttrs('span', {
        'id': 'average-rating',
        'textContent': shopData.averageRating.toString()
    });
    star.appendChild(averageRating);
    
    const numberRating = createElement('div', 'number-rating');
    numberRating.innerHTML = '&#40; ';
    const ratingQuantity = createElementWithAttrs('span', {
        'id': 'rating-quantiy',
        'textContent': shopData.ratingQuantity.toString()
    });
    numberRating.appendChild(ratingQuantity);
    numberRating.appendChild(document.createTextNode(' đánh giá )'));
    
    headerSub.appendChild(star);
    headerSub.appendChild(numberRating);
    
    // Assemble header text
    headerText.appendChild(hero);
    headerText.appendChild(headerSub);
    
    // Assemble header card
    headerCard.appendChild(avtImg);
    headerCard.appendChild(headerText);
    
    return headerCard;
}

// Tạo shop information element
function createShopInformation(shopData) {
    const shopInformation = createElement('div', 'shop-information');
    
    // Information detail
    const iDetail = createElement('div', 'i-detail');
    
    // Address
    const address = createElement('div', 'i-item adress');
    address.innerHTML = '<i class="fa-solid fa-location-dot"></i> ';
    const addressSpan = createElementWithAttrs('span', {
        'id': 'address',
        'textContent': shopData.address
    });
    address.appendChild(addressSpan);
    
    // Working time
    const workingTime = createElement('div', 'i-item working-time');
    workingTime.innerHTML = '<i class="fa-solid fa-clock"></i> ';
    const workingTimeSpan = createElementWithAttrs('span', {
        'id': 'working-time',
        'textContent': shopData.workingTime
    });
    workingTime.appendChild(workingTimeSpan);
    
    iDetail.appendChild(address);
    iDetail.appendChild(workingTime);
    
    // Shop description
    const shopDescription = createElement('div', 'shop-description');
    const descriptionSpan = createElementWithAttrs('span', {
        'id': 'shop-description',
        'textContent': shopData.description
    });
    shopDescription.appendChild(descriptionSpan);
    
    shopInformation.appendChild(iDetail);
    shopInformation.appendChild(shopDescription);
    
    return shopInformation;
}

// Tạo call to action element
function createCallToAction() {
    const cardCallAction = createElement('div', 'card-call-action my-3 d-flex gap-3');
    
    const spaDetail = createElementWithAttrs('a', {
        'class': 'spa-detail main-color',
        'textContent': 'Chi tiết spa',
        href: '/fluffy/spas/shopdetail.php'
    });
    
    const bookService = createElementWithAttrs('a', {
        'class': 'book-service main-bg-color text-white',
        'textContent': 'Đặt lịch ngay',
        'href': '/fluffy/spas/bookingservice.php'
    });
    
    cardCallAction.appendChild(spaDetail);
    cardCallAction.appendChild(bookService);
    
    return cardCallAction;
}

// Hàm chính tạo shop card element
function createShopCardElement(shopData,isFav) {
    const shopCard = createElement('div', 'shop-card');
    
    // Tạo các phần tử con
    const headerCard = createHeaderCard(shopData, isFav);
    const shopInformation = createShopInformation(shopData);
    const servicesList = createServicesList(shopData.services);
    const callToAction = createCallToAction();
    
    // Append các phần tử con vào shop card
    shopCard.appendChild(headerCard);
    shopCard.appendChild(shopInformation);
    shopCard.appendChild(servicesList);
    shopCard.appendChild(callToAction);
    
    return shopCard;
}

// Hàm append shop card vào container
function appendShopCard(shopData, containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Container với id "${containerId}" không tồn tại`);
        return null;
    }
    
    const shopCardElement = createShopCardElement(shopData);
    container.appendChild(shopCardElement);
    
    return shopCardElement;
}

// Hàm append nhiều shop cards
function appendMultipleShopCards(shopsDataArray,isFav) {

    const mainContainer = document.getElementById('main-container');

    const container = createElement('div', 'shops-container d-flex flex-column align-items-center');
    
    shopsDataArray.forEach(shopData => {
        const shopCardElement = createShopCardElement(shopData, isFav);
        container.appendChild(shopCardElement);
    });
    mainContainer.append(container)
    return mainContainer;
}

// Hàm clear và render lại toàn bộ
 function renderShopCards(isFav) {
    
    // Clear container
    const mainContainer = document.getElementById('main-container');
    mainContainer.innerHTML = '';
    return appendMultipleShopCards(sampleShopData,isFav);
}

document.addEventListener('DOMContentLoaded', function(){
    const path = window.location.href;

    if(path.includes('me')){
        renderShopCards(true);
        console.log('ok');
    }else{
        renderShopCards();
    }
})

// Click shop yêu thích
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
