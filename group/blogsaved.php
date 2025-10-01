<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php include('../components/link.php')?>
    <link rel="stylesheet" href="../css/group.css">
    <title>Blog yêu thích | Fluffy</title>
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
                    <a href="./blogsaved.php" class="save nav-item-btn active">
                        <div class="item-icon"><i class="fa-regular fa-bookmark"></i></div>
                        <div class="item-txt">Quan tâm</div>
                    </a>
                    <a href="./myblog.php" class="my-blog nav-item-btn">
                        <div class="item-icon"><i class="fa-solid fa-list-ul"></i></div>
                        <div class="item-txt">Cá nhân</div>
                    </a>
                    <a href="./event.php" class="event nav-item-btn">
                        <div class="item-icon"><i class="fa-solid fa-calendar-plus"></i></div>
                        <div class="item-txt">Sự kiện</div>
                    </a>
                </div>
            </div>
        </aside>
        <main>
            <div class="main-container p-4">
            </div>
        </main>
    </div>

    <div class="add-blog-containter ">
    </div>
    <div class="comment-system">
        <div class="comment-container h-100 d-flex flex-column">
                <div class="header d-flex justify-content-between">
                    <div class="title">Bình luận <span>(0)</span></div>
                    <div class="close-comment"><span class="material-symbols-outlined">cancel</span></div>
                </div>
                <div style="flex: 1;" class="comments-wrp">
                    <!--comment-->
                    <div class="comment-wrp">
                        <div class="comment-item comment-parent d-flex gap-2">
                            <div class="user-avt"><img src="../image/unavatar.png" alt="" class="usr-img"></div>
                            <div class="comment-core">
                                <div class="comment-detail">
                                    <div class="c-user d-flex gap-2 justify-content-between">
                                        <p class="user-name">maxblagun</p>
                                        <div class="c-controls d-flex gap-2">
                                            <button  class="delete button">Chỉnh sửa</button>
                                            <button  class="edit button">Xóa</button>
                                        </div>
                                    </div>
                                    
                                    <p class="c-text">
                                        <span class="reply-to"></span>
                                        <span class="c-body"> Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                                            Voluptate eligendi architecto rem, nihil quibusdam maxime consectetur vero incidunt corrupti amet.
                                        </span>
                                    </p>
                                </div>
                                <div class="c-footer d-flex align-items-center gap-3">
                                    <div class="time">16-9-2025</div>
                                    <button class="reply button">Trả lời</button>
                                </div>
                            </div>
                        </div>
                        <!--replies-->
                        <div class="replies comments-wrp">
                            <div class="comment-item comment-parent d-flex gap-2">
                                <div class="user-avt"><img src="../image/unavatar.png" alt="" class="usr-img"></div>
                                <div class="comment-core">
                                    <div class="comment-detail">
                                        <div class="c-user d-flex gap-2 justify-content-between">
                                            <p class="user-name">maxblagun</p>
                                            <div class="c-controls d-flex gap-2">
                                                <button  class="delete button">Chỉnh sửa</button>
                                                <button  class="edit button">Xóa</button>
                                            </div>
                                        </div>
                                        
                                        <p class="c-text">
                                            <span class="reply-to">user demo 1</span>
                                            <span class="c-body"> Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                                                Voluptate eligendi architecto rem, nihil quibusdam maxime consectetur vero incidunt corrupti amet.
                                            </span>
                                        </p>
                                    </div>
                                    <div class="c-footer d-flex align-items-center gap-3">
                                        <div class="time">16-9-2025</div>
                                        <button class="reply button">Trả lời</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="reply-input d-flex border-top pt-3">
                    <textarea class="cmnt-input" placeholder="Bình luận..."></textarea>
                    <button class="bu-primary button main-color"><span class="material-symbols-outlined">send</span></button>
                </div> <!--reply input-->
        </div>
    </div>
    <script src="../js/sit.js"></script>
    <script src="../js/group/createBlogCard.js"></script>
    <script src="../js/group/group.js"></script>
    <script src="../js/group/postBlog.js"></script>
    <script src="../js/chat/createChatContainer.js"></script>
    <script src="../js/chat/chat.js"></script>
</body>
</html>