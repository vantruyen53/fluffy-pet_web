<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/spas.css">
    <title>Spas | Fluffy</title>
</head>
<body>
    <?php include('../components/navbar.php')?>

    <div class="spas-container avoid-nav d-flex">
        <aside>
            <div class="aside-container">
                <form class="search">
                    <input type="text" id="search-input" name="search-in-spa" placeholder="Tìm kiếm...">
                    <button id="icon-search"><span class="material-symbols-outlined">search</span></button>
                </form>
                <div class="list-menu-nav">
                    <a href="./index.php" class=" nav-item-btn active">
                        <div class="item-icon"><i class="fa-solid fa-shop"></i></div>
                        <div class="item-txt">Khám phá spas</div>
                    </a>
                    <a href="./service.php" class=" nav-item-btn" >
                        <div class="item-icon"><i class="fa-solid fa-suitcase-medical"></i></div>
                        <div class="item-txt">Khám phá dịch vụ</div>
                    </a>
                </div>
                <div class="favorite-spas">
                    <div class="f-txt">Các spa yêu thích</div>
                    <div class="f-list">
                        <!-- <div class="f-item">
                            <a>
                                <div class="spa-avt"><img src="../image/unavatar.png" alt="" class="img"></div>
                                <div class="spa-name">Spa demo 1</div>
                            </a>
                        </div>
                        <div class="f-item">
                            <a>
                                <div class="spa-avt"><img src="../image/unavatar.png" alt="" class="img"></div>
                                <div class="spa-name">Spa demo 1</div>
                            </a>
                        </div>
                        <div class="f-item">
                            <a>
                                <div class="spa-avt"><img src="../image/unavatar.png" alt="" class="img"></div>
                                <div class="spa-name">Spa demo 1</div>
                            </a>
                        </div>
                        <div class="f-item">
                            <a>
                                <div class="spa-avt"><img src="../image/unavatar.png" alt="" class="img"></div>
                                <div class="spa-name">Spa demo 1</div>
                            </a>
                        </div>
                        <div class="f-item">
                            <a>
                                <div class="spa-avt"><img src="../image/unavatar.png" alt="" class="img"></div>
                                <div class="spa-name">Spa demo 1</div>
                            </a>
                        </div>
                        <div class="f-item">
                            <a>
                                <div class="spa-avt"><img src="../image/unavatar.png" alt="" class="img"></div>
                                <div class="spa-name">Spa demo 1</div>
                            </a>
                        </div>
                        <div class="f-item">
                            <a>
                                <div class="spa-avt"><img src="../image/unavatar.png" alt="" class="img"></div>
                                <div class="spa-name">Spa demo 1</div>
                            </a>
                        </div>
                        <div class="f-item">
                            <a>
                                <div class="spa-avt"><img src="../image/unavatar.png" alt="" class="img"></div>
                                <div class="spa-name">Spa demo 1</div>
                            </a>
                        </div>
                        <div class="f-item">
                            <a>
                                <div class="spa-avt"><img src="../image/unavatar.png" alt="" class="img"></div>
                                <div class="spa-name">Spa demo 1</div>
                            </a>
                        </div>
                        <div class="f-item">
                            <a>
                                <div class="spa-avt"><img src="../image/unavatar.png" alt="" class="img"></div>
                                <div class="spa-name">Spa demo 1</div>
                            </a>
                        </div> -->
                    </div>
                </div>
            </div>
        </aside>

        <main>
            <div class="main-containe p-4" id="main-container">
            </div>
        </main>
    </div>



    <!-- <script src="../js/spas/createShopCard.js"></script> -->
    <script src="../js/spas/createShopFav.js"></script>
    <script src="../js/spas/createShopCard.js"></script>
    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/chat/chat.js"></script>
    <script src="../js/sit.js"></script>
    <!-- <script type="module" src="../router.js"></script> -->
</body>
</html>