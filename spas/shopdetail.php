<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/spas.css">
    <title>Shop | Fluffy</title>
</head>
<body>
    <?php include('../components/navbar.php')?>

    <div class="spas-detail-container">
        <div class="main-container">
            <div class="pre-page">
                <button class="pre-page-btn"><i class="fa-solid fa-arrow-left"></i></button>
            </div>
            <div class="header-container">
                <div class="header-content d-flex align-items-center gap-4">
                    <div class="header-img">
                        <img class="w-100 h-100" src="../image/unavatar.png" alt="">
                    </div>
                    <div class="header-infor ">
                        <div class="shop-name d-flex align-items-center justify-content-between">
                            <div class="name">Shop demo</div>
                            <div class="f-icon"><i class="fa-regular fa-heart"></i></div>
                        </div>
                        <small class="spas-infor">
                            <div class="rating d-flex gap-2 ">
                                <div class="star"><i class="fa-solid fa-star"></i> <span class="average">4.8</span></div>
                                <div class="number-rating">&#40;<span>50</span> đánh giá &#41;</div>
                            </div>
                            <div class="information py-2">
                                <div class="address pb-2"><i class="fa-solid fa-location-dot"></i> 66, Võ Văn Tần, Thanh Khuê, Đà Nẵng</div>
                                <div class="time-woking"><i class="fa-solid fa-clock"></i> 8:00 - 21:00</div>
                            </div>
                        </small>
                    </div>
                </div>
                <div class="call-btn d-flex py-4 gap-3">
                    <button id="chating-btn" class="main-color bg-white open-chat-btn">Trò chuyện</button>
                    <button id="booking-btn" class="text-white main-bg-color">Đặt lịch ngay</button>
                </div>
                <div class="navbar-shop-infor d-flex">
                    <button data-option="shop-brif" class="item active">
                        <span class="material-symbols-outlined">list</span>
                        <div class="button-txt">Giới thiệu</div>
                    </button>
                    <button data-option="shop-serives" class="item">
                        <span class="material-symbols-outlined">attachment</span>
                        <div class="button-txt">Dịch vụ</div>
                    </button>
                    <button data-option="shop-rating" class="item">
                        <span class="material-symbols-outlined">3p</span>
                        <div class="button-txt">Đánh giá</div>
                    </button>
                </div>
            </div>
            <div class="infor-container" id="infor-container">
                <div class="shop-brif infor-item">
                        <div class="brif-item shop-intro">
                            <h5 class="heading-1">Giới thiệu</h5>
                            <p class="text">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dicta eos fuga natus laborum architecto. 
                                Exercitationem harum architecto quidem consequatur quisquam.</p>
                        </div>
                        <div class="brif-item employee">
                            <h5 class="heading-1">Đội ngũ nhân viên</h5>
                            <div class="item employee-quantity">
                                <h6 class="heading-2">Số lượng nhân viên</h6>
                                <p class="text"><span class="material-symbols-outlined">arrow_circle_right</span> 8 nhân viên</p>
                            </div>
                            <div class="item experience">
                                <h6 class="heading-2">Kinh nghiệp</h6>
                                <p class="text"><span class="material-symbols-outlined">arrow_circle_right</span> 3+ năm kinh nghiệm</p>
                            </div>
                        </div>
                        <div class="brif-item expertise">
                            <h5 class="heading-1">Kinh nghiệm</h5>
                            <ul class="list-unstyled">
                                <li class="text"><span class="material-symbols-outlined">check_circle</span> Grooming chó mèo</li>
                                <li class="text"><span class="material-symbols-outlined">check_circle</span> Điều trị da và lông</li>
                                <li class="text"><span class="material-symbols-outlined">check_circle</span> Chăm sóc thú cưng</li>
                                <li class="text"><span class="material-symbols-outlined">check_circle</span> Đánh răng và cắt móng</li>
                            </ul>
                        </div>
                        <div class="brif-item certificate">
                            <h5 class="heading-1">Bằng cấp & Chứng chỉ</h5>
                            <ul class="list-unstyled">
                                <li class="text"><span class="material-symbols-outlined">check_circle</span> Bằng cấp groomer từ Pet Grooming Academy</li>
                                <li class="text"><span class="material-symbols-outlined">check_circle</span> Chứng chỉ Aromatherary cho thư cưng</li>
                                <li class="text"><span class="material-symbols-outlined">check_circle</span> Đào tạo First Aid cho pet</li>
                                <li class="text"><span class="material-symbols-outlined">check_circle</span> Kinh nghiệp làm việc từ các bệnh viện thú y</li>
                            </ul>
                        </div>
                        <div class="brif-item facilities">
                            <h5 class="heading-1">Trang thiết bị</h5>
                            <div class="facilities-detail">
                                <div class="item">
                                    <p class="text"><span class="material-symbols-outlined">arrow_circle_right</span> 4 bồn tắm chuyên dụng và hệ thống nước nóng lạnh</p>
                                </div>
                                <div class="item">
                                    <p class="text"><span class="material-symbols-outlined">arrow_circle_right</span> Bộ dụng cụ được nhập khẩu từ Nhật Bản và luôn khử trừng sạch sẽ</p>
                                </div>
                                <div class="item">
                                    <p class="text"><span class="material-symbols-outlined">arrow_circle_right</span> Máy sấy chuyên dụng không ồn</p>
                                </div>
                                <div class="item">
                                    <p class="text"><span class="material-symbols-outlined">arrow_circle_right</span> Sản phẩm organk cao cấp từ Mỹ và Đức</p>
                                </div>
                            </div>
                        </div>
                </div>
            </div>
        </div>
    </div>


    <?php include('../components/footer.php')?>

    <script src="../js/sit.js"></script>
    <script src="../js/spas/shopdetail.js"></script>
    <script src="../js/spas/createShopInfor.js"></script>
    <script src="../js/spas/createCusFeedBack.js"></script>
    <script src="../js/spas/createServiceCard.js"></script>
    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/chat/chat.js"></script>
</body>
</html>