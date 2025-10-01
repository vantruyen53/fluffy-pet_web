<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/me/me.css">
    <title>Sản phẩm đã mua</title>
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
                            <span class="material-symbols-outlined">sell</span>
                            <div class="txt">Phụ kiện đã đăng</div>
                        </a>
                    </li>
                    <li class="n-item nav-hasmenu active">
                        <a href="/fluffy/me/productbought.php">
                            <span class="material-symbols-outlined">deployed_code_update</span>
                            <div class="txt">Phụ kiện đã mua</div>
                        </a>
                    </li>
                    <li class="n-item nav-hasmenu">
                        <a href="/fluffy/me/producsold.php">
                            <span class="material-symbols-outlined">add_shopping_cart</span>
                            <div class="txt">Phụ kiện đã bán</div>
                        </a>
                    </li>
                </ul>
            </div>
        </aside>
    </div>
    <script src="./js/sit.js"></script>
</body>
</html>