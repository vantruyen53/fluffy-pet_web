<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/me/me.css">
    <link rel="stylesheet" href="../css/me/mybooking.css">
    <title>Lịch hẹn</title>
</head>
<body>
    <?php include('../components/navbar.php');?>    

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
                    <li class="n-item nav-hasmenu active">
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
            <div class="booking-container">
                <div class="card-container d-flex">
                    <div class="card-item">
                        <div class="card-content card-boxshadow">
                            <div class="icon"><span class="material-symbols-outlined">beenhere</span></div>
                            <div class="heading">DỊCH VỤ HOÀN THÀNH</div>
                            <div class="infor">
                                <div class="text">Số lượng</div>
                                <div class="quantity">9</div>
                            </div>
                        </div>
                    </div>
                    <div class="card-item">
                        <div class="card-content card-boxshadow">
                            <div class="icon"><span class="material-symbols-outlined">my_location</span></div>
                            <div class="heading">DỊCH VỤ HIỆN CÓ</div>
                            <div class="infor">
                                <div class="text">Số lượng</div>
                                <div class="quantity">1</div>
                            </div>
                        </div>
                    </div>
                    <div class="card-item">
                        <div class="card-content card-boxshadow">
                            <div class="icon"><span class="material-symbols-outlined">ad_off</span></div>
                            <div class="heading">DỊCH VỤ ĐÃ HỦY</div>
                            <div class="infor">
                                <div class="text">Số lượng</div>
                                <div class="quantity">2</div>
                            </div>
                        </div>
                    </div>
                    <div class="card-item">
                        <div class="card-content card-boxshadow">
                            <div class="icon"><span class="material-symbols-outlined">lists</span></div>
                            <div class="heading">TỔNG CỘNG</div>
                            <div class="infor">
                                <div class="text">Số lượng</div>
                                <div class="quantity">12</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="main-container">
                    <div class="table-container card-boxshadow">
                        <div class="heading">Danh sách lịch hẹn</div>
                        <table>
                            <tr>
                                <th>Dịch vụ</th>
                                <th>Spa</th>
                                <th>Số lượng</th>
                                <th>Thú cưng</th>
                                <th>Ngày</th>
                                <th>Giá tiền</th>
                                <th>Trạng thái</th>
                            </tr>
                            <tr>
                                <td>Tắm & Sấy lông</td>
                                <td>TiTi shop</td>
                                <td>1</td>
                                <td>Lucy</td>
                                <td>1/10/2025</td>
                                <td>VND <span class="price">250000</span></td>
                                <td><span class="status doing">Đang thực hiện</span></td>
                            </tr>
                            <tr>
                                <td>Massage</td>
                                <td>Pets shop</td>
                                <td>1</td>
                                <td>Pok</td>
                                <td>15/8/2025</td>
                                <td>VND <span class="price">199000</span></td>
                                <td><span class="status fail">Hủy</span></td>
                            </tr>
                            <tr>
                                <td>Tỉa lông</td>
                                <td>TiTi shop</td>
                                <td>1</td>
                                <td>Lucy</td>
                                <td>9/9/2025</td>
                                <td>VND <span class="price">100000</span></td>
                                <td><span class="status done">Hoàn thành</span></td>
                            </tr>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    </div>
    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/chat/chat.js"></script>
    <script src="../js/sit.js"></script> 
</body>
</html>