<?php
    $isLoggedIn = false;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php include('./components/link.php')?>
    <link rel="stylesheet" href="./css/homepage.css">
    <link rel="stylesheet" href="./css/me/me.css">
    <title>Trang Chủ | Fluffy</title>
</head>
<body>
    <?php include('./components/navbar.php');
    
    if($isLoggedIn){
    ?>
    <header>
            <div class="title-header">
                Chào Mừng Bạn Đến Với Fluffy
            </div>
            <div class="sub">
                <p class="pb-4">Cùng nhau chia sẻ những khoảnh khắc <br> Và kết nối chăm sóc thú cưng</p>
                <p>Nền tảng kết nối những người chăm sóc thú cưng - các cửa hàng dịch vụ cho thú cưng tại Đà Nẵng</p>
            </div>

            <div class="call-action text-center" >
                <div style="padding: 10px;"><a href="../account/login.php">Bắt Đầu <i class="fa-solid fa-arrow-right"></i></a></div>
            </div>

            <div class="hero-header">
                <div class="description d-flex justify-content-around position-relative">
                    <div class="item">
                        <i class="fa-solid fa-handshake"></i>
                        <div class="text">Kết nối dễ dàng</div>
                    </div>
                    <div class="item">
                        <i class="fa-solid fa-piggy-bank"></i>
                        <div class="text">Giá cả rõ ràng</div>
                    </div>
                    <div class="item">
                        <i class="fa-solid fa-face-smile-wink"></i>
                        <div class="text">Dể dàng, Tiện lợi</div>
                    </div>
                    <div class="item">
                        <i class="fa-solid fa-comments"></i>
                        <div class="text">Trao đổi thuận tiện</div>
                    </div>
                    <div class="item">
                        <i class="fa-solid fa-shield"></i>
                        <div class="text">Uy tín, Minh bạch</div>
                    </div>
                </div>
            </div>
    </header>

    <section class="goals">
            <div class="container h-100 d-flex align-items-center">
                <div class="row">
                    <div class="col-12 col-lg-6 d-flex align-items-center">
                        <div class="image-goals">
                            <img src="./image/index-pet-cart.png" alt="">
                        </div>
                    </div>
                    <div class="col-12 col-lg-6">
                        <div class="tilte text-center">
                            Mục tiêu của chúng tôi
                        </div>
                        <div class="goals-content">
                            <div class="goals-text">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et quis quo velit a, ad tempora earum. </div>
                            <div class="goals-list">
                                <div class="item">
                                    <span class=" icon material-symbols-outlined">store</span>
                                    <div class="text">Khám phá các cửa hàng chăm sóc thú cưng trong thành phố Đà Nẵng</div>
                                </div>
                                <div class="item">
                                    <span class=" icon material-symbols-outlined">medical_information</span>
                                    <div class="text"><p>Lựa chọn các dịch vụ chăm sóc thú cưng của các cửa hàng trong thành phố tiện lợi</p></div>
                                </div>
                                <div class="item">
                                    <span class=" icon material-symbols-outlined">alarm_on</span>
                                    <div class="text">Tiết kiệm thời gian bằng cách đặt lịch hẹn với shop thông qua nền tảng Fluffy một cách nhanh chóng</div>
                                </div>
                                <div class="item">
                                    <span class=" icon material-symbols-outlined">family_group</span>
                                    <div class="text">Gặp gỡ và chia sẽ những khoảnh khắc với thú đến với mọi người</div>
                                </div>
                                <div class="item">
                                    <span class=" icon material-symbols-outlined">shopping_bag_speed</span>
                                    <div class="text">Trao đổi và mua sắm các phụ kiện đa dạng cho thú cưng trên nền tảng</div>
                                </div>
                            </div>
                        </div>
                        <div class="call-action text-center py-0" >
                            <div class="justify-content-end d-flex align-items-center action-btn" style="padding: 10px 50px 0 10px;"><a href="/fluffy/spas">Khám phá ngay    <i class="fa-solid fa-arrow-right"></i> </a></div>
                        </div>
                    </div>
                </div>
            </div>
    </section>

    <section class="connect position-relative">
        <div class="container">
            <div class="title">
                <div class="title-main">Kết Nối</div>
                <div class="sub">Kết nối để loan tả cảm xúc và khoảnh khắc của bạn và thú cưng</div>
                <div class="call-post-blog">Hãy chia sẻ trải nghiệm của bạn đến với mọi người</div>
            </div>
            <div class="post-demo mt-5">
                <div class="post-list position-relative d-flex gap-5 justify-content-center">
                    <div class="post-item">
                        <img src="./image/pet-post-1.jpg" alt="">
                    </div>
                    <div class="post-item">
                        <img src="./image/pet-post-3.jpg" alt="">
                    </div>
                    <div class="post-item">
                        <img src="./image/pet-post-5.jpg" alt="">
                    </div>
                    <div class="post-item">
                        <img src="./image/pet-post-2.jpg" alt="">
                    </div>
                </div>
            </div>
            <div class="post-demo-mobile flex-column">
                <div class="post-list position-relative d-flex">
                    <div class="post-item">
                        <img src="./image/pet-post-1.jpg" alt="">
                    </div>
                    <div class="post-item">
                        <img src="./image/pet-post-3.jpg" alt="">
                    </div>
                    <div class="post-item">
                        <img src="./image/pet-post-5.jpg" alt="">
                    </div>
                    <div class="post-item">
                        <img src="./image/pet-post-2.jpg" alt="">
                    </div>
                </div>
                <div class="carousel-dots">
                    <span class="dot active" onclick="currentSlide(1)"></span>
                    <span class="dot" onclick="currentSlide(2)"></span>
                    <span class="dot" onclick="currentSlide(3)"></span>
                    <span class="dot" onclick="currentSlide(4)"></span>
                </div>
            </div>
            <div class="call-action-group text-center d-flex align-items-center justify-content-center" >
                <div class="text">Xem những khoảnh khắc của mọi người? </div>
                <a href="/fluffy/group" >Xem ngay </a>
                </div>
            </div>
        </div>
    </section>

    <section class="accessory position-relative">
        <div class="container h-100">
            <div class="content d-flex">
                <div class="column">
                    <div class="title">
                        <div class="main-title">Phụ kiện thú cưng</div>
                        <div class="sub">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi ex iste perspiciatis?</div>
                    </div>
                    <div class="list-benefits">
                        <div class="item">
                            <span class=" icon-accessory material-symbols-outlined">interests</span>
                            <div class="text">Tìm kiếm các phụ kiện cho thú cưng trong các shop tại Đà Nẵng</div>
                        </div>
                        <div class="item">
                            <span class=" icon-accessory material-symbols-outlined">swipe_down</span>
                            <div class="text">Bạn cũng sẽ tìm thấy các phụ kiện second hand từ những người dùng khác</div>
                        </div>
                        <div class="item">
                            <span class=" icon-accessory material-symbols-outlined">mobile_hand</span>
                            <div class="text">Bạn còn có thể bán lại các phụ kiện không còn cần thiết trên Fluffy</div>
                        </div>
                    </div>
                     <div class="  call-action  text-center" >
                        <div class="justify-content-end d-flex align-items-center" ><a href="/fluffy/product/">Xem ngay <i class="fa-solid fa-arrow-right"></i></a></div>
                    </div>
                </div>
                <div class="column d-flex">
                    <div class="col-img">
                        <div class="img"><img class="w-100 h-100" src="./image/pet-accessory3.jpg" alt=""></div>
                    </div>
                    <div class="col-img d-flex flex-column gap-3">
                        <div class="img"><img class="w-100 h-100"  src="./image/pet-accessory1.jpg" alt=""></div>
                        <div class="img"><img class="w-100 h-100"  src="./image/pet-accessory2.png" alt=""></div>
                    </div>
                </div>
            </div>
        </div>
    </section>


    <?php include('./components/footer.php');
    }else{?>

    <div class="home-container d-flex avoid-nav">
        <aside>
            <div class="aside-container">
                <ul class="list-menu-nav list-unstyled">
                    <li class="n-item nav-caption">THÔNG TIN</li>
                    <li class="n-item nav-hasmenu">
                        <a href="/fluffy/me/myprofile.php">
                            <span class="material-symbols-outlined">article_person</span>
                            <div class="txt">Hồ sơ</div>
                        </a>
                    </li>
                    <li class="n-item nav-hasmenu">
                        <a href="/fluffy/me/mypets.php">
                            <span class="material-symbols-outlined">pets</span>
                            <div class="txt">Thú cưng</div>
                        </a>
                    </li>
                    <li class="n-item nav-hasmenu">
                        <a href="/fluffy/me/mybooking.php">
                            <span class="material-symbols-outlined">calendar_month</span>
                            <div class="txt">Lịch hẹn</div>
                        </a>
                    </li>
                    <li class="n-item nav-hasmenu">
                       <a href="/fluffy/me/myfavspas.php">
                            <span class="material-symbols-outlined">store</span>
                            <div class="txt">Spa yêu thích</div>
                       </a>
                    </li>
                    <li class="n-item nav-caption">BLOG</li>
                    <li class="n-item nav-hasmenu">
                        <a href="/fluffy/me/myblogs.php">
                            <span class="material-symbols-outlined">format_list_bulleted</span>
                            <div class="txt">Blog đã đăng</div>
                        </a>
                    </li>
                    <li class="n-item nav-hasmenu">
                        <a href="/fluffy/me/blogsaved.php">
                            <span class="material-symbols-outlined">bookmark</span>
                            <div class="txt">Blog đã lưu</div>
                        </a>
                    </li>
                    <li class="n-item nav-caption">PHỤ KIỆN</li>
                    <li class="n-item nav-hasmenu">
                        <a href="/fluffy/me/myproducts.php">
                           <span class="material-symbols-outlined">deployed_code_update</span>
                            <div class="txt">Phụ kiện của tôi</div>
                        </a>
                    </li>
                </ul>
            </div>
        </aside>

        <main>
            <header>
                <div class="title-header p-0">
                    <span id="greeting"></span>, <span id="my-name">Bee chăm chỉ</span>
                </div>
                <div class="sub py-4">
                    <div class="d-flex justify-content-center align-items-center gap-2 mb-3">
                        <h3>Bây giờ là: </h3>
                        <div class="clock"><span class="h3" id="clock"></span></div>
                    </div>
                </div>
            </header>
            <section class="statistical">
                <h5 class="heading ms-5 main-color">THỐNG KÊ HOẠT ĐỘNG CỦA BẠN</h5>
                <div class="card-container">
                    <div class="above-row-cards d-flex">
                         <div class="card-item">
                            <div class="card-content">
                                <div class="icon"><span class="material-symbols-outlined">store</span></div>
                                <div class="heading">SPA YÊU THÍCH</div>
                                <div class="content text-success">
                                    <div class="content-item  d-flex justify-content-between">
                                        <div class="txt">Số lượng</div>
                                        <div class="number" id="fav-spa-num">3</div>
                                    </div>
                                </div>
                            </div>
                         </div>
                         <div class="card-item">
                            <div class="card-content">
                                <div class="icon"><span class="material-symbols-outlined">post_add</span></div>
                                <div class="heading">BLOG</div>
                                <div class="content">
                                    <div class="content-item  d-flex justify-content-between text-success">
                                        <div class="txt">Blog đã đăng</div>
                                        <div class="number">12</div>
                                    </div>
                                    <div class="content-item  d-flex justify-content-between text-warning">
                                        <div class="txt">Blog đã lưu</div>
                                        <div class="number">4</div>
                                    </div>
                                </div>
                            </div>
                         </div>
                         <div class="card-item">
                            <div class="card-content">
                                <div class="icon"><span class="material-symbols-outlined">hand_package</span></div>
                                <div class="heading">PHỤ KIỆN</div>
                                <div class="content">
                                    <div class="content-item d-flex justify-content-between text-success">
                                        <div class="txt">Phụ kiện đã đăng</div>
                                        <div class="number">3</div>
                                    </div>
                                    <div class="content-item d-flex justify-content-between text-warning">
                                        <div class="txt">Phụ kiện đã mua</div>
                                        <div class="number">0</div>
                                    </div>
                                    <div class="content-item d-flex justify-content-between text-primary">
                                        <div class="txt">Phụ kiện đã bán</div>
                                        <div class="number">1</div>
                                    </div>
                                </div>
                            </div>
                         </div>
                    </div>
                    <div class="below-row-card d-flex">
                         <div class="card-item w-75">
                            <div class="card-content">
                                <div class="heading">DANH SÁCH CÁC LỊCH HẸN</div>
                                <table>
                                    <tr>
                                        <th>Trạng thái</th>
                                        <th>Số lượng</th>
                                        <th>Tổng tiền</th>
                                    </tr>
                                    <tr>
                                        <td>Đã hoàn thành</td>
                                        <td>5</td>
                                        <td>VND <span class="total-price">1,300,000</span></td>
                                    </tr>
                                    <tr>
                                        <td>Hủy</td>
                                        <td>2</td>
                                        <td>VND <span class="total-price">450,000</span></td>
                                    </tr>
                                    <tr>
                                        <td>Đang thực hiện</td>
                                        <td>1</td>
                                        <td>VND <span class="total-price">150,000</span></td>
                                    </tr>
                                </table>
                            </div>
                         </div>
                         <div class="card-item w-25">
                            <div class="card-content">
                                <div class="heading">THÚ CƯNG</div>
                                <div class="content">
                                    <div class="content-item d-flex gap-3 mb-3">
                                        <div class="pet-avt">
                                            <img class="img" src="./image/unavatar.png" alt="">
                                        </div>
                                        <div class="pet-name">Lucy</div>
                                    </div>
                                    <div class="content-item d-flex gap-3 mb-4">
                                        <div class="pet-avt">
                                            <img class="img" src="./image/unavatar.png" alt="">
                                        </div>
                                        <div class="pet-name">Pok</div>
                                    </div>
                                </div>
                            </div>
                         </div>
                    </div>
                </div>
            </section>
        </main>
    </div>

    <?php
    }?>






    <script src="./js/chat/createChatContainer.js"></script>
    <script src="./js/chat/chat.js"></script>
    <script src="./js/sit.js"></script>
    <script type="module" src="./js/home/home.js"></script>

    <script>
    // -----------------------------------------Slide Show-----------------------------------------//
        let currentSlideIndex = 1;
        showSlide(currentSlideIndex);

        function currentSlide(n) {
        showSlide((currentSlideIndex = n));
        }

        function showSlide(n) {
            let i;
            let slides = document.querySelectorAll(".post-demo-mobile .post-item");
            let dots = document.getElementsByClassName("dot");
            if (n > slides.length) {currentSlideIndex = 1}
            if (n < 1) {currentSlideIndex = slides.length}
            for (i = 0; i < slides.length; i++) {
                slides[i].style.display = "none";
            }
            for (i = 0; i < dots.length; i++) {
                dots[i].className = dots[i].className.replace(" active", "");
            }
            slides[currentSlideIndex-1].style.display = "block";
            dots[currentSlideIndex-1].className += " active";
        }
    </script>
</body>
</html>