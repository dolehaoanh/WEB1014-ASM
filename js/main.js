// Định nghĩa 2 'custom tags' cho header, footer cùng với nội dung của chúng
// Thêm hiệu ứng 'highlight active link' để page nào đang active thì sẽ highlight lên (trong class TechToysHeader)
class TechToysHeader extends HTMLElement {
  connectedCallback() {
    // Thu them /* html */ vao de Prettier format code html ben trong, nhung hien tai khong thanh cong
    this.innerHTML = /* html */ `
        <div class="header">
            <a href="index.html">
                <img src="img/logo-black.png" alt="TechToys VN Logo" class="img-logo" />
            </a>
            <img src="img/social-media.png" alt="icon mang xa hoi" class="img-social-media" />
        </div>

        <div class="menu">
            <ul>
                <li><a href="index.html">Trang chủ</a></li>
                <li><a href="gioithieu.html">Giới thiệu</a></li>
                <li><a href="sanpham.html">Sản phẩm</a></li>
                <li><a href="tintuc.html">Tin tức</a></li>
                <li><a href="lienhe.html">Liên hệ</a></li>

<!-- Search box va nut tim kiem -->

            <form class="khothenhi" action="">
                <!-- THUOC TINH 'placeholder' -->
                <input class="form-search" type="text" name="" id="" placeholder="Nhập nội dung cần tìm...">
                <input class="btn-search" type="submit" value="Tìm kiếm">
            </form>

            </ul>
        </div>
        `;

    // Chạy function để highlight page hiện tại
    this.highlightActiveLink();
  }

  highlightActiveLink() {
    // Lấy tên file hiện tại, ví dụ "sanpham.html"
    const currentPath = window.location.pathname.split("/").pop();
    const links = this.querySelectorAll(".menu ul li a");

    links.forEach((link) => {
      // Kiểm tra href của link có tương ứng với tên file hiện tại ko
      if (link.getAttribute("href") === currentPath) {
        // Thêm class để điều chỉnh style trong CSS, nếu cần
        link.classList.add("active-page");

        // Không nhất thiết: thiết lập  style đặc trưng trong JS luôn (immediate feedback)
        link.style.fontWeight = "bold";
        link.style.color = "#007bff"; // (sửa màu sau)
      }
    });
  }
}

class TechToysFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = /* html */ `
        <div class="footer">
            <img src="img/logo.png" alt="" class="img-footer" />
            <p>© 2026 PH63193 - Tuan Do Hao Anh (Le Quoc Tuan)</p>
            <p>
                All content, games titles, trade names and/or trade dress, trademarks,
                artwork and associated imagery are trademarks and/or copyright
                material of their respective owners. <br />All rights reserved.
            </p>
        </div>
        `;
  }
}

// để 'REGISTER' 2 tag tự định nghĩa (custom tags) này
customElements.define("techtoys-header", TechToysHeader);
customElements.define("techtoys-footer", TechToysFooter);
