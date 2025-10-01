<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/me/me.css">
    <link rel="stylesheet" href="../css/me/myproduct.css">
    <link rel="stylesheet" href="../css/product.css">
    <title>Sản phẩm đã đăng</title>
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
                    <li class="n-item nav-hasmenu active">
                        <a href="/fluffy/me/myproducts.php">
                            <span class="material-symbols-outlined">deployed_code_update</span>
                            <div class="txt">Phụ kiện của tôi</div>
                        </a>
                    </li>
                </ul>
            </div>
        </aside>
        <main>
            <div class="my-product-container d-flex">
                <div class="link-book-mark">
                    <ul class="link-container card-boxshadow">
                        <li class="link-item">
                            <button id="post-btn" class="w-100 text-center" title="Đăng sản phẩm">
                                <span class="material-symbols-outlined">add_2</span>
                            </button>
                        </li>
                        <li class="link-item">
                           <a href="#my-product">
                                <span class="material-symbols-outlined">box_add</span>
                                <div class="txt">Phụ kiện đã đăng</div>
                           </a>
                        </li>
                        <li class="link-item">
                            <a href="#product-sold">
                                <span class="material-symbols-outlined">sell</span>
                                <div class="txt">Phụ kiện đã bán</div>
                            </a>
                        </li>
                        <li class="link-item">
                            <a href="#product-bought">
                                <span class="material-symbols-outlined">add_shopping_cart</span>
                                <div class="txt">Phụ kiện đã mua</div>
                            </a>
                        </li>
                    </ul>
                </div>
                <div class="main-container">
                    <div class="form-search">
                        <form action="" class="search d-flex">
                            <input type="text" placeholder="Tìm kiếm..." class="card-boxshadow">
                            <button><span class="material-symbols-outlined card-boxshadow">search</span></button>
                        </form>
                    </div>
                    <div class="list-of-table mt-3">
                        <div id="my-product" class="table-container card-boxshadow">
                            <div class="heading">SẢN PHẨM ĐÃ ĐĂNG</div>
                            <lable class="empty-table">
                                <i>* Bạn chưa có sản phẩm nào trong danh sách *</i>
                            </lable>
                            <table class="table-item">
                                <tr>
                                    <th>Ảnh sản phẩm</th>
                                    <th>Tên sản phẩm</th>
                                    <th>Giá sản phẩm</th>
                                    <th>Ngày đăng</th>
                                    <th>Chỉnh sửa</th>
                                    <th>Xóa sản phẩm</th>
                                </tr>
                                <tr>
                                    <td>
                                        <div class="avt">
                                            <img src="../image/unavatar.png" alt="" class="img">
                                        </div>
                                    </td>
                                    <td>Cây dừa bông 3 tầng</td>
                                    <td>VND <span class="price">170000</span></td>
                                    <td>9/8/2025</td>
                                    <td>
                                        <button class="edit-product">
                                            <span class="material-symbols-outlined">edit_square</span>
                                        </button>
                                    </td>
                                    <td>
                                        <button class="remove">
                                            <span class="material-symbols-outlined">delete</span>
                                        </button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <div class="avt">
                                            <img src="../image/unavatar.png" alt="" class="img">
                                        </div>
                                    </td>
                                    <td>Cây dừa bông 3 tầng</td>
                                    <td>VND <span class="price">170000</span></td>
                                    <td>9/8/2025</td>
                                    <td>
                                        <button class="edit-product">
                                            <span class="material-symbols-outlined">edit_square</span>
                                        </button>
                                    </td>
                                    <td>
                                        <button class="remove">
                                            <span class="material-symbols-outlined">delete</span>
                                        </button>
                                    </td>
                                </tr>
                            </table>
                        </div>
                        <div id="product-sold" class="table-container card-boxshadow">
                            <div class="heading">SẢN PHẨM ĐÃ BÁN</div>
                            <lable class="empty-table">
                                <i>* Bạn chưa có sản phẩm nào trong danh sách *</i>
                            </lable>
                            <table class="table-item">
                                <tr>
                                    <th>Ảnh sản phẩm</th>
                                    <th>Tên sản phẩm</th>
                                    <th>Giá sản phẩm</th>
                                    <th>Ngày đăng</th>
                                    <th>Ngày bán</th>
                                    <th>Người mua</th>
                                </tr>
                                <tr>
                                    <td>
                                        <div class="avt">
                                            <img src="../image/unavatar.png" alt="" class="img">
                                        </div>
                                    </td>
                                    <td>Bể cát</td>
                                    <td>VND <span class="price">150000</span></td>
                                    <td>9/6/2025</td>
                                    <td>12/8/2025</td>
                                    <td>Văn Vui Vẻ</td>
                                </tr>
                            </table>
                        </div>
                        <div id="product-bought" class="table-container card-boxshadow">
                            <div class="heading">SẢN PHẨM ĐÃ MUA</div>
                            <lable class="empty-table">
                                <i>* Bạn chưa có sản phẩm nào trong danh sách *</i>
                            </lable>
                            <table class="table-item">
                                <tr>
                                    <th>Ảnh sản phẩm</th>
                                    <th>Tên sản phẩm</th>
                                    <th>Giá sản phẩm</th>
                                    <th>Ngày mua</th>
                                    <th>Ngày bán</th>
                                    <th>Người bán</th>
                                </tr>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </main>


    </div><div class="sell-product-container">
    </div>




    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/chat/chat.js"></script>
    <script src="../js/me/myproduct.js"></script>
    <script src="../js/me/addNewProduct.js"></script>
    <script src="../js/product/postProduct.js"></script>
    <script src="../js/sit.js"></script>
</body>
</html>