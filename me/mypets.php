<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/me/me.css">
    <link rel="stylesheet" href="../css/me/mypets.css">
    <title>Thú cưng của tôi</title>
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
                    <li class="n-item nav-hasmenu active">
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
            <div class="pets-container position-relative">
                <div class="add-new-pet">
                    <div class="add-input d-flex">
                        <button title="Thêm mới thú cưng" class="main-bg-color text-white add-new-pet-btn"><span class="material-symbols-outlined">add</span></button>
                        <input id="input-pet-name" type="text" placeholder="Nhập tên thú cưng">
                    </div>
                </div>
                <div class="main-container d-flex gap-4">
                    <div class="list-pets ">
                        <div class="list-container card-boxshadow">
                            <div class="heading">Danh sách thú cưng</div>
                            <ul class="main-list">
                                <li>
                                    <div class="pet-item d-flex align-items-center gap-3 mb-3">
                                        <button class="pet-avt">
                                            <img src="../image/unavatar.png" alt="" class="img">
                                        </button>
                                        <div class="pet-name">Lucy</div>
                                    </div>
                                </li>
                                <li>
                                    <div class="pet-item d-flex align-items-center gap-3 mb-3">
                                        <button class="pet-avt">
                                            <img src="../image/unavatar.png" alt="" class="img">
                                        </button>
                                        <div class="pet-name">Po</div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="pets-infor d-flex flex-wrap gap-3">
                        <div class="card-item card-boxshadow d-flex gap-3 infor-detail">
                            <div class="avt-container">
                                <div class="avt mb-2">
                                    <img src="../image/unavatar.png" alt="" class="img">
                                </div>
                                <!-- <input type="file" class="d-none"> -->
                                <label>
                                    <span class="material-symbols-outlined">image_arrow_up</span>
                                </label>
                            </div>
                            <div class="infor-container">
                                <div class="header d-flex justify-content-between">
                                    <input class="pet-name" value="Lucky">
                                    <button class="save"><i class="fa-regular fa-floppy-disk"></i></button>
                                </div>
                                <div class="main-infor">
                                    <table>
                                        <tr>
                                            <th>Chủng loại</th>
                                            <th>Giống</th>
                                            <th>Giới tính</th>
                                        </tr>
                                        <tr>
                                            <td><input type="text" class="input-item" placeholder="..."></input></td>
                                            <td><input type="text" class="input-item" placeholder="..."></input></td>
                                            <td class="d-flex gap-2">
                                                <input type="radio" value="male" name="sex">
                                                <label for="male">Đực</label>
                                                <input type="radio" value="female" name="sex">
                                                <label for="male">Cái</label>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th>Tuổi</div></th>
                                            <th>Cân nặng</div></th>
                                        </tr>
                                        <tr>
                                            <td><input type="text" class="input-item" placeholder="..."></input></td>
                                            <td><input type="text" class="input-item" placeholder="..."></input></td>
                                        </tr>
                                    </table>
                                </div>
                            </div>
                        </div>
                        <div class="card-item card-boxshadow vaccination">
                            <div class="heading">DANH SÁCH VACCIN</div>
                            <div class="add-vaccin d-flex">
                                <input type="text" id="input-vaccin">
                                <button onclick="addNewAccin()"><span class="material-symbols-outlined">add</span></button>
                            </div>
                            <div class="vaccination-container">
                                <ul>
                                    <li class="vc-item">Vaccin dại</li>
                                    <li class="vc-item">Vaccin dại</li>
                                    <li class="vc-item">Vaccin dại</li>
                                </ul>
                            </div>   
                        </div>
                        <div class="card-item booking-history">
                            <div class="bh-container card-boxshadow">
                                <div class="heading">LỊCH SỬ ĐẾN SPA</div>
                                <table>
                                    <tr>
                                        <th>Dịch vụ</th>
                                        <th>Ngày</th>
                                        <th>Trạng thái</th>
                                    </tr>
                                    <tr>
                                        <td>Tỉa lông</td>
                                        <td>11/9/2025</td>
                                        <td><span class="status done">Hoàn thành</span></td>
                                    </tr>
                                    <tr>
                                        <td>Massage</td>
                                        <td>30/9/2025</td>
                                        <td><span class="status fail">Hủy</span></td>
                                    </tr>
                                </table>
                            </div>
                        </div>
                        <div class="card-item card-boxshadow diary">
                            <div class="heading">NHẬT KÝ THÚ CƯNG</div>
                            <div class="add-new-diary d-flex">
                                <input type="text" id="input-diary">
                                <button onclick="addNewDiary()"><span class="material-symbols-outlined">add</span></button>
                            </div>
                            <div class="diary-container">
                                <div class="diary-item">
                                    <div class="diary-infor">
                                        <div class="diary-date">9/8/2025</div>
                                        <div class="diary-text">Hôm nay nó biếng ăn</div>
                                    </div>
                                    <button class="remove-diary">
                                        <span class="material-symbols-outlined">close</span>
                                    </button>
                                </div>
                                <div class="diary-item">
                                    <div class="diary-infor">
                                        <div class="diary-date">9/9/2025</div>
                                        <div class="diary-text">Sáng này nó lại đi lạc, tìm mệt ghê</div>
                                    </div>
                                    <button class="remove-diary">
                                        <span class="material-symbols-outlined">close</span>
                                    </button>
                                </div>
                                <div class="diary-item">
                                    <div class="diary-infor">
                                        <div class="diary-date">20/9/2025</div>
                                        <div class="diary-text">Sáng mai không hiểu sau trông nó buồn buồn </div>
                                    </div>
                                    <button class="remove-diary">
                                        <span class="material-symbols-outlined">close</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>
    <script src="../js/sit.js"></script>
    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/chat/chat.js"></script>
    <script src="../js/me/me.js"></script>
</body>
</html>