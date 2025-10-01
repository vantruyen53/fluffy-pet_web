

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="../css/account.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
    <title>Đăng ký</title>
</head>
<body>
    <div class="pre-page">
        <button class="pre-page-btn"><i class="fa-solid fa-arrow-left"></i></button>
    </div>
    
    <div class="signup-process d-flex justify-content-center">
        <div class="process-container d-flex justify-content-center align-items-center gap-2">
            <div class="process-item text-center">
                <svg width="50" height="50">
                        <circle cx="25" cy="25" r="20" stroke="lightgreen" stroke-width="2" fill="none" />
                        <text class="messageContent" x="25" y="30" font-size="1rem" text-anchor="middle" fill="lightgreen">1</text>
                    </svg>
                <div class="process-name"><small>Xác minh số điện thoại</small></div>
            </div>
            
            <div class="process-line"></div>

            <div class="process-item text-center">
                <svg width="50" height="50">
                        <circle cx="25" cy="25" r="20" stroke="lightgreen" stroke-width="2" fill="none" />
                        <text class="messageContent" x="25" y="30" font-size="1rem" text-anchor="middle" fill="lightgreen">2</text>
                    </svg>
                <div class="process-name"><small>Thông tin người dùng</small></div>
            </div>
            <div class="process-line"></div>

            <div class="process-item text-center">
                <svg width="50" height="50">
                        <circle cx="25" cy="25" r="20" stroke="lightgreen" stroke-width="2" fill="none" />
                        <text class="messageContent" x="25" y="30" font-size="1rem" text-anchor="middle" fill="lightgreen">3</text>
                    </svg>
                <div class="process-name"><small>Kết quả</small></div>
            </div>
        </div>
    </div>

    <div class="signup-success-message text-center ">
        <div class="text">
            <i class="fa-solid fa-circle-check"></i>
            Đăng ký thành công!
            <a href="./index.php">Quay lại trang login</a>
        </div>
    </div>

        <form class="sign-up-form" >
        <div class="sign-up-container">
            <div class="title">
            <h2>Đăng Ký</h2>
            </div>

            <div class="input_wapper">
            <input type="phone" id="phone" class="input_field" placeholder="Số điện thoại">
            <label for="phone" class="label">Vui lòng nhập chính xác thông tin này</label>
            </div>

            <div class="input_wapper">
            <input type="password" id="password" class="input_field" placeholder="Mật khẩu">
            <label for="password" class="label">Vui lòng nhập chính xác thông tin này</label>
            </div>

            <div class="input_wapper">
            <button id="next-to-sign-up">Tiếp tục</button>
            </div>

            <div class="others-login">
                <div class="hr">
                    <div class="line-hr"></div>
                    <div class="or">Hoặc</div>
                    <div class="line-hr"></div>
                </div>
                <div class="others-item">
                    <a href="" class="item-login" id="login-by-fb">
                        <div class="item-logo">
                                <img src="../image/fblogo.png" alt="" class="logo">
                            </div>
                            <span>Facbook</span>
                    </a>
                    <a href="" class="item-login" id="login-by-gg">
                        <div class="item-logo">
                                <img src="../image/gg.png" alt="/" class="logo">
                            </div>
                            <span>Google</span>
                    </a>
                </div>
            </div>

        </div>
        </form>

    <form action="" class="verify-phone " style="display: none;">
        <div class="verify-container">
            <div class="close-modal-otp">
                <i class="fa-solid fa-xmark" id="close-modal-otp"></i>
            </div>
            <div class="title">
                <h2>Nhập Mã Xác Thực</h2>
            </div>

            <div class="sub-title">
                <p>Mã xác thực sẽ được gởi qua SMS đến</p>
                <p class="send-to-phone my-3">0123456789</p>
            </div>

             <div class="otp-container">
                <input type="text" class="otp-input" maxlength="1" data-index="0" id="fisrt-otp-input">
                <input type="text" class="otp-input" maxlength="1" data-index="1" disabled>
                <input type="text" class="otp-input" maxlength="1" data-index="2" disabled>
                <input type="text" class="otp-input" maxlength="1" data-index="3" disabled>
                <input type="text" class="otp-input" maxlength="1" data-index="4" disabled>
                <input type="text" class="otp-input" maxlength="1" data-index="5" disabled>
            </div>

            <div class="resend-section">
                Bạn vẫn chưa nhận được? 
                <button  class="resend-btn">Gửi lại</button>
            </div>

            <button class="continue-btn" id="continueBtn" >KẾ TIẾP</button>
        </div>
    </form>

    <form action="" class="input-user" style="display: none;">
        <div class="input-user-container" >
            <div class="title text-center my-4"><h4>Nhập thông tin người dùng</h4></div>
            <div class="infor-detail d-flex">
                <div class="letf-input d-flex flex-column justify-content-center">
                    <div class="input_wapper pb-2 d-flex flex-column">
                        <input type="text" name="username" id="username" class="input_field" placeholder="Tên người dùng">
                        <label for="username" class="label">Vui lòng nhập chính xác thông tin này</label>
                    </div>

                    <div class="input_wapper pb-2 ">
                        <div class="sex d-flex gap-3">
                            <input type="radio" id="male" name="sex" value="Male">
                            <label for="male">Male</label><br>
                            <input type="radio" id="female" name="sex" value="Female">
                            <label for="female">Female</label><br>
                        </div>
                        <label class="label">Vui lòng nhập thông tin này</label>
                    </div>
                </div>
                <div class="right-input d-flex flex-column justify-content-center align-items-center position-relative">
                    <div class="img-container"><img src="/Fluffy_project/fluffySource/img/unavatar.png" alt=""></div>
                     <input type="file" id="fileInputFloat" class="file-input d-none" accept="image/*">
                     <button class="add-avt-user position-absolute ">📁</button>
                </div>
            </div>
            <div class="input_wapper text-center">
                <button class="done w-50">Tiếp tục</button>
            </div>
        </div>
    </form>
    

    <script src="../js/account/account.js"></script>
</body>
</html>