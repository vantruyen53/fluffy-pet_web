const sellProduct = document.getElementById('post-btn');
const modalOverlay = document.querySelector('.sell-product-container');
let selectedImage = null;
if(sellProduct){
    sellProduct.onclick = () =>{
        modalOverlay.style.display = 'flex';
        modalOverlay.innerHTML = `
        <div class="modal-form position-relative">
                <div class="header-modal d-flex align-items-center border-bottom">
                    <div class="title text-center">Đăng phụ kiện</div>
                    <button onclick='closeModal()' class="button close-form"><span class="material-symbols-outlined">cancel</span></button>
                </div>
                <div action="" class="main-modal">
                    <div class='p-img-container w-50'>
                        <div class="p-img w-100">
                        </div>
                        <input type="file" id="fileInputFloat" class="d-none" accept="image/*">
                        <label class="add-img main-bg-color text-white" for="fileInputFloat">
                            <span class="material-symbols-outlined">image_arrow_up</span>
                        </label>
                    </div>
                    <div class="p-infor w-50">
                        <div class="input-containter">
                            <textarea name="p-name" id="p-name" placeholder="Tên phụ kiện"></textarea>
                            <input type="text" id='p-price' class="p-price" placeholder="Giá phụ kiện">
                        </div>
                        <div class="up-p">
                            <button type='button' onclick='addProductRow()' class="up-p-btn button main-bg-color text-white">Bán</button>
                        </div>
                    </div>
                </div>
        </div>`
        chooseFile();
    }
} else{
    console.log('fail')
}

function resetModal(){
    selectedImage = null;
    const fileInput = document.getElementById("fileInputFloat");
    if (fileInput) {
        fileInput.value = "";
    }
}

function closeModal(){
    modalOverlay.style.display = 'none';
    modalOverlay.innerHTML = '';

    resetModal();
}

/* -----------------------------------------Add img----------------------------------------- */
// Xử lý khi chọn file
function chooseFile(){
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
}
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
  const previewContainer = document.querySelector(".p-img");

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
                            <img id="p-img" class="img" src="${selectedImage.src}" alt="${selectedImage.name} id="img-content-blog">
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

function postProduct(){
    const data = [
        {
            username: 'Văn Vui Vẻ',
            role: "my-product", 
            productname: document.getElementById('p-name').value,
            price: document.getElementById('p-price').value,
            img: selectedImage.src
        }
    ]
    console.log(data);
    renderProductCards(data);
    // updateStatus();
    closeModal();
}