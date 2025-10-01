// const { createElement } = require("react");

// const { cloneElement } = require("react");

const dataUser2 = [
  {
    topic: "Blog cá nhân",
    name: "Nguyễn Văn A",
    date: "20/10/2023",
    time: "10:30 AM",
    contentText:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    img: "../image/pet-accessory2.png",
    thisUser: false,
    saveBlog: true,
  },
  {
    topic: "Q&A",
    name: "Nguyễn Thị B",
    date: "3/10/2023",
    time: "9:30 AM",
    contentText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    img: "",
    thisUser: false,
    saveBlog: true,
  },
  {
    topic: "Sức khỏe",
    name: "Trần Văn A",
    date: "20/10/2023",
    time: "10:30 AM",
    contentText:
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    img: "../image/pet-accessory2.png",
    thisUser: false,
    saveBlog: true,
  },
  {
    topic: "Huấn luyện",
    name: "Văn Vui Vẻ",
    date: "20/10/2023",
    time: "10:30 AM",
    contentText:
      "Có cách nào cho chó ngừng sủa khi có người lạ đến không vậy mn?",
    img: "",
    thisUser: false,
    saveBlog: true,
  },
];

const path= window.location.href;
if(path.includes('blogsave')){
  loadBlogs(dataUser2, false, false);
} else if(path.includes('myblog')){
    const blogList = document.querySelector('.main-container');
    const lbl = createElement("div", "empty-lbl text-center");
    const txt = createElement("i", null, "* Bạn chưa đăng blog nào! *");
    lbl.appendChild(txt);

  function updateStatus() {  
    if (blogList.children.length <= 1) {
      blogList.appendChild(lbl);
      console.log('y')
    } else {
      lbl.style.display='none';
      console.log('n')
    }
  }
  updateStatus() 
}


const eventPage = document.querySelector(".list-menu-nav .event.active");

if (eventPage) {
  const lbl = document.createElement("div");
  lbl.className = 'empty-lbl text-center';
  const txt = document.createElement("i");
  txt.textContent = "* Chưa có sự kiện nào diễn ra *"
  lbl.appendChild(txt);
  const mainContainer = document.querySelector(".main-container");
  mainContainer.appendChild(lbl);
}

// Event Delegation - Gán sự kiện lên phần tử cha
document.body.addEventListener("click", function(e) {
  // Tìm phần tử .action-wrapper gần nhất (nếu click vào icon hoặc text bên trong)
  const btn = e.target.closest(".action-wrapper");
  
  const deleteBlog = e.target.closest('.delete-blog-btn')
  if(deleteBlog){
    deleteBlog.parentElement.closest('.blog-card').remove();
    updateStatus();
  }
  
  // Nếu không click vào .action-wrapper thì bỏ qua
  if (!btn) return;
  
  const icon = btn.querySelector("i");
  const countSpan = btn.querySelector("#count-like");
  const isActive = icon.classList.contains("active");
  
  // Xử lý nút LIKE
  if (btn.classList.contains("like")) {
    if (isActive) {
      icon.className = "fa-regular fa-thumbs-up";
      icon.classList.remove("active");
      let countLike = parseInt(countSpan.textContent);
      countLike--;
      countSpan.textContent = countLike;
    } else {
      icon.className = "fa-solid fa-thumbs-up active";
      let countLike = parseInt(countSpan.textContent);
      countLike++;
      countSpan.textContent = countLike;
    }
  }
  
  // Xử lý nút SAVE
  if (btn.classList.contains("save")) {
    if (isActive) {
      icon.className = "fa-regular fa-bookmark";
      icon.classList.remove("active");
    } else {
      icon.className = "fa-solid fa-bookmark active";
    }
  }
  
  // Xử lý nút COMMENT 
  if (btn.classList.contains("comment")) {
    // Toggle hiển thị phần comment
    const opentcomemtSystem = document.querySelector('.comment-system')
    opentcomemtSystem.style.display = 'flex';
  }
});

const closeComment= document.querySelector('.close-comment')
if(closeComment){
  closeComment.onclick = () =>{
  const opentcomemtSystem = document.querySelector('.comment-system');
  opentcomemtSystem.style.display='none';
}
}