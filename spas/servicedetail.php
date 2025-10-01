<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/spas.css">
    <title>Chi tiết dịch vụ | Fluffy</title>
</head>
<body>
     <?php include('../components/navbar.php')?>

    <div class="service-detail-container">
        <div class="main-container ">
            <div class="pre-page">
                <button class="pre-page-btn"><i class="fa-solid fa-arrow-left"></i></button>
            </div>
            <div class="infor-container">

                <div class="header-container d-flex mb-4">
                    <div class="service-img">
                        <img class="img" src="../image/unimg.jpg" alt="">
                    </div>
                    <div class="information ps-3">
                        <div class="name">Tỉa Lông</div>
                        <small class="sub-infor d-flex gap-3">
                            <div class="star">
                                <i class="fa-solid fa-star"></i> <span class="average">4.8</span>
                            </div>
                            <div class="number-rating">&#40;<span>50</span> đánh giá &#41;</div>
                            <div class="quantity"><span>20</span> Lượt đặt</div>
                        </small>
                        <div class="description">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum sunt quod ab?</div>
                        <div class="price">VND <span  class="price">100000</span></div>
                        <a href="./bookingservice.php" id="book-service" class="text-white main-bg-color">Đặt ngay</a>
                    </div>
                </div>

                <div class="shop-content bg-white d-flex mb-4">
                    <a href="./shopdetail.php" class="shop-avt">
                        <img class="img" src="../image/unavatar.png" alt="">
                    </a>
                    <div class="left-infor">
                        <div class="shop-name">
                            <a href="./shopdetail.php" class="name">Shop demo</a>
                        </div>
                        <button class="main-bg-color text-white open-chat-btn">Trò chuyện</button>
                    </div>
                     <small class="right-infor">
                        <div class="rating d-flex gap-2">
                            <div class="star"><i class="fa-solid fa-star"></i> <span class="average">4.8</span></div>
                            <div class="number-rating">&#40;<span>50</span> đánh giá &#41;</div>
                        </div>
                        <div class="information py-2">
                            <div class="address pb-2"><i class="fa-solid fa-location-dot"></i> 66, Võ Văn Tần, Thanh Khuê, Đà Nẵng</div>
                            <div class="time-woking"><i class="fa-solid fa-clock"></i> 8:00 - 21:00</div>
                         </div>
                    </small>
                </div>

                <div class="des-container mb-4">
                    <div class="title">Mô tả dịch vụ</div>
                    <div class="des-content">
                        <p>Lorem, ipsum dolor.</p>
                        <ul>
                            <li>Lorem ipsum dolor sit amet.</li>
                            <li>Lorem ipsum dolor sit amet.</li>
                            <li>Lorem ipsum dolor sit amet.</li>
                            <li>Lorem ipsum dolor sit amet.</li>
                            <li>Lorem ipsum dolor sit amet.</li>
                        </ul>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                        <ol>
                            <li>Lorem ipsum dolor sit.</li>
                            <li>Lorem ipsum dolor sit.</li>
                            <li>Lorem ipsum dolor sit.</li>
                        </ol>
                    </div>
                </div>

                <div class="rating-container mb-4"></div>

                <div class="recomment-onther-service"></div>
            </div>
        </div>
    </div>

    <?php include('../components/footer.php')?>


     <script src="../js/sit.js"></script>
     <script src="../js/spas/createCusFeedBack.js"></script>
     <script src="../js/spas/createServiceCard.js"></script>
     <script src="../js/spas/shopdetail.js"></script>
    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/chat/chat.js"></script>
</body>
</html>