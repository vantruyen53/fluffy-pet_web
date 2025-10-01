// import formattedNumber from '../sit.js';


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

function createcardSelected(){
    const card = createElement('div', 'service-booked d-flex gap-3 pb-3');

    const imgFrame = createElement('div', 's-img');
    const img = createElementWithAttrs('img', {
        'class': 'img',
        'src': '../image/unimg.jpg',
    });
    imgFrame.appendChild(img);

    const details = createElementWithAttrs('div',{
        'class': 'des-service d-flex flex-column justify-content-between',
        'style': 'flex:1'
    }); 
    const name = createElement('div', 'service-name', 'Dịch vụ demo');

    const thub = createElement('div', 'thub d-flex justify-content-between align-items-end');
    const price = createElement('div', 'price', 'VND');
    const spanPrice = createElement('span','price',' 200000');
    price.appendChild(spanPrice);

    const btnDelete = createElement('button', 'delele-service d-flex align-items-center');
    const spanIcon = createElement('span', 'material-symbols-outlined', 'delete');
    btnDelete.appendChild(spanIcon);

    thub.append(price, btnDelete);
    details.append(name, thub);

    card.append(imgFrame, details);
    return card;
}

function updateStatus() {
  const serviceList = document.querySelector('.list-services');
  const statusDiv = document.querySelector('.status');

  if (serviceList.children.length <= 1) {
    statusDiv.style.display = 'block';
  } else {
    statusDiv.style.display = 'none';
  }
}

document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('click', () => {
    const bookedContainer = document.querySelector('.list-services');
    const newCard = createcardSelected();
    bookedContainer.appendChild(newCard);
    
    updateStatus();
    formattedNumber();
  })
})

document.querySelector('.list-services').addEventListener('click', (event) => {
  if (event.target.classList.contains('delete-service') || event.target.closest('.delele-service')) {

    const cardToDelete = event.target.closest('.service-booked');
    if (cardToDelete) {
      cardToDelete.remove();
      updateStatus();
    }
    event.preventDefault();
    event.stopPropagation();
  }
})


document.getElementById('check-to-book').addEventListener('click', function() {
  document.querySelector('.modal-check').style.display = 'flex';
});


