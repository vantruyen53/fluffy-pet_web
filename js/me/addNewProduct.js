function getToday(){
  const d = new Date();
  let year = d.getFullYear();
  let month = d.getMonth()+1;
  let day = d.getDate();

  return day+'/'+month+'/'+year;
}
function getProductData(){
    const pName = document.getElementById('p-name').value;
    const pPrice = document.getElementById('p-price').value;
    const img = document.getElementById('p-img').src;
    const dateUp = getToday();
    return product = {name: pName, price:pPrice, img: img, date: dateUp};
}

// Hàm tạo một hàng sản phẩm hoàn toàn bằng DOM
function createProductRow(data) {
  // Tạo thẻ tr
  const tr = document.createElement('tr');
  
  // Cột 1: Hình ảnh
  const tdImage = document.createElement('td');
  const divAvt = document.createElement('div');
  divAvt.className = 'avt';
  const img = document.createElement('img');
  img.src = data.img || '../image/unavatar.png';
  img.alt = '';
  img.className = 'img';
  divAvt.appendChild(img);
  tdImage.appendChild(divAvt);
  
  // Cột 2: Tên sản phẩm
  const tdName = document.createElement('td');
  tdName.textContent = data.name;
  
  // Cột 3: Giá
  const tdPrice = document.createElement('td');
  tdPrice.textContent = 'VND ';
  const spanPrice = document.createElement('span');
  spanPrice.className = 'price';

  const price = parseInt(data.price);
  const formatter  = new Intl.NumberFormat('en-US');
  const formattedNumber = formatter.format(price);

  spanPrice.textContent = formattedNumber;
  tdPrice.appendChild(spanPrice);
  
  // Cột 4: Ngày
  const tdDate = document.createElement('td');
  tdDate.textContent = data.date;
  
  // Cột 5: Nút Edit
  const tdEdit = document.createElement('td');
  const btnEdit = document.createElement('button');
  btnEdit.className = 'edit-product';
  btnEdit.setAttribute('data-id', product.id);
  const spanEdit = document.createElement('span');
  spanEdit.className = 'material-symbols-outlined';
  spanEdit.textContent = 'edit_square';
  btnEdit.appendChild(spanEdit);
  tdEdit.appendChild(btnEdit);
  
  // Cột 6: Nút Delete
  const tdRemove = document.createElement('td');
  const btnRemove = document.createElement('button');
  btnRemove.className = 'remove';
  btnRemove.setAttribute('data-id', product.id);
  const spanRemove = document.createElement('span');
  spanRemove.className = 'material-symbols-outlined';
  spanRemove.textContent = 'delete';
  btnRemove.appendChild(spanRemove);
  tdRemove.appendChild(btnRemove);
  
  // Gắn sự kiện
  btnEdit.addEventListener('click', function() {
    handleEdit(product.id, product);
  });
  
  // Thêm tất cả các cột vào tr
  tr.appendChild(tdImage);
  tr.appendChild(tdName);
  tr.appendChild(tdPrice);
  tr.appendChild(tdDate);
  tr.appendChild(tdEdit);
  tr.appendChild(tdRemove);
  
  return tr;
}


// Hàm thêm một sản phẩm đơn lẻ
function addProductRow() {
  const data = getProductData();
  const tbody = document.querySelector('#my-product table');
  const row = createProductRow(data);
  tbody.appendChild(row);

  closeModal();
}

// Xử lý sự kiện Edit
// function handleEdit(productId, product) {
//   console.log('Chỉnh sửa sản phẩm:', productId, product);
//   // Logic chỉnh sửa của bạn
// }



document.addEventListener('click', function(e){
  const removeBtn = e.target.closest(".remove");
  if(removeBtn){
    const row = removeBtn.parentElement.parentElement;
    row.style.display='none';
  }
})