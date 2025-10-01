// ========== TẠO CHAT ITEM TRONG SIDEBAR ==========
function createChatItem(shopData) {
    const chatItem = document.createElement('div');
    chatItem.className = 'chat-item d-flex chat-to-shop';
    chatItem.dataset.shopId = shopData.id || '';
    
    const avatarContainer = document.createElement('div');
    avatarContainer.className = 'avatar-container';
    
    const avatarItem = document.createElement('div');
    avatarItem.className = 'avatar-item';
    
    const avatarImg = document.createElement('img');
    avatarImg.src = shopData.avatar || '../image/unavatar.png';
    avatarImg.alt = '';
    avatarImg.className = 'avatar-shop';
    
    avatarItem.appendChild(avatarImg);
    avatarContainer.appendChild(avatarItem);
    
    const chatInfor = document.createElement('div');
    chatInfor.className = 'chat-infor';
    
    const shopName = document.createElement('div');
    shopName.className = 'shop-name';
    const shopNameSpan = document.createElement('span');
    shopNameSpan.textContent = shopData.name || 'Shop Demo';
    shopName.appendChild(shopNameSpan);
    
    const chatPreview = document.createElement('div');
    chatPreview.className = 'chat-preview';
    const lastMessageSpan = document.createElement('span');
    lastMessageSpan.className = 'last-message';
    chatPreview.appendChild(lastMessageSpan);
    chatPreview.appendChild(document.createTextNode(shopData.lastMessage || ''));
    
    chatInfor.appendChild(shopName);
    chatInfor.appendChild(chatPreview);
    
    chatItem.appendChild(avatarContainer);
    chatItem.appendChild(chatInfor);
    
    console.log('4 - tao chat item thanh cong')

    return chatItem;
}

// ========== THÊM CHAT ITEM VÀO SIDEBAR ==========
function addChatItemToSidebar(shopData) {
    const chatList = document.createElement('div');
    chatList.className = 'chat-list';
    // if (!chatList) return;
    
    // Kiểm tra xem shop đã có trong list chưa
    // const existingItem = chatList.querySelector(`[data-shop-id="${shopData.id}"]`);
    // if (existingItem) {
    //     // Nếu đã có thì cập nhật last message
    //     const lastMessageSpan = existingItem.querySelector('.last-message');
    //     if (lastMessageSpan && shopData.lastMessage) {
    //         lastMessageSpan.nextSibling.textContent = shopData.lastMessage;
    //     }
    //     return existingItem;
    // }
    console.log('5- them chat item vào chat list')
    const chatItem = createChatItem(shopData);
    chatList.appendChild(chatItem);
    console.log(' 6 - them chat vào chat list item thanh cong')

    return chatItem;
}

// ========== TẠO TIN NHẮN ĐẾN (FROM USER) ==========
function createFromMessage(content, timestamp) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'from-message border rounded p-2 my-2 text-wrap text-break';
    
    const textNode = document.createTextNode(content);
    messageDiv.appendChild(textNode);
    
    const timeSmall = document.createElement('small');
    timeSmall.className = 'd-block text-end';
    timeSmall.style.fontSize = '0.7rem';
    timeSmall.textContent = timestamp || getCurrentTimestamp();
    
    messageDiv.appendChild(timeSmall);
    
    return messageDiv;
}

// ========== TẠO TIN NHẮN ĐI (TO SHOP) ==========
function createToMessage(content, timestamp) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'to-message border rounded p-2 my-2 text-wrap text-break';
    
    const textNode = document.createTextNode(content);
    messageDiv.appendChild(textNode);
    
    const timeSmall = document.createElement('small');
    timeSmall.className = 'd-block text-end';
    timeSmall.style.fontSize = '0.7rem';
    timeSmall.textContent = timestamp || getCurrentTimestamp();
    
    messageDiv.appendChild(timeSmall);
    
    return messageDiv;
}

// ========== THÊM TIN NHẮN VÀO MESSAGE CONTENT ==========
function addMessageToContent(messageElement) {
    const messageContent = document.querySelector('.messge-content');
    if (!messageContent) return;
    
    messageContent.appendChild(messageElement);
    
    // Scroll xuống dưới cùng
    messageContent.scrollTop = messageContent.scrollHeight;
}

// ========== TẠO SIDEBAR ==========
function createSidebar(shopdata) {
    const sidebar = document.createElement('div');
    sidebar.className = 'sidebar';
    
    // console.log('goi them chat list')
    sidebar.appendChild(addChatItemToSidebar(shopdata));

    console.log('7 - thêm chat list vào sidebar thành công')
    
    return sidebar;
}

// ========== TẠO CHAT HEADER ==========
function createChatHeader(shopName) {
    const chatHeader = document.createElement('div');
    chatHeader.className = 'chat-header d-flex align-items-center w-100';
    
    const backButton = document.createElement('button');
    backButton.className = 'back-current-shop';
    const backIcon = document.createElement('i');
    backIcon.className = 'fa-solid fa-arrow-left';
    backButton.appendChild(backIcon);
    
    const shopNameChatting = document.createElement('p');
    shopNameChatting.className = 'shop-name-chatting';
    const shopNameChattingSpan = document.createElement('span');
    shopNameChattingSpan.textContent = shopName || 'Shop';
    shopNameChatting.appendChild(shopNameChattingSpan);
    
    const menuBtn = document.createElement('button');
    menuBtn.id = 'menu-btn';
    menuBtn.style.display = 'none';
    menuBtn.style.background = 'none';
    menuBtn.style.border = 'none';
    menuBtn.style.fontSize = '18px';
    menuBtn.style.cursor = 'pointer';
    menuBtn.textContent = '☰';
    menuBtn.onclick = function() { 
        if (typeof toggleSidebar === 'function') {
            toggleSidebar();
        }
    };
    
    chatHeader.appendChild(backButton);
    chatHeader.appendChild(shopNameChatting);
    chatHeader.appendChild(menuBtn);
    
    return chatHeader;
}

// ========== TẠO MESSAGE CONTENT ==========
function createMessageContent() {
    const messageContent = document.createElement('div');
    messageContent.className = 'messge-content overflow-y d-flex flex-column mt-2';
    
    return messageContent;
}

// ========== TẠO IMAGE ITEM ==========
function createImageItem(imageSrc) {
    const imgItem = document.createElement('div');
    imgItem.className = 'img-item position-relative';
    
    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-img p-0';
    const removeIcon = document.createElement('i');
    removeIcon.className = 'fa-solid fa-xmark';
    removeBtn.appendChild(removeIcon);
    
    // Xử lý xóa ảnh
    removeBtn.onclick = function() {
        imgItem.remove();
        // Kiểm tra nếu không còn ảnh nào thì ẩn input-img
        const listImg = document.querySelector('.list-img');
        if (listImg && listImg.children.length === 0) {
            const inputImg = document.querySelector('.input-img');
            if (inputImg) {
                inputImg.style.display = 'none';
            }
        }
    };
    
    const imgDiv = document.createElement('div');
    imgDiv.className = 'img';
    const img = document.createElement('img');
    img.src = imageSrc;
    img.alt = '';
    imgDiv.appendChild(img);
    
    imgItem.appendChild(removeBtn);
    imgItem.appendChild(imgDiv);
    
    return imgItem;
}

// ========== THÊM ẢNH VÀO LIST-IMG ==========
function addImageToList(imageSrc) {
    const listImg = document.querySelector('.list-img');
    const inputImg = document.querySelector('.input-img');
    
    if (!listImg || !inputImg) return;
    
    const imgItem = createImageItem(imageSrc);
    listImg.appendChild(imgItem);
    
    // Hiển thị input-img nếu đang ẩn
    inputImg.style.display = 'block';
}

// ========== TẠO CHAT INPUT ==========
function createChatInput() {
    const chatInput = document.createElement('div');
    chatInput.className = 'chat-input w-100';
    
    // Tạo input-img
    const inputImg = document.createElement('div');
    inputImg.className = 'input-img border-bottom mb-2';
    inputImg.style.display = 'none'; // Ẩn mặc định
    
    const closeInputImg = document.createElement('div');
    closeInputImg.className = 'close-input-img d-flex mb-2';
    const closeIcon = document.createElement('i');
    closeIcon.className = 'fa-solid fa-xmark ms-auto';
    closeInputImg.appendChild(closeIcon);
    
    // Xử lý đóng input-img
    closeIcon.onclick = function() {
        inputImg.style.display = 'none';
        const listImg = inputImg.querySelector('.list-img');
        if (listImg) {
            listImg.innerHTML = ''; // Xóa tất cả ảnh
        }
    };
    
    const imgContainer = document.createElement('div');
    imgContainer.className = 'img-container';
    
    const addImgBtn = document.createElement('button');
    addImgBtn.className = 'add-img mb-0 mx-2';
    const addImgIcon = document.createElement('i');
    addImgIcon.className = 'fa-solid fa-images';
    addImgBtn.appendChild(addImgIcon);
    
    const listImg = document.createElement('div');
    listImg.className = 'list-img';
    
    imgContainer.appendChild(addImgBtn);
    imgContainer.appendChild(listImg);
    
    inputImg.appendChild(closeInputImg);
    inputImg.appendChild(imgContainer);
    
    // Tạo input-message
    const inputMessage = document.createElement('div');
    inputMessage.className = 'input-message d-flex align-items-center';
    
    const inputField = document.createElement('input');
    inputField.type = 'text';
    inputField.name = 'input-message';
    inputField.id = 'input-message';
    
    const sendBtn = document.createElement('button');
    sendBtn.className = 'send-message';
    sendBtn.id = 'send-message';
    const sendIcon = document.createElement('span');
    sendIcon.className = 'material-symbols-outlined';
    sendIcon.textContent = 'send';
    sendBtn.appendChild(sendIcon);
    
    inputMessage.appendChild(inputField);
    inputMessage.appendChild(sendBtn);
    
    chatInput.appendChild(inputImg);
    chatInput.appendChild(inputMessage);
    
    return chatInput;
}

// ========== TẠO CHAT MAIN ==========
function createChatMain(shopName) {
    const chatMain = document.createElement('div');
    chatMain.className = 'chat-main position-relative h-100 d-flex flex-column';
    
    const chatHeader = createChatHeader(shopName);
    const messageContent = createMessageContent();
    const chatInput = createChatInput();
    
    chatMain.appendChild(chatHeader);
    chatMain.appendChild(messageContent);
    chatMain.appendChild(chatInput);
    
    return chatMain;
}

// ========== TẠO TOÀN BỘ CHAT CONTAINER ==========
function createChatContainer(shopdata) {
    const chatContainer = document.createElement('div');
    chatContainer.className = 'chat-container d-flex w-100';
    
    console.log('3- tao sidebar')
    const sidebar = createSidebar(shopdata);
    console.log('8 - tao sidebar thanh cong')

    console.log('9 - tạo chat main')
    const chatMain = createChatMain(shopdata);
    
    chatContainer.appendChild(sidebar);
    chatContainer.appendChild(chatMain);
    
    return chatContainer;
}

// ========== KHỞI TẠO CHAT HỆ THỐNG ==========
function initChatSystem(initialShopName) {
    const container = document.createElement('div');
    container.className = 'shop-chat-block';

    const headerChatContainer = document.createElement('div');
    headerChatContainer.className = 'header-chat-block d-flex justify-content-between align-items-center px-3 py-1 border-bottom';

    const p = document.createElement('p');
    p.textContent = 'Chat';

    const btnCloseChat = document.createElement('button');
    btnCloseChat.className = 'close-chat';
    btnIcon = document.createElement('i');
    btnIcon.className = 'fa-solid fa-xmark';
    btnCloseChat.appendChild(btnIcon);

    headerChatContainer.append(p, btnCloseChat);

    container.append(headerChatContainer)
    console.log('1 - tạo chat system')
    const chatContainer = createChatContainer(initialShopName);
    console.log('2 - tạo chat system thành công')
    container.appendChild(chatContainer);
    
    return container;
}

// ========== HELPER FUNCTIONS ==========
function getCurrentTimestamp() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

// ========== CẬP NHẬT SHOP NAME TRONG HEADER ==========
function updateChatHeaderShopName(shopName) {
    const shopNameElement = document.querySelector('.shop-name-chatting span');
    if (shopNameElement) {
        shopNameElement.textContent = shopName;
    }
}

// ========== LẤY NỘI DUNG INPUT VÀ CLEAR ==========
function getInputMessageValue() {
    const inputField = document.querySelector('#input-message');
    if (!inputField) return '';
    
    const value = inputField.value.trim();
    inputField.value = ''; // Clear input
    
    console.log(value)
    return value;

}

// ========== VÍ DỤ SỬ DỤNG ==========
/*
// 1. Khởi tạo chat container
initChatSystem('#main-container', 'TiTi shop');

// 2. Thêm shop vào sidebar
addChatItemToSidebar({
    id: 'shop_001',
    name: 'Shop Demo 1',
    avatar: './img/unavatar.png',
    lastMessage: 'Nội dung này là demo test 123'
});

// 3. Gửi tin nhắn
const sendBtn = document.querySelector('#send-message');
sendBtn.addEventListener('click', function() {
    const message = getInputMessageValue();
    if (message) {
        const messageElement = createFromMessage(message);
        addMessageToContent(messageElement);
    }
});

// 4. Nhận tin nhắn từ shop
const incomingMessage = createToMessage('Xin chào!');
addMessageToContent(incomingMessage);

// 5. Thêm ảnh
addImageToList('./img/example.png');
*/