  document.querySelector(".add-blog-containter").innerHTML = `
  <div class="modal-form position-relative">
            <div class="form-item input-blog-content flex-column ">
                <div class="header-modal d-flex">
                    <div class="title">Tạo Blog</div>
                    <button onclick="closeModal()" class="button close-form"><span class="material-symbols-outlined">cancel</span></button>
                </div>
                <form class="main-modal d-flex flex-column">
                    <div class="blog-hero d-flex gap-3">
                        <div class="avt-user"><img class="img" src="../image/unavatar.png" alt=""></div>
                        <div class="blog-infor">
                            <button class="button" id="select-topic-btn"><span id="topic-name">Chọn chủ đề</span><span class="material-symbols-outlined">arrow_right</span></button>
                            <div class="user-name">Văn A</div>
                        </div>
                    </div>
                    <div class="blog-content">
                        <textarea name="" id="text-content" placeholder="Bạn cần đăng gì?"></textarea>
                        <div class="img-content-blog position-relative">
                        </div>
                    </div>
                </form>
                <div class="footer-modal d-flex flex-column">
                    <div class="select-img d-flex">
                        <input type="file" id="fileInputFloat" class="d-none" accept="image/*">
                        <label class="ms-auto main-color py-2" for="fileInputFloat"><i class="fa-solid fa-images"></i></label>
                    </div>
                    <button onclick="postBlog()" id="add-blog" class="button main-bg-color text-white py-2">Đăng</button>
                </div>
            </div>
            <div class="form-item select-topic">
                <div class="header-modal d-flex">
                    <button class="button back-to-add-blog-form d-flex align-items-center"><span class="material-symbols-outlined">arrow_circle_left</span></button>
                    <div class="title">Chọn chủ đề</div>
                </div>
                <form action="" class="main-modal">
                    <div class="ques">Bạn muốn đăng blog về chủ đề gì?</div>
                    <div class="input-wrp mt-3">
                        <label for="">Chăm sóc</label>
                        <input type="radio" name="topic" id="input-topic" value="Chăm sóc">
                    </div>
                    <div class="input-wrp">
                        <label for="">Huấn luyện</label>
                        <input type="radio" name="topic" id="input-topic" value="Huấn luyện">
                    </div>
                    <div class="input-wrp">
                        <label for="">Sức khỏe</label>
                        <input type="radio" name="topic" id="input-topic" value="Sức khỏe">      
                    </div>
                    <div class="input-wrp">
                        <label for="">Q&A</label>
                        <input type="radio" name="topic" id="input-topic" value="Q&A">                       
                    </div>
                </form>
            </div>
        </div>`
document.querySelector("#post-btn").onclick = (e) => {
  e.preventDefault();
  const modalOverlay = document.querySelector(".add-blog-containter");
  modalOverlay.style.display = 'flex';
}


function closeModal(){
  document.querySelector(".add-blog-containter").style.display = "none";
  resetForm();
};

const selectTopic = document.getElementById("select-topic-btn");
if (selectTopic) {
  selectTopic.onclick = (e) => {
    e.preventDefault();
    document.querySelector(".select-topic").style.width = "100%";
  };
}
document.querySelector(".back-to-add-blog-form").onclick = () => {
  document.querySelector(".select-topic").style.width = "0";
};
document.querySelectorAll("#input-topic").forEach((inputItem) => {
  inputItem.onclick = () => {
    document.getElementById("topic-name").innerText = inputItem.value;
    document.querySelector(".select-topic").style.width = "0";
  };
});


/* -----------------------------------------Add img----------------------------------------- */
let selectedImage = null;

// Reset form
function resetForm() {
document.getElementById('topic-name').innerText= 'Chọn chủ đề'
  document.getElementById("text-content").value = "";
  selectedImage = null;
  renderImagePreview();
  const fileInput = document.getElementById("fileInputFloat");
  if (fileInput) {
    fileInput.value = "";
  }
}
// Xử lý khi chọn file
document
  .getElementById("fileInputFloat")
  .addEventListener("change", function (e) {
    const files = e.target.files;

    if (files && files.length > 0) {
      const file = files[0];

      if (file.type.startsWith("image/")) {
        addImageToPreview(file);
      }
    }
  });
// Thêm ảnh vào preview
function addImageToPreview(file) {
  const reader = new FileReader();
  const imgId = Date.now() + "-" + Math.random();

  reader.onload = function (e) {
    selectedImage = {
      id: imgId,
      file: file,
      src: e.target.result,
      name: file.name,
      size: formatFileSize(file.size),
    };

    renderImagePreview();
  };

  reader.readAsDataURL(file);
}
// Render preview ảnh
function renderImagePreview() {
  const previewContainer = document.querySelector(".img-content-blog");

  if (!previewContainer) {
    console.error("Không tìm thấy container");
    return;
  }

  if (selectedImage) {
    previewContainer.innerHTML = `
                    <div class="position-relative">
                        <button type="button" 
                                class="button position-absolute text-end remove-img-content-blog"
                                onclick="removeImage()"
                                style="top: 5px; right: 5px; z-index: 10;">
                            ✕
                        </button>
                        <div>
                            <img src="${selectedImage.src}" alt="${selectedImage.name} id="img-content-blog">
                        </div>
                    </div>
                `;
  } else {
    previewContainer.innerHTML = "";
  }
}

// XÓA ảnh - Hàm này KHÔNG cần tham số e vì gọi từ onclick
function removeImage() {
  selectedImage = null;
  renderImagePreview();

  const fileInput = document.getElementById("fileInputFloat");
  if (fileInput) {
    fileInput.value = "";
  }
}

// Format kích thước file
function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

function postBlog(){
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth()+1;
    const day = today.getDate();

    const hours = today.getHours();
    const minutes = today.getMinutes();

    const data = [
        {
            topic: document.getElementById('topic-name').textContent,
            name : document.querySelector('.user-name').textContent,
            contentText : document.getElementById('text-content').value || null,
            img: selectedImage.src || null,
            date: `${day}/${month}/${year}`,
            time: `${hours}:${minutes}`,
            thisUser: true
        }
    ]
    console.log(data);
    loadBlogs(data);
    updateStatus();
    closeModal();
}
