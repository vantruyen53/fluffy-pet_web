/**
 * Tạo Shop Brief HTML Element
 * @param {Object} data - Dữ liệu cho shop brief
 * @returns {HTMLElement} - Element HTML đã tạo
 */
function createShopBrief(data = {}) {
    // Dữ liệu mặc định nếu không truyền vào
    const defaultData = {
        introduction: {
            title: "Giới thiệu",
            content: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dicta eos fuga natus laborum architecto. Exercitationem harum architecto quidem consequatur quisquam."
        },
        employee: {
            title: "Đội ngũ nhân viên",
            quantity: {
                title: "Số lượng nhân viên",
                content: "8 nhân viên"
            },
            experience: {
                title: "Kinh nghiệp",
                content: "3+ năm kinh nghiệm"
            }
        },
        expertise: {
            title: "Kinh nghiệm",
            items: [
                "Grooming chó mèo",
                "Điều trị da và lông", 
                "Chăm sóc thú cưng",
                "Đánh răng và cắt móng"
            ]
        },
        certificate: {
            title: "Bằng cấp & Chứng chỉ",
            items: [
                "Bằng cấp groomer từ Pet Grooming Academy",
                "Chứng chỉ Aromatherary cho thư cưng",
                "Đào tạo First Aid cho pet",
                "Kinh nghiệp làm việc từ các bệnh viện thú y"
            ]
        },
        facilities: {
            title: "Trang thiết bị",
            items: [
                "4 bồn tắm chuyên dụng và hệ thống nước nóng lạnh",
                "Bộ dụng cụ được nhập khẩu từ Nhật Bản và luôn khử trừng sạch sẽ",
                "Máy sấy chuyên dụng không ồn",
                "Sản phẩm organk cao cấp từ Mỹ và Đức"
            ]
        }
    };

    // Merge dữ liệu được truyền vào với dữ liệu mặc định
    const shopData = {
        introduction: { ...defaultData.introduction, ...data.introduction },
        employee: { 
            ...defaultData.employee, 
            ...data.employee,
            quantity: { ...defaultData.employee.quantity, ...(data.employee?.quantity || {}) },
            experience: { ...defaultData.employee.experience, ...(data.employee?.experience || {}) }
        },
        expertise: { ...defaultData.expertise, ...data.expertise },
        certificate: { ...defaultData.certificate, ...data.certificate },
        facilities: { ...defaultData.facilities, ...data.facilities }
    };

    // Tạo container chính
    const shopBrif = document.createElement('div');
    shopBrif.className = 'shop-brif infor-item';

    // 1. Tạo phần giới thiệu
    const shopIntro = document.createElement('div');
    shopIntro.className = 'brif-item shop-intro';
    
    const introTitle = document.createElement('h5');
    introTitle.className = 'heading-1';
    introTitle.textContent = shopData.introduction.title;
    
    const introContent = document.createElement('p');
    introContent.className = 'text';
    introContent.textContent = shopData.introduction.content;
    
    shopIntro.appendChild(introTitle);
    shopIntro.appendChild(introContent);

    // 2. Tạo phần đội ngũ nhân viên
    const employee = document.createElement('div');
    employee.className = 'brif-item employee';
    
    const employeeTitle = document.createElement('h5');
    employeeTitle.className = 'heading-1';
    employeeTitle.textContent = shopData.employee.title;
    employee.appendChild(employeeTitle);

    // Số lượng nhân viên
    const employeeQuantity = document.createElement('div');
    employeeQuantity.className = 'item employee-quantity';
    
    const quantityTitle = document.createElement('h6');
    quantityTitle.className = 'heading-2';
    quantityTitle.textContent = shopData.employee.quantity.title;
    
    const quantityContent = document.createElement('p');
    quantityContent.className = 'text';
    const quantitySpan = document.createElement('span');
    quantitySpan.className = 'material-symbols-outlined';
    quantitySpan.textContent = 'arrow_circle_right';
    quantityContent.appendChild(quantitySpan);
    quantityContent.appendChild(document.createTextNode(' ' + shopData.employee.quantity.content));
    
    employeeQuantity.appendChild(quantityTitle);
    employeeQuantity.appendChild(quantityContent);

    // Kinh nghiệm
    const experience = document.createElement('div');
    experience.className = 'item experience';
    
    const expTitle = document.createElement('h6');
    expTitle.className = 'heading-2';
    expTitle.textContent = shopData.employee.experience.title;
    
    const expContent = document.createElement('p');
    expContent.className = 'text';
    const expSpan = document.createElement('span');
    expSpan.className = 'material-symbols-outlined';
    expSpan.textContent = 'arrow_circle_right';
    expContent.appendChild(expSpan);
    expContent.appendChild(document.createTextNode(' ' + shopData.employee.experience.content));
    
    experience.appendChild(expTitle);
    experience.appendChild(expContent);
    
    employee.appendChild(employeeQuantity);
    employee.appendChild(experience);

    // 3. Tạo phần kinh nghiệm
    const expertise = document.createElement('div');
    expertise.className = 'brif-item expertise';
    
    const expertiseTitle = document.createElement('h5');
    expertiseTitle.className = 'heading-1';
    expertiseTitle.textContent = shopData.expertise.title;
    expertise.appendChild(expertiseTitle);
    
    const expertiseList = document.createElement('ul');
    expertiseList.className = 'list-unstyled';
    
    shopData.expertise.items.forEach(item => {
        const li = document.createElement('li');
        li.className = 'text';
        const span = document.createElement('span');
        span.className = 'material-symbols-outlined';
        span.textContent = 'check_circle';
        li.appendChild(span);
        li.appendChild(document.createTextNode(' ' + item));
        expertiseList.appendChild(li);
    });
    
    expertise.appendChild(expertiseList);

    // 4. Tạo phần bằng cấp & chứng chỉ
    const certificate = document.createElement('div');
    certificate.className = 'brif-item certificate';
    
    const certTitle = document.createElement('h5');
    certTitle.className = 'heading-1';
    certTitle.textContent = shopData.certificate.title;
    certificate.appendChild(certTitle);
    
    const certList = document.createElement('ul');
    certList.className = 'list-unstyled';
    
    shopData.certificate.items.forEach(item => {
        const li = document.createElement('li');
        li.className = 'text';
        const span = document.createElement('span');
        span.className = 'material-symbols-outlined';
        span.textContent = 'check_circle';
        li.appendChild(span);
        li.appendChild(document.createTextNode(' ' + item));
        certList.appendChild(li);
    });
    
    certificate.appendChild(certList);

    // 5. Tạo phần trang thiết bị
    const facilities = document.createElement('div');
    facilities.className = 'brif-item facilities';
    
    const facilitiesTitle = document.createElement('h5');
    facilitiesTitle.className = 'heading-1';
    facilitiesTitle.textContent = shopData.facilities.title;
    facilities.appendChild(facilitiesTitle);
    
    const facilitiesDetail = document.createElement('div');
    facilitiesDetail.className = 'facilities-detail';
    
    shopData.facilities.items.forEach(facility => {
        const item = document.createElement('div');
        item.className = 'item';
        
        const itemContent = document.createElement('p');
        itemContent.className = 'text';
        const itemSpan = document.createElement('span');
        itemSpan.className = 'material-symbols-outlined';
        itemSpan.textContent = 'arrow_circle_right';
        itemContent.appendChild(itemSpan);
        
        // Kiểm tra xem facility là string hay object
        const facilityText = typeof facility === 'string' ? facility : 
                           (facility.content || facility.title || 'Không có thông tin');
        
        itemContent.appendChild(document.createTextNode(' ' + facilityText));
        
        item.appendChild(itemContent);
        facilitiesDetail.appendChild(item);
    });
    
    facilities.appendChild(facilitiesDetail);

    // Thêm tất cả các phần vào container chính
    shopBrif.appendChild(shopIntro);
    shopBrif.appendChild(employee);
    shopBrif.appendChild(expertise);
    shopBrif.appendChild(certificate);
    shopBrif.appendChild(facilities);

    return shopBrif;
}

/**
 * Tạo nhiều Shop Brief với dữ liệu khác nhau
 * @param {string} containerId - ID của container
 * @param {Array} dataArray - Mảng các object dữ liệu
 */
function renderMultipleShopBriefs(containerId, dataArray = []) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Container với ID "${containerId}" không tồn tại`);
        return;
    }
    
    // Xóa nội dung cũ
    container.innerHTML = '';
    
    if (dataArray.length === 0) {
        // Nếu không có dữ liệu, tạo 1 shop brief mặc định
        const shopBriefElement = createShopBrief();
        container.appendChild(shopBriefElement);
    } else {
        // Tạo shop brief cho từng dữ liệu
        dataArray.forEach(data => {
            const shopBriefElement = createShopBrief(data);
            container.appendChild(shopBriefElement);
        });
    }
}