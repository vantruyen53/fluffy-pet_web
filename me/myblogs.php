<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/me/me.css">
    <link rel="stylesheet" href="../css/me/postBlog.css">
    <title>Blog đã đăng</title>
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
                    <li class="n-item nav-hasmenu active">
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
            <div class="main-container">
                <div class="add-input d-flex">
                    <button title="Đăng blog" class="main-bg-color text-white add-new-blog-btn"><span class="material-symbols-outlined">add</span></button>
                </div>
            </div>
        </main>
    </div>

    <div class="add-blog-containter ">
    </div>

    <script src="../js/me/me.js"></script>
    <script src="../js/group/createBlogCard.js"></script>
    <script src="../js/group/group.js"></script>
    <script src="../js/me/postMyBlog.js"></script>
    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/chat/chat.js"></script>
    <script src="../js/product/postProduct.js"></script>
    <script src="../js/sit.js"></script>
</body>
</html>