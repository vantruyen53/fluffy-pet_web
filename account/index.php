<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
    <link rel="stylesheet" href="../css/account.css">
    <title>Đăng nhập</title>
</head>
<body>
  <div class="pre-page">
    <button class="pre-page-btn"><i class="fa-solid fa-arrow-left"></i></button>
  </div>
    <form class="form-container">
      <div class="login_container">

        <div class="title">
          <h2>Đăng Nhập</h2>
        </div>

        <div class="input_wapper">
          <input type="text" id="user" class="input_field" placeholder="Your name">
          <label for="user" class="label">Vui lòng nhập thông tin này</label>
        </div>

         <div class="input_wapper">
          <input type="password" id="password" class="input_field" placeholder="Your password">
          <label for="password" class="label">Vui lòng nhập thông tin này</label>
        </div>

          <div class="forgot">
            <a href="/fluffy/account/forgot.php">Quên mật khẩu</a>
          </div>

        <div class="input_wapper">
          <input type="submit" class="submit" value="Đăng nhập" id="login">
          <a href="/fluffy/index.php" class="d-none login"></a>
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

        <div class="signup">
          <span>Chưa có tài khoản <a href="./signin.php">Đăng ký</a></span>
        </div>
      </div>
    </form>
    <script src="../js/account/account.js"></script>
</body>
</html>