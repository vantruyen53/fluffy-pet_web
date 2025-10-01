<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/me/me.css">
    <link rel="stylesheet" href="../css/me/profile.css">
    <title>Hồ sơ của tôi</title>
</head>
<body>
    <?php include('../components/navbar.php');?>    

    <div class="home-container d-flex avoid-nav">
        <aside>
            <div class="aside-container">
                <ul class="list-menu-nav list-unstyled">
                    <li class="n-item nav-caption">THÔNG TIN</li>
                    <li class="n-item nav-hasmenu active">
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
            <div class="profile-container">
                <div class="profile-content d-flex gap-2">
                    <form class="p-infor">
                        <table class="w-100">
                            <tr>
                                <td class="lable-item"><label for="">Tên người dùng</label></td>
                                <td class="input-item"><input name="userName" class="" type="text"></td>
                            </tr>
                            <tr>
                                <td class="lable-item"><label for="">Biệt danh</label></td>
                                <td class="input-item"><input name="nickName" class="" type="text"></td>
                            </tr>
                            <tr>
                                <td class="lable-item"><label for="">Gmail</label></td>
                                <td class="input-item"><input name="userGamil" class="" type="text"></td>
                            </tr>
                            <tr>
                                <td class="lable-item"><label for="">Số điện thoại</label></td>
                                <td class="input-item"><input name="userPhone" class="" type="text"></td>
                            </tr>
                            <tr>
                                <td class="lable-item"><label for="">Giới tính</label></td>
                                <td class="input-item d-flex justify-content-start gap-5">
                                    <div class="gender-input d-flex gap-1">
                                        <input name="userGender" class="input-item" type="radio" value="male">
                                        <label for="userGender">Nam</label>
                                    </div>
                                    <div class="gender-input d-flex gap-1">
                                        <input name="userGender" class="input-item" type="radio" value="female">
                                        <label for="userGender">Nữ</label>
                                    </div>
                                </td>
                            </tr>
                        </table>
                        <div class="update-profile d-flex justify-content-center mt-3">
                            <button class="update-btn button main-bg-color text-white">Lưu</button>
                        </div>
                    </form>
                    <div class="p-avt">
                        <div class="avt-container">
                            <div class="avt"><img class="img" src="../image/unavatar.png" alt=""></div>
                            <input type="file" id="fileInputFloat" class="d-none" accept="image/*">
                            <label class="add-img main-bg-color text-white" for="fileInputFloat">
                                <span class="material-symbols-outlined">image_arrow_up</span>
                            </label>
                            <div class="type-of-img">
                                <div class="note-lbl">Dung lượng tối đa <span>1 MB</span></div>
                                <div class="note-lbl">Định dạng: <span>.jpg, .png</span></div>
                                <small><i>* Vui lòng chọn ảnh 1:1 để tránh bị vỡ *</i></small>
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