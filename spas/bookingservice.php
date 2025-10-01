<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/spas.css">
    <title>Đặt lịch | Fluffy</title>
</head>
<body>
    
    <div class="container" >
        <div class="pre-page">
            <button class="pre-page-btn"><i class="fa-solid fa-arrow-left"></i></button>
        </div>
        <div class="book-container d-flex gap-4">
            <aside class="" >
                <div class="time-line-container">
                    <div class="shop-information">
                        <div class="header-content d-flex justify-content-evenly align-items-center">
                            <div class="header-img">
                                <img class="w-100 h100" src="../image/unavatar.png" alt="">
                            </div>
                            <small class="header-infor ps-2">
                                <div class="shop-name d-flex align-items-center justify-content-between">
                                    <div class="name">Shop demo</div>
                                    <button class="favorite-icon d-flex align-items-center"><span class="material-symbols-outlined">favorite</span></button>
                                </div>
                                <div class="rating d-flex">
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
                    <div class="calerdar-container py-3">
                        <div class="calendar">
                            <div class="nav-btn-calendar">
                                <div onclick="changeMonth(-1)" class="nav-btn"><i class="fa-solid fa-angle-left"></i></div>
                                <p id="monthYear"></p>
                                <div onclick="changeMonth(1)" class="nav-btn"><i class="fa-solid fa-angle-right"></i></div>
                            </div>
                            <div class="calendar-grid" id="calendar"></div>
                        </div>
                    </div>
                    <div class="time-line pt-3">
                        <h5 class="title ">Chọn giờ</h5>
                        <div class="am py-2">
                            <h6>AM</h6>
                            <div class="grid-time d-grid">
                                <div class="grid-item">7:00</div>
                                <div class="grid-item">8:30</div>
                                <div class="grid-item">10:00</div>
                            </div>
                        </div>
                        <div class="pm">
                            <h6>PM</h6>
                            <div class="grid-time d-grid">
                                <div class="grid-item">13:00</div>
                                <div class="grid-item">14:30</div>
                                <div class="grid-item">16:00</div>
                                <div class="grid-item">17:30</div>
                                <div class="grid-item">19:00</div>
                                <div class="grid-item">21:30</div>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            <main class="d-flex justify-content-center" style="flex:1;">
                <div class="service-booked-container" >
                    <div class="list-services">
                        <div class="status text-center">
                            <p>Bạn chưa chọn dịch vụ nào</p>
                        </div>
                        <!-- <div class="service-booked d-flex gap-3 pb-3">
                            <div class="s-img">
                                <img class="img" src="../image/unimg.jpg" alt="">
                            </div>
                            <div class="des-service d-flex flex-column justify-content-between" style="flex:1">
                                <div class="service-name">Tắm và cắt tỉa lông aswefwvadsv qewgv aert </div>
                                <div class="thub d-flex justify-content-between align-items-end">
                                    <div class="price"><span>100.000</span> VND</div>
                                    <button class="delele-service d-flex align-items-center"><span class="material-symbols-outlined">delete</span></button>
                                </div>
                            </div>
                        </div>
                        <div class="service-booked d-flex gap-3 pb-3">
                            <div class="s-img">
                                <img class="img" src="../image/unimg.jpg" alt="">
                            </div>
                            <div class="des-service d-flex flex-column justify-content-between" style="flex:1">
                                <div class="service-name">Tắm và cắt tỉa lông aswefwvadsv qewgv aert </div>
                                <div class="thub d-flex justify-content-between align-items-end">
                                    <div class="price"><span>100.000</span> VND</div>
                                    <button class="delele-service d-flex align-items-center"><span class="material-symbols-outlined">delete</span></button>
                                </div>
                            </div>
                        </div> -->
                    </div>
                    <div class="note">
                        <textarea name="" id="" placeholder="Ghi chú cho spa..."></textarea>
                    </div>
                    <div class="book-btn mt-4 d-flex justify-content-between align-items-center">
                        <div class="total">VND <span class="price">200000</span></div>
                        <button id="check-to-book">Đặt lịch</button>
                    </div>
                    <div class="more-service ">
                        <h5 class="fw-medium pb-2">Các dịch vụ khác</h5>
                        <div class="list-more-service gap-3">
                            
                        </div>
                    </div>
                </div>
            </main>

        </div>
    </div>

    <div class="modal-check">
        <div class="modal-container">
            <div class="title">Vui lòng kiểm tra lại thông tin</div>
            <form class="infor-choosed">
                <div class="shop-name">Shop demo</div>
                <div class="services">
                    <div class="service-item">
                        <div class="service-name">Tỉa lông chó Lorem, ipsum dolor.</div>
                        <div class="price">VND <span>100.000</span></div>
                    </div>
                    <div class="service-item">
                        <div class="service-name">Tỉa lông chó Lorem, ipsum dolor.</div>
                        <div class="price">VND <span>100.000</span></div>
                    </div>
                </div>
                <div class="time-order d-flex justify-content-between my-3">
                    <div class="time">Giờ: <span>8:30</span></div>
                    <div class="date">Ngày: <span>19-5-2025</span></div>
                </div>
                <div class="total-price">VND <span>200.000</span></div>
                <div class="footer-modal d-flex align-items-center justify-content-between">
                    <button id="cancel">Hủy</button>
                    <button id="book-now">Đặt</button>
                </div>
            </form>
        </div>
    </div>

    <script src="../js/spas/calendar.js"></script>
    <script src="../js/spas/createServiceCard.js"></script>
    <script src="../js/spas/bookingservice.js"></script>
    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/sit.js"></script>
</body>
</html>