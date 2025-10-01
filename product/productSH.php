<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/product.css">
    <title>Phụ Kiện | Fluffy</title>
</head>
<body>
    <?php include('../components/navbar.php')?>

    <div class="product-container d-flex avoid-nav">
        <aside>
            <div class="aside-container">
                <form class="search">
                    <input type="text" id="search-input" name="search-in-spa" placeholder="Tìm kiếm...">
                    <button id="icon-search"><span class="material-symbols-outlined">search</span></button>
                </form>
                <div class="post text-center" action="">
                    <button id="post-btn">+ Đăng phụ kiện</button>
                </div>
                <div class="list-menu-nav">
                    <a href="./index.php" class="all nav-item-btn">
                        <span class="material-symbols-outlined">two_pager_store</span>
                        <div class="item-txt">Tất cả</div>
                    </a>
                    <a href="./productSH.php" class="p-2nd nav-item-btn active">
                        <span class="material-symbols-outlined">cached</span>
                        <div class="item-txt">Phụ kiện second-hand</div>
                    </a>
                    <a href="./shopProduct.php" class="s-p nav-item-btn">
                        <span class="material-symbols-outlined">add_shopping_cart</span>
                        <div class="item-txt">Phụ kiện shop</div>
                    </a>
                    <a href="./myProduct.php" class="my-product nav-item-btn">
                        <span class="material-symbols-outlined">deployed_code_account</span>
                        <div class="item-txt">Phụ kiện của tôi</div>
                    </a>
                </div>
            </div>
        </aside>
        <main>
            <div class="main-container p-4">
            </div>
        </main>
    </div>
    
    <div class="sell-product-container">
    </div>

    <script src="../js/product/createProductCard.js"></script>
    <script src="../js/product/renderProductCard.js"></script>
    <script src="../js/product/product.js"></script>
    <script src="../js/product/postProduct.js"></script>
    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/chat/chat.js"></script>
    <script src="../js/sit.js"></script>
</body>
</html>