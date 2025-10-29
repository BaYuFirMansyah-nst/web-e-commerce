<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <div class="modal" id="authModal">
      <div class="modal-content small">
        <span class="close" onclick="closeModal('authModal')">&times;</span>
        <h3>Akses Akun</h3>
        <input type="email" id="authEmail" placeholder="Email" />
        <input type="password" id="authPass" placeholder="Password" />
        <div class="auth-actions">
          <button class="btn-primary" onclick="loginUser()">Login</button>
          <button class="btn-outline" onclick="registerUser()">Register</button>
        </div>
      </div>
    </div>
</body>
</html>