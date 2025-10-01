const sdata = [
  {
    id: 1,
    shopName: 'Shop demo 1',
    avatar: '../image/unavatar.png'
  },
  {
    id: 1,
    shopName: 'Shop demo 1',
    avatar: '../image/unavatar.png'
  },
  {
    id: 2,
    shopName: 'Shop demo 2',
    avatar: '../image/unavatar.png'
  },
  {
    id: 3,
    shopName: 'Shop demo 3',
    avatar: '../image/unavatar.png'
  },
  {
    id: 4,
    shopName: 'Shop demo 4',
    avatar: '../image/unavatar.png'
  },
  {
    id: 5,
    shopName: 'Shop demo 5',
    avatar: '../image/unavatar.png'
  },
  {
    id: 6,
    shopName: 'Shop demo 6',
    avatar: '../image/unavatar.png'
  },
  {
    id: 7,
    shopName: 'Shop demo 7',
    avatar: '../image/unavatar.png'
  },
  {
    id: 8,
    shopName: 'Shop demo 8',
    avatar: '../image/unavatar.png'
  },
  {
    id: 9,
    shopName: 'Shop demo 9',
    avatar: '../image/unavatar.png'
  },
  {
    id: 10,
    shopName: 'Shop demo 10',
    avatar: '../image/unavatar.png'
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

function createFItem(sdata) {
  const fItem = createElement("div", "f-item");

  const btnFItem = createElementWithAttrs("a",{
    href: './shopdetail.php'
  });

  // Avatar
  const fItemAvt = createElement("div", "spa-avt", "");
  const img = createElementWithAttrs("img", {
    src: sdata.avatar,
    class: "img",
  });
  fItemAvt.appendChild(img);

  // Name
  const name = createElementWithAttrs('div', {
    class: "spa-name",
    textContent: sdata.shopName,
  });

  btnFItem.append(fItemAvt, name);
  fItem.appendChild(btnFItem);

  return fItem;
}

function renderFItem() {
  const container = document.querySelector(".f-list");

  for (let i = 0; i < sdata.length; i++) {
    container.appendChild(createFItem(sdata[i])); 
  }
}

renderFItem();
