// Định nghĩa 2 'custom tags' cho header, footer cùng với nội dung của chúng
// Thêm hiệu ứng 'highlight active link' để page nào đang active thì sẽ highlight lên (trong class TechToysHeader)
class TechToysHeader extends HTMLElement {
  connectedCallback() {
    // Thu them /* html */ vao de Prettier format code html ben trong, nhung hien tai khong thanh cong
    this.innerHTML = /*html*/ `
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
            </ul>

            <!-- Search box va nut tim kiem -->
            <form class="search-container" action="">
                <!-- THUOC TINH 'placeholder' -->
                <input class="form-search" type="text" name="" id="" placeholder="Nhập nội dung cần tìm...">
                <input class="btn-search" type="submit" value="Tìm kiếm">
            </form>
        </div>
        `;

    // Chạy function để highlight page hiện tại
    this.highlightActiveLink();
  }

  // Hàm để highlight link của trang hiện tại trong menu:
highlightActiveLink() { 
        // 1. Lấy tên file của trang hiện tại (ví dụ: "sanpham.html")
        // Logic: Lấy toàn bộ đường dẫn URL, cắt ra bằng dấu "/", và lấy phần tử cuối cùng
        let currentPage = window.location.pathname.split("/").pop();

        // XỬ LÝ LỖI TRANG CHỦ (HOME): 
        // Nếu kết quả trả về là rỗng (khi người dùng vào trang gốc kiểu "lequoctuan.com/"), 
        // thì hệ thống sẽ tự động hiểu đó là file "index.html"
        if (currentPage === "") {
            currentPage = "index.html";
        }

        const links = this.querySelectorAll('.menu ul li a');
        
        links.forEach(link => {
            const linkHref = link.getAttribute('href');
            
            // 2. Chuẩn hóa dữ liệu ở cả 2 phía để tránh lỗi "Clean URL" (URL không đuôi)
            // (Xóa bỏ đuôi ".html" ở cả tên file hiện tại và link trong menu để so sánh chính xác: "sanpham" == "sanpham")
            const cleanCurrent = currentPage.replace('.html', '');
            const cleanLink = linkHref.replace('.html', '');

            // 3. So sánh: Nếu trang hiện tại trùng khớp với link trong menu
            if (cleanCurrent === cleanLink) {
                // Thêm class "active-page" vào thẻ a (để có thể style thêm trong CSS)
                link.classList.add('active-page');
                
                // Thêm style trực tiếp (inline styles) để đảm bảo hiệu ứng hiện ra ngay lập tức (dự phòng trường hợp CSS chưa nhận)
                link.style.fontWeight = "bold";
                link.style.color = "#007bff";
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
