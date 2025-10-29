// === Data Produk Modern & Variatif ===
const products = [
  // Elektronik
  {
    id: 1,
    name: "Smartphone Galaxy Nova X",
    category: "Elektronik",
    price: 7499000,
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=80",
    desc: "Smartphone berperforma tinggi dengan layar AMOLED 6.7 inci dan kamera ultra jernih.",
  },
  {
    id: 2,
    name: "Laptop VisionBook Pro 15",
    category: "Elektronik",
    price: 13499000,
    img: "https://images.unsplash.com/photo-1587613865763-4b8b00e56c7e?auto=format&fit=crop&w=1000&q=80",
    desc: "Laptop tipis bertenaga Intel i7 generasi terbaru dan SSD super cepat 1TB.",
  },
  {
    id: 3,
    name: 'Smart TV UltraHD 55"',
    category: "Elektronik",
    price: 8999000,
    img: "https://images.unsplash.com/photo-1593359677879-3b64d8d4c397?auto=format&fit=crop&w=1000&q=80",
    desc: "Nikmati pengalaman menonton sinematik di rumah dengan resolusi 4K UltraHD.",
  },
  {
    id: 4,
    name: "Headphone BassPro X",
    category: "Elektronik",
    price: 1250000,
    img: "https://images.unsplash.com/photo-1518443883010-de6e88f2f94a?auto=format&fit=crop&w=1000&q=80",
    desc: "Suara jernih dan bass kuat dengan konektivitas Bluetooth 5.3.",
  },
  {
    id: 5,
    name: "Smartwatch Active S2",
    category: "Elektronik",
    price: 2250000,
    img: "https://images.unsplash.com/photo-1516116216624-53e697fedbe2?auto=format&fit=crop&w=1000&q=80",
    desc: "Monitor kesehatan dan olahraga Anda dengan smartwatch stylish ini.",
  },

  // Fashion
  {
    id: 6,
    name: "Sneakers Urban Flow",
    category: "Fashion",
    price: 650000,
    img: "https://images.unsplash.com/photo-1606813902935-7c1d3a3fafd3?auto=format&fit=crop&w=1000&q=80",
    desc: "Sneakers kasual dengan desain trendi dan nyaman untuk harian.",
  },
  {
    id: 7,
    name: "Jaket Denim StreetWear",
    category: "Fashion",
    price: 480000,
    img: "https://images.unsplash.com/photo-1520975911258-7fefb0a3c3d8?auto=format&fit=crop&w=1000&q=80",
    desc: "Jaket denim klasik dengan potongan modern cocok untuk segala acara.",
  },
  {
    id: 8,
    name: "Jam Tangan ChronoSteel",
    category: "Fashion",
    price: 870000,
    img: "https://images.unsplash.com/photo-1516116216624-53e697fedbe2?auto=format&fit=crop&w=1000&q=80",
    desc: "Jam tangan elegan dengan strap kulit premium dan fitur chronograph.",
  },
  {
    id: 9,
    name: "Kacamata Stylish Vision",
    category: "Fashion",
    price: 230000,
    img: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=80",
    desc: "Tampil gaya dengan kacamata UV-protection dan frame metal ringan.",
  },
  {
    id: 10,
    name: "Tas Selempang Minimalist",
    category: "Fashion",
    price: 350000,
    img: "https://images.unsplash.com/photo-1612810806563-4b9c24c23c7c?auto=format&fit=crop&w=1000&q=80",
    desc: "Tas dengan desain simpel dan elegan, cocok untuk pria & wanita.",
  },

  // Kecantikan
  {
    id: 11,
    name: "Lipstik Matte Longwear",
    category: "Kecantikan",
    price: 99000,
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80",
    desc: "Warna intens dan tahan lama, tidak membuat bibir kering.",
  },
  {
    id: 12,
    name: "Parfum Bloom Essence",
    category: "Kecantikan",
    price: 399000,
    img: "https://images.unsplash.com/photo-1592945403245-37e41d9b27b6?auto=format&fit=crop&w=1000&q=80",
    desc: "Aroma floral lembut yang tahan hingga 8 jam.",
  },
  {
    id: 13,
    name: "Serum Glow Vita-C",
    category: "Kecantikan",
    price: 159000,
    img: "https://images.unsplash.com/photo-1603653106922-88854b62dbb2?auto=format&fit=crop&w=1000&q=80",
    desc: "Serum vitamin C mencerahkan kulit dan menyamarkan noda hitam.",
  },

  // Rumah Tangga
  {
    id: 14,
    name: "Lampu Meja LED Modern",
    category: "Rumah Tangga",
    price: 125000,
    img: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1000&q=80",
    desc: "Desain minimalis dengan tiga tingkat kecerahan dan baterai isi ulang.",
  },
  {
    id: 15,
    name: "Blender TurboMix 500W",
    category: "Rumah Tangga",
    price: 379000,
    img: "https://images.unsplash.com/photo-1590080875833-9436936f5c4f?auto=format&fit=crop&w=1000&q=80",
    desc: "Membuat jus segar dan smoothies dengan cepat dan efisien.",
  },
  {
    id: 16,
    name: "Kursi Ergonomis OfficeX",
    category: "Rumah Tangga",
    price: 1299000,
    img: "https://images.unsplash.com/photo-1616628188461-9c84f27c9b8b?auto=format&fit=crop&w=1000&q=80",
    desc: "Kursi kerja nyaman dengan sandaran punggung adjustable dan desain modern.",
  },

  // Gadget Aksesoris
  {
    id: 17,
    name: "Powerbank 20000mAh Ultra",
    category: "Aksesoris",
    price: 299000,
    img: "https://images.unsplash.com/photo-1583947215259-38e31be8758f?auto=format&fit=crop&w=1000&q=80",
    desc: "Kapasitas besar dan pengisian cepat hingga 25W, aman dibawa bepergian.",
  },
  {
    id: 18,
    name: "Charger FastCharge 65W",
    category: "Aksesoris",
    price: 189000,
    img: "https://images.unsplash.com/photo-1602080755536-e7d84e8b0a58?auto=format&fit=crop&w=1000&q=80",
    desc: "Isi daya laptop dan ponsel super cepat dengan teknologi GaN terbaru.",
  },
  {
    id: 19,
    name: "Keyboard RGB MechaLite",
    category: "Aksesoris",
    price: 750000,
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80",
    desc: "Keyboard mechanical dengan lampu RGB dinamis dan switch tactile.",
  },
  {
    id: 20,
    name: "Mouse Wireless SilentPro",
    category: "Aksesoris",
    price: 199000,
    img: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=1000&q=80",
    desc: "Mouse wireless tanpa suara klik, nyaman untuk kerja di malam hari.",
  },
];

// === Utility Functions ===
const formatRupiah = (n) => "Rp " + n.toLocaleString("id-ID");
const getUser = () => JSON.parse(localStorage.getItem("activeUser") || "null");
const getCart = () => JSON.parse(localStorage.getItem("cart") || "[]");
const saveCart = (cart) => localStorage.setItem("cart", JSON.stringify(cart));

// === Render Produk ===
function renderProducts(list) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${formatRupiah(p.price)}</p>
        <button onclick="addToCart(${p.id})">Tambah</button>
        <button class="btn-outline" onclick="showDetail(${p.id})">Detail</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// === Detail Produk ===
function showDetail(id) {
  const p = products.find((x) => x.id === id);
  const body = document.getElementById("detailBody");
  body.innerHTML = `
    <div style="text-align:center">
      <img src="${p.img}" style="width:80%;border-radius:16px;margin-bottom:20px;">
      <h2>${p.name}</h2>
      <p style="color:#0071e3;font-weight:600">${formatRupiah(p.price)}</p>
      <p style="margin:20px 0">${p.desc}</p>
      <button class="btn-primary" onclick="addToCart(${p.id})">Tambah ke Keranjang</button>
    </div>
  `;
  openModal("detailModal");
}

// === Search Produk ===
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("focus", () => {
  searchInput.value = ""; // kosongkan teks sebelumnya
  renderProducts(products); // tampilkan semua produk kembali
});

searchInput.addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const results = products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
  renderProducts(results);
});

// === Cart Logic (Final: Quantity + Delete Button) ===
function updateCartCount() {
  const cart = getCart();
  document.getElementById("cartCount").innerText = cart.reduce(
    (a, b) => a + b.qty,
    0
  );
}

function addToCart(id) {
  let cart = getCart();
  const prod = products.find((p) => p.id === id);
  const ex = cart.find((x) => x.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...prod, qty: 1 });
  saveCart(cart);
  updateCartCount();
  alert("Ditambahkan ke keranjang!");
}

function changeQty(id, amount) {
  let cart = getCart();
  const item = cart.find((x) => x.id === id);
  if (!item) return;
  item.qty += amount;
  if (item.qty <= 0) {
    if (confirm("Hapus item ini dari keranjang?")) {
      cart = cart.filter((x) => x.id !== id);
    } else {
      item.qty = 1;
    }
  }
  saveCart(cart);
  showCart();
  updateCartCount();
}

function removeItem(id) {
  let cart = getCart();
  const item = cart.find((x) => x.id === id);
  if (!item) return;
  if (confirm(`Hapus ${item.name} dari keranjang?`)) {
    cart = cart.filter((x) => x.id !== id);
    saveCart(cart);
    showCart();
    updateCartCount();
  }
}

function showCart() {
  const cart = getCart();
  const cartBody = document.getElementById("cartBody");
  let total = 0;
  cartBody.innerHTML = "";

  if (!cart.length) {
    cartBody.innerHTML = "<p>Keranjang kosong.</p>";
  } else {
    cart.forEach((i) => {
      total += i.price * i.qty;
      cartBody.innerHTML += `
        <div style="
          display:flex;
          justify-content:space-between;
          align-items:center;
          border-bottom:1px solid #ddd;
          padding:10px 0;
          gap:10px;
        ">
          <div style="flex:1;">
            <strong>${i.name}</strong><br>
            <span style="color:#007aff;font-weight:600">${formatRupiah(
              i.price * i.qty
            )}</span>
          </div>

          <div style="display:flex;align-items:center;gap:8px;">
            <button onclick="changeQty(${i.id}, -1)" 
              style="background:linear-gradient(135deg,#8e2de2,#007aff);
                     color:#fff;border:none;border-radius:6px;
                     padding:5px 9px;cursor:pointer;font-weight:bold;">−</button>
            <span style="min-width:25px;text-align:center;font-weight:600;">${i.qty}</span>
            <button onclick="changeQty(${i.id}, 1)"
              style="background:linear-gradient(135deg,#007aff,#8e2de2);
                     color:#fff;border:none;border-radius:6px;
                     padding:5px 9px;cursor:pointer;font-weight:bold;">+</button>
          </div>

          <button onclick="removeItem(${i.id})"
            style="background:none;border:none;color:#ff3b30;
                   font-size:1.2rem;cursor:pointer;margin-left:8px;"
            title="Hapus item">🗑️</button>
        </div>
      `;
    });
  }

  document.getElementById("totalPrice").innerText =
    "Total: " + formatRupiah(total);
  openModal("cartModal");
}

function checkout() {
  const user = getUser();
  if (!user) return showPopup("Silakan login terlebih dahulu!", "warning");

  localStorage.removeItem("cart");
  updateCartCount();
  closeModal("cartModal");
  showPopup("Checkout berhasil! Terima kasih sudah berbelanja di Nexara Store.", "success");

   const audio = new Audio("terimakasih.wav"); // ganti dengan path file suara Anda
  audio.play();
}
function addToCart(id) {
  let cart = getCart();
  const prod = products.find((p) => p.id === id);
  const ex = cart.find((x) => x.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...prod, qty: 1 });
  saveCart(cart);
  updateCartCount();
  showPopup("Produk berhasil ditambahkan ke keranjang!", "success");
}



// === Login/Register ===
    function getUsers() {
      return JSON.parse(localStorage.getItem("users") || "[]");
    }
    function saveUsers(users) {
      localStorage.setItem("users", JSON.stringify(users));
    }
    function getActiveUser() {
      return JSON.parse(localStorage.getItem("activeUser") || "null");
    }
    function setActiveUser(user) {
      localStorage.setItem("activeUser", JSON.stringify(user));
    }
    function closeModal(id) {
      document.getElementById(id).style.display = "none";
    }
    function openModal(id) {
      document.getElementById(id).style.display = "flex";
    }

    // ===== Register =====
    function registerUser() {
      const email = document.getElementById("authEmail").value.trim();
      const password = document.getElementById("authPass").value.trim();
      if (!email || !password) return alert("Email dan password harus diisi!");

      const users = getUsers();
      if (users.find(u => u.email === email)) return alert("Email sudah terdaftar!");

      users.push({ email, password });
      saveUsers(users);
      alert("Registrasi berhasil! Silakan login.");
      document.getElementById("authEmail").value = "";
      document.getElementById("authPass").value = "";
    }

    // ===== Login =====
    function loginUser() {
      const email = document.getElementById("authEmail").value.trim();
      const password = document.getElementById("authPass").value.trim();
      if (!email || !password) return alert("Email dan password harus diisi!");

      const users = getUsers();
      const user = users.find(u => u.email === email);

      if (!user) {
        if (confirm("Email belum terdaftar. Buat akun baru?")) {
          registerUser();
        }
        return;
      }

      if (user.password !== password) return alert("Password salah!");
      setActiveUser(user);
      alert("Login berhasil!");
      document.getElementById("authBtn").innerText = "Logout";
      closeModal("authModal");
      document.getElementById("authEmail").value = "";
      document.getElementById("authPass").value = "";
    }

    // ===== Logout =====
    function logoutUser() {
      localStorage.removeItem("activeUser");
      document.getElementById("authBtn").innerText = "Login";
      alert("Anda telah logout.");
    }

    // ===== Init =====
    window.addEventListener("load", () => {
      const user = getActiveUser();
      document.getElementById("authBtn").innerText = user ? "Logout" : "Login";
    });

    document.getElementById("authBtn").addEventListener("click", () => {
      const user = getActiveUser();
      if (user) logoutUser();
      else openModal("authModal");
    });

// === Modal ===
function openModal(id) {
  document.getElementById(id).style.display = "flex";
}
function closeModal(id) {
  document.getElementById(id).style.display = "none";
}



// === Navbar Buttons ===
document.getElementById("cartBtn").addEventListener("click", showCart);
document.getElementById("authBtn").addEventListener("click", () => {
  const u = getUser();
  if (u) logoutUser();
  else openModal("authModal");
});

// === Scroll ke Produk ===
function scrollToProducts() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}
function showPopup(message, type = "info") {
  const popup = document.getElementById("popup");
  const msg = document.getElementById("popupMessage");

  msg.innerText = message;

  switch(type) {
    case "success":
      popup.style.background = "#28a745"; // hijau
      popup.style.color = "#fff";
      break;
    case "error":
      popup.style.background = "#dc3545"; // merah
      popup.style.color = "#fff";
      break;
    case "warning":
      popup.style.background = "#ffc107"; // kuning
      popup.style.color = "#000";
      break;
    default:
      popup.style.background = "#007aff"; // biru info
      popup.style.color = "#fff";
  }

  popup.style.display = "block";

  // Hilang otomatis setelah 3 detik
  setTimeout(() => {
    popup.style.display = "none";
  }, 3000);
}


// === Init ===
renderProducts(products);
updateCartCount();
