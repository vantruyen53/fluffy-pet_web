formatFileSize();
let selectedImage = null;
function upImg(){
    const inputFile = document.getElementById("fileInputFloat");
    if(inputFile){
      inputFile.addEventListener("change", function (e) {
          const files = e.target.files;

          if (files && files.length > 0) {
          const file = files[0];

          if (file.type.startsWith("image/")) {
              addImageToPreview(file);
          }
          }
      });
    }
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
function renderImagePreview() {
    const previewContainer = document.querySelector(".avt img");

    previewContainer.src = selectedImage.src
}
function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}
upImg();


/* ***********************************************Thêm mới thú cưng*********************************************** */
function createNewPet(petname){
  const li = document.createElement('li');

  const petItem = document.createElement('div');
  petItem.className = 'pet-item d-flex align-items-center gap-3 mb-3';

  const imgBtn = document.createElement('button');
  imgBtn.className = 'pet-avt';

  const img = document.createElement('img');
  img.className = 'img';
  img.src = '../image/unavatar.png';

  imgBtn.appendChild(img)

  const petName = document.createElement('div');
  petName.className = 'pet-name';
  petName.textContent = petname;

  petItem.append(imgBtn, petName)

  li.appendChild(petItem)

  return li;
}

function addNewPetIntoList(petname){
  const listPets = document.querySelector('.list-pets .main-list');
  listPets.appendChild(createNewPet(petname));
}
// Viết hoa chữ cái đầu của mỗi từ
function capitalizeWords(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
function getName(){
  const input = document.getElementById('input-pet-name');
  const petName = input.value;

  input.value = '';
  return petName;
}

const btn = document.querySelector('.add-new-pet-btn');
if(btn){
  btn.onclick = () =>{
    const btnIcon = btn.querySelector('.material-symbols-outlined');
    // console.log(btnIcon)

    const input = document.getElementById('input-pet-name');
    input.classList.toggle('open');
    const isOpen = input.classList.contains('open');

    if(isOpen){
      btnIcon.innerHTML = 'check';
    }else{
      btnIcon.innerHTML = 'add';
      const petname = capitalizeWords(getName())
      addNewPetIntoList(petname)
    }
  }
}

/* ***********************************************Thêm mới vaccin*********************************************** */
function createNewVaccin(vaccin){
  const li =  document.createElement('li');
  li.className = 'vc-item';
  li.textContent = vaccin;

  return li;
}

function addNewVaccinIntoList(vaccin){
  const listVaccin = document.querySelector('.vaccination-container ul');
  const liItem = createNewVaccin(vaccin);
  listVaccin.appendChild(liItem);
}
// Viết hoa chữ cái đầu tiên của chuỗi
function capitalizeFirst(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
function getVaccinValue(){
  const input = document.getElementById('input-vaccin');
  const value = input.value;
  
  input.value = '';
  return value;
}

function addNewAccin(){
  const value = getVaccinValue();
  const capitalizeFirstValue = capitalizeFirst(value)
  addNewVaccinIntoList(capitalizeFirstValue)
}

/* ***********************************************Thêm mới nhật ký*********************************************** */
function getToday(){
  const d = new Date();
  let year = d.getFullYear();
  let month = d.getMonth()+1;
  let day = d.getDate();

  return day+'/'+month+'/'+year;
}

function createDiary(content){
  const diaryitem = document.createElement('div');
  diaryitem.className = 'diary-item';

  const infor = document.createElement('div');
  infor.className = 'diary-infor';

  const date = document.createElement('div');
  date.className = 'diary-date';
  date.textContent = getToday();

  const txt = document.createElement('div');
  txt.className = 'diary-text';
  txt.textContent = content;

  infor.append(date, txt)

  const remove = document.createElement('button');
  remove.className = 'remove-diary';
  
  const reIcon = document.createElement('span');
  reIcon.className = 'material-symbols-outlined';
  reIcon.textContent = 'close';

  remove.appendChild(reIcon)

  diaryitem.append(infor,remove)

  remove.onclick = () =>{
    diaryitem.style.display = 'none';
  }

  return diaryitem;
}

function addNewDiaryToList(content){
  const listDiary = document.querySelector('.diary-container');
  listDiary.appendChild(createDiary(content))
}

function getDiaryContent(){
  const input = document.getElementById('input-diary');
  const content = capitalizeFirst(input.value);
  input.value = '';
  return content
}

function addNewDiary(){
  addNewDiaryToList(getDiaryContent());
}


/* ***********************************************Xóa nhật ký*********************************************** */
const closeBtn = document.querySelectorAll(".remove-diary");
if(closeBtn){
  closeBtn.forEach(btn => {
    btn.onclick = () =>{
      const par= btn.parentElement;
      par.style.display = 'none';
    }
  });
}

/* ***********************************************Update nhãn giá trống*********************************************** */
//   const blogList = document.querySelector('.main-container');
//   const lbl = document.createElement("div");
//   lbl.className = 'empty-lbl text-center';
//   const txt = document.createElement("i");
//   txt.textContent = "* Bạn chưa đăng blog nào! *"
//   lbl.appendChild(txt);

// function updateStatus() {  
//   if(blogList){
//     if (blogList.children.length <= 1) {
//       blogList.appendChild(lbl);
//       console.log('y')
//     } else {
//       lbl.style.display='none';
//       console.log('n')
//     }
//   }
// }


/* ***********************************************Load blog saved*********************************************** */
// document.addEventListener('DOMContentLoaded', function(){
//   const path = window.location.href;
//   if(path.includes('blogsaved')){
//     loadBlogs(dataUser2);
//   }
// })