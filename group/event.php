<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/group.css">
    <title>Sự kiện | Fluffy</title>
</head>
<body>
    <?php include('../components/navbar.php')?>

    <div class="group-container d-flex">
        <aside>
            <div class="aside-container">
                <form class="search">
                    <input type="text" id="search-input" name="search-in-spa" placeholder="Tìm kiếm...">
                    <button id="icon-search"><span class="material-symbols-outlined">search</span></button>
                </form>
                <form class="post" action="">
                    <button id="post-btn">+ Đăng blog</button>
                </form>
                <div class="list-menu-nav">
                    <a href="./index.php" class="all nav-item-btn">
                        <div class="item-icon"><i class="fa-solid fa-shop"></i></div>
                        <div class="item-txt">Tất cả</div>
                    </a>
                    <a href="./blogsaved.php" class="save nav-item-btn">
                        <div class="item-icon"><i class="fa-regular fa-bookmark"></i></div>
                        <div class="item-txt">Quan tâm</div>
                    </a>
                    <a href="./myblog.php" class="my-blog nav-item-btn">
                        <div class="item-icon"><i class="fa-solid fa-list-ul"></i></div>
                        <div class="item-txt">Cá nhân</div>
                    </a>
                    <a href="./event.php" class="event nav-item-btn active">
                        <div class="item-icon"><i class="fa-solid fa-calendar-plus"></i></div>
                        <div class="item-txt">Sự kiện</div>
                    </a>
                </div>
            </div>
        </aside>
        <main>
            <div class="main-container p-4"></div>
        </main>
    </div>

    <script src="../js/sit.js"></script>
    <!-- <script src="../js/group/createBlogCard.js"></script> -->
    <script src="../js/group/group.js"></script>
    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/chat/chat.js"></script>
</body>
</html>