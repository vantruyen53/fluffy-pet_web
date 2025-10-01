<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
    <link rel="stylesheet" href="../css/account.css">
    <title>Đổi mật khẩu</title>
</head>
<body>
    <div class="pre-page">
        <button class="pre-page-btn"><i class="fa-solid fa-arrow-left"></i></button>
    </div>

    <div class="changpw-success-message text-center ">
        <div class="text">
            <i class="fa-solid fa-circle-check"></i>
            Đổi mật khẩu thành công!
            <a href="./index.php">Quay lại trang login</a>
        </div>
    </div>

     <form class="forgot-pw-form">
      <div class="forgot-pw-container">
        <div class="title">
          <h2>Đổi mật khẩu</h2>
        </div>

         <div class="input_wapper">
          <input type="phone" id="phone" class="input_field" placeholder="Số điện thoại">
          <label for="phone" class="label">Vui lòng nhập chính xác thông tin này</label>
        </div>

        <div class="input_wapper">
          <button class="next-to-change-pw-btn">Tiếp tục</button>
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

            <button class="continue-changepw-btn" id="continueBtn" >KẾ TIẾP</button>
        </div>
    </form>

    <form action="" class="new-pw-form" style="display: none;">
        <div class="new-pw-container">
            <div class="title">
                <h2>Nhập mật khẩu mới</h2>
            </div>

            <div class="input_wapper">
                <input type="new-pw" id="new-pw" class="input_field" placeholder="Mật khẩu mới">
                <label for="new-pw" class="label">Vui lòng nhập chính xác thông tin này</label>
            </div>

            <div class="input_wapper">
                <input type="verify-new-pw" id="verify-new-pw" class="input_field" placeholder="Nhập lại mật khẩu mới">
                <label for="verify-new-pw" class="label">Vui lòng nhập chính xác thông tin này</label>
            </div>

            <div class="input_wapper">
                <button class="done-change-pw-btn">Tiếp tục</button>
            </div>
        </div>
    </form>
    <script src="../js/account/account.js"></script>
</body>
</html>