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

function createRatingItem(){
    const ratingItem = createElement('div', 'rating-item d-flex align-items-center gap-3');

    const avt = createElement('div', 'avt');
    const img = createElementWithAttrs('img', {
        src : '../image/unavatar.png',
        alt : 'avatar',
        class : 'img'
    });
    avt.appendChild(img);

    

    const ratingContent = createElement('div', 'content', null);
    const cusName = createElement('div', 'cus-name pb-1', 'Nguyễn Văn A');
    const ratingText = createElement('div', 'text pb-1', 'Dịch vụ rất tốt, nhân viên nhiệt tình, sẽ ủng hộ lần sau ');

    const moreInfor = createElement('div', 'more-infor');
    const serviceName = createElement('div', 'service-name', 'Dịch vụ:');
    const spanService = createElement('span', '', 'Tắm + Cắt lông');
    serviceName.appendChild(spanService);

    const ratingStar = createElement('div', 'rating-star d-flex');

    for(let i = 0; i < 5; i++){
        const star = createElement('div', 'star-item',undefined);
        const starIcon = createElement('span', 'fa-solid fa-star', undefined);
        star.appendChild(starIcon);
        ratingStar.appendChild(star);
    }

    const ratingDate = createElement('div', 'date', '12/10/2023');

    moreInfor.append(serviceName, ratingStar, ratingDate);
    ratingContent.append(cusName, ratingText, moreInfor);

    ratingItem.append(avt, ratingContent);

    return ratingItem;
}

function createCusFeedBack(page){
    const cusFeedBack = createElement('div', 'customer-feedback');

        const title = createElement('h5', 'title', 'Đánh giá từ khách hàng');
        const titleIcon = createElement('i', 'fa-solid fa-star', null);
        title.appendChild(titleIcon);

        cusFeedBack.appendChild(title);

        const ratingList = createElement('div', 'rating-list');

        for(let i = 0; i < 15; i++){
            const ratingItem = createRatingItem();
            ratingList.appendChild(ratingItem);
        }
        cusFeedBack.appendChild(ratingList);
        return cusFeedBack;  
}