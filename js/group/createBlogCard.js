const interactionIcons = [
    { 
        classBTn: 'like button',
        title: 'Thích',
        classIcon: "fa-regular fa-thumbs-up", 
        lableTxt: "Lượt thích",
        lblClass: "count-like",
        spanId: "count-like",
        count: 0
    },
    { 
        classBTn: 'comment button',
        title: 'Bình luận',
        classIcon: "fa-regular fa-comment", 
        lableTxt: "Bình luận",
        lblClass: "count-coment",
        spanId: "count-coment",
        count: 0
    },
    { 
        classBTn: 'share button',
        title: 'Chia sẻ',
        classIcon: "fa-solid fa-share", 
        lableTxt: null,
        countLike: null
    },
    { 
        classBTn: 'save button',
        title: 'Lưu',
        classIcon: "fa-regular fa-bookmark", 
        lableTxt: null,
        countLike: null 
    }
];

const dataUser = [
    {
        topic: "Blog cá nhân",
        name: "Nguyễn Văn A",
        date: "20/10/2023",
        time: "10:30 AM",
        contentText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        img: "../image/pet-accessory1.jpg",
        saveBlog: false
    },
    {
        topic: "Q&A",
        name: "Nguyễn Thị B",
        date: "3/10/2023",
        time: "9:30 AM",
        contentText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        img: "",
        saveBlog: false
    },
    {
        topic: "Sức khỏe",
        name: "Trần Văn A",
        date: "20/10/2023",
        time: "10:30 AM",
        contentText: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        img: "../image/pet-accessory2.png",
        saveBlog: false
    },
    {
        topic: "Huấn luyện",
        name: "Văn Vui Vẻ",
        date: "20/10/2023",
        time: "10:30 AM",
        contentText: "Có cách nào cho chó ngừng sủa khi có người lạ đến không vậy mn?",
        img: "",
        thisUser: true,
        saveBlog: false
    },
    {
        topic: "Q&A",
        name: "Nguyen Minh D",
        date: "20/10/2023",
        time: "10:30 AM",
        contentText: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        img: "../image/pet-post-2.jpg",
        saveBlog: false
    },
    {
        topic: "Blog cá nhân",
        name: "Thanh Thảo",
        date: "20/10/2023",
        time: "10:30 AM",
        contentText: "Dunt ut labore et dolore magna aliqua.",
        img: "../image/pet-post-3.jpg",
        saveBlog: false
    },
    {
        topic: "Q&A",
        name: "Văn Vui Vẻ",
        date: "20/10/2023",
        time: "10:30 AM",
        contentText: "Làm sao để chó không kéo dây khi đi dạo?",
        img: "",
        thisUser: true,
        saveBlog: false
    },
    {
        topic: "Huấn luyện",
        name: "Nguyễn Văn A",
        date: "20/10/2023",
        time: "10:30 AM",
        contentText: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        img: "../image/pet-post-5.jpg",
        saveBlog: false
    },
    {
        topic: "Sức khỏe",
        name: "Nguyễn Văn A",
        date: "20/10/2023",
        time: "10:30 AM",
        contentText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        img: "../image/pet-accessory3.jpg",
        saveBlog: false
    },
    {
        topic: "Blog cá nhân",
        name: "Nguyễn Văn A",
        date: "20/10/2023",
        time: "10:30 AM",
        contentText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        img: "../image/pet-post-1.jpg",
        saveBlog: false
    },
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

function createHeder(data){
    const header = createElement("div", "header  d-flex gap-3");

    const avt = createElement("div", "b-avt");
    const img = createElementWithAttrs("img", {
        src: '../image/unavatar.png',
        class: "img",
    });
    avt.appendChild(img);

    const blogInfo = createElement("div", "blog-info");
    let hero = createElement("div", "topic");

    if(!data.thisUser){
        const heroTxt = createElement("div", "hero-txt", data.topic);
        hero.append(heroTxt);
    } else {
        hero = createElement("div", "topic d-flex justify-content-betwwen");
        const heroTxt = createElement("div", "hero-txt", data.topic);
        const deleteBtn = createElement("button", "delete-blog-btn");
        const deleteIcon = createElement("i", "fa-solid fa-trash-can");
        deleteBtn.appendChild(deleteIcon);
        hero.append(heroTxt, deleteBtn);
    }

    const blogger = createElement("small", "blogger d-flex gap-2 align-items-center");
    const name = createElement("span", "name", data.name)
    const date = createElement("span", "date", data.date);
    const time = createElement("span", "time", data.time);
    blogger.append(name, date, time);
    blogInfo.append(hero, blogger);

    header.append(avt, blogInfo);
    return header;
}

function createBody(data){
    const body = createElement("div", "body");

    const content = createElement("div", "content");
    const contentTxt = createElement("div", "text my-3", data.contentText);

    if (data.img) {
        const contentImg = createElement('div', 'image-content');
        const img = createElementWithAttrs("img", {
            src: data.img,
            class: "img",
        });
        contentImg.appendChild(img);
        content.append(contentTxt, contentImg);
    } else {
        content.appendChild(contentTxt);
    }

    const interaction = createElement("div", "interaction d-flex justify-content-between ");
    
    interactionIcons.forEach(icon => {
        const wpr = createElement("button", `action-wrapper ${icon.classBTn}`);
        wpr.setAttribute("title", icon.title);
        
        let i = createElement("i", icon.classIcon);

        if(icon.classBTn.includes('save') && data.saveBlog){
            i.className = 'fa-solid fa-bookmark active';
        }
        wpr.appendChild(i);

        if(icon.lableTxt){
            const lbl = createElement("label", icon.lblClass, icon.lableTxt);
            const lblSpan = createElementWithAttrs("span", {
                id: icon.spanId,
                textContent: icon.count
            });
            wpr.appendChild(lblSpan);
            wpr.appendChild(lbl);
        }

        interaction.appendChild(wpr);
    });

    body.append(content, interaction);
    return body;
}

function createBlogCard(data){
    const blogCard = createElement("div", "blog-card");
    const header = createHeder(data);
    const body = createBody(data);
    blogCard.append(header, body);
    return blogCard;
}

function loadBlogs(datas,isMyBlog = false, isSave = false){
    console.log(!isMyBlog, isSave)
    if(!isMyBlog || !isSave){
        const mainContainer = document.querySelector(".main-container");

        const blogContainer = document.querySelector(".blog-container");

        if(blogContainer){
            datas.forEach(data => {
                const blogCard = createBlogCard(data);
                blogContainer.appendChild(blogCard);
            });
            mainContainer.appendChild(blogContainer);
        }else{
            const blogContainer = createElement("div", "blog-container");
            datas.forEach(data => {
                const blogCard = createBlogCard(data);
                blogContainer.appendChild(blogCard);
            });
            mainContainer.appendChild(blogContainer);
        }
    }
}
document.addEventListener('DOMContentLoaded', function(){
    const path = window.location.href;
    if(!path.includes('myblog') && !path.includes('blogsave') ){
        console.log('goi lan 1');
        loadBlogs(dataUser);
    }
})