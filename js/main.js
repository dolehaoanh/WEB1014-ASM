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
            
            <div class="header-right">
                <a class="header-item">
                    <img src="img/bell.svg" alt="Notification" class="header-icon" />
                </a>
                <a class="header-item">
                    <img src="img/globe.svg" alt="Region" class="header-icon" />
                </a>
                <a class="header-item">
                    <img src="img/user.svg" alt="User" class="header-icon" />
                    <div class="header-text-col">
                        <span class="text-top">Kính chào quý khách!</span>
                        <span class="text-bottom">Đăng nhập / Đăng ký</span>
                    </div>
                </a>
                <a class="header-item">
                    <div class="header-text-col">
                        <span class="text-top">Trả hàng</span>
                        <span class="text-bottom">Đơn hàng</span>
                    </div>
                    <img src="img/cart.svg" alt="Cart" class="header-icon" />
                </a>
            </div>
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
                <input class="form-search" type="text" name="" id="" placeholder="Nhập nội dung cần tìm..." required>
                <input class="btn-search" type="submit" value="Tìm kiếm">
            </form>
        </div>
        `;

        // Chạy function để highlight page hiện tại (xem giải thích ở dưới, chú ý các bước hoạt động được đánh số rõ ràng (từ 1 đến 2, 3...))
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

        const links = this.querySelectorAll(".menu ul li a");

        links.forEach((link) => {
            const linkHref = link.getAttribute("href");

            // 2. Chuẩn hóa dữ liệu ở cả 2 phía để tránh lỗi "Clean URL" (URL không đuôi)
            // (Xóa bỏ đuôi ".html" ở cả tên file hiện tại và link trong menu để so sánh chính xác: "sanpham" == "sanpham")
            const cleanCurrent = currentPage.replace(".html", "");
            const cleanLink = linkHref.replace(".html", "");

            // 3. So sánh: Nếu trang hiện tại trùng khớp với link trong menu
            if (cleanCurrent === cleanLink) {
                // Thêm class "active-page" vào thẻ a (để có thể style thêm trong CSS)
                link.classList.add("active-page");

                // Thêm style trực tiếp (inline styles) để đảm bảo hiệu ứng hiện ra ngay lập tức (dự phòng trường hợp CSS chưa nhận)
                link.style.fontWeight = "bold";
                link.style.color = "#fff";
            }
        });
    }
}

class TechToysFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = /* html */ `
        <div class="footer-container">
            <div class="footer-brand">
                <a href="index.html" class="footer-logo-link">
                    <img src="img/logo.png" alt="TechToys VN Logo" class="footer-logo" />
                </a>
                <p>TechToys VN - Nhà phân phối chính hãng các sản phẩm PlayStation và phụ kiện gaming tại Việt Nam. Cam kết sản phẩm chính hãng, giá tốt nhất.</p>
                <p>                &copy; 2026 TechToys VN. 
                Nooo...... rights reserved!
                </p>
            </div>
            <div class="footer-column">
                <h4>Sản phẩm</h4>
                <ul>
                    <li><a href="#">PlayStation 5</a></li>
                    <li><a href="#">Tay cầm</a></li>
                    <li><a href="#">Tai nghe</a></li>
                    <li><a href="#">Phụ kiện</a></li>
                </ul>
            </div>
            <div class="footer-column">
                <h4>Hỗ trợ</h4>
                <ul>
                    <li><a href="#">Hướng dẫn mua hàng</a></li>
                    <li><a href="#">Chính sách bảo hành</a></li>
                    <li><a href="#">Đổi trả hàng</a></li>
                    <li><a href="#">FAQ</a></li>
                </ul>
            </div>
            <div class="footer-column">
                <h4>Liên hệ</h4>
                <ul>
                    <li><a href="#">Facebook</a></li>
                    <li><a href="#">Zalo</a></li>
                    <li><a href="#">Email</a></li>
                    <li><a href="#">Hotline</a></li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>
                Instructor: Ms. Lê Thị Hằng (hanglt73) at FPT Polytechnic Hanoi<br />
                Design by Hào Anh (Lê Quốc Tuấn) <br>
                PH63193 - WEB1014 - GA21101 - SP26
            </p>
        </div>
        `;
    }
}

// để 'REGISTER' 2 tag tự định nghĩa (custom tags) này
customElements.define("techtoys-header", TechToysHeader);
customElements.define("techtoys-footer", TechToysFooter);
