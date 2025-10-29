<?php 
include 'login.php'

?>

<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Nexara Store | Innovation Meets Simplicity</title>
    <link rel="stylesheet" href="style.css" />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="popup" style="
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #007aff;
  color: #fff;
  padding: 16px 24px;
  border-radius: 12px;
  display: none;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  z-index: 1000;
">
  <span id="popupMessage"></span>
</div>

    <?php 
    include 'nav.php'
    ?>

    <header class="hero">
      <div class="hero-content">
        <h1>Innovation Meets Simplicity.</h1>
        <p>
          Temukan produk modern dengan desain elegan dan fungsionalitas terbaik.
        </p>
        <button class="btn-primary" onclick="scrollToProducts()">
          Belanja Sekarang
        </button>
      </div>
    </header>

    <?php 
    include 'cari.php'
    ?>

    <footer class="footer">
      <p>© 2025 Nexara Store. Designed with love and solidarity.</p>
    </footer>

    <div class="modal" id="detailModal">
      <div class="modal-content">
        <span class="close" onclick="closeModal('detailModal')">&times;</span>
        <div id="detailBody"></div>
      </div>
    </div>
    <?php  
    include 'checkout.php'
    ?>

    
    

    <script src="script.js"></script>
  </body>
</html>
