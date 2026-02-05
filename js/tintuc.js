// Chờ trang load xong rồi chạy
document.addEventListener("DOMContentLoaded", function () {
  // Lấy tất cả các phần tử (tin tức, nút lọc và container phân trang)
  const newsItems = Array.from(document.querySelectorAll(".news"));
  const filterButtons = document.querySelectorAll(".news-cat");
  const paginationContainer = document.querySelector(".pagination");

  // Số tin tức hiển thị trên mỗi trang
  const ITEMS_PER_PAGE = 3;
  
  // Biến lưu trữ danh mục hiện tại (mặc định là hiển thị tất cả)
  let currentCategory = "all";
  let currentPage = 1;

  // Danh sách tin đã được lọc theo danh mục
  let filteredItems = newsItems;

  // Hàm lọc tin tức theo danh mục
  function filterNews(category) {
    currentCategory = category;
    currentPage = 1; // Reset về trang đầu tiên

    // Nếu là "all" thì hiển thị tất cả, nếu không thì lọc theo danh mục
    if (category === "all") {
      filteredItems = newsItems;
    } else {
      filteredItems = newsItems.filter(
        (item) => item.getAttribute("data-category") === category,
      );
    }

    // Cập nhật trạng thái active của các nút lọc
    filterButtons.forEach((btn) => {
      if (btn.getAttribute("data-category") === category) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    // Cập nhật phân trang và hiển thị trang hiện tại
    renderPagination();
    renderPage(currentPage);
  }

  // Hàm hiển thị tin tức của một trang cụ thể
  function renderPage(page) {
    // Ẩn tất cả tin tức trước đó
    newsItems.forEach((item) => item.classList.add("hidden"));

    // Tính toán vị trí bắt đầu và kết thúc của tin tức cần hiển thị
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;

    // Lấy tin tức của trang hiện tại và hiển thị
    const itemsToShow = filteredItems.slice(startIndex, endIndex);
    itemsToShow.forEach((item) => item.classList.remove("hidden"));
  }

  // Hàm tạo các nút phân trang (<<, 1, 2, 3, >>)
  function renderPagination() {
    paginationContainer.innerHTML = ""; // Xóa phân trang cũ
    const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);

    // Nếu chỉ có 1 trang hoặc ít hơn thì không cần phân trang
    if (totalPages <= 1) return;

    // Tạo nút "Trước" (<<)
    const prevBtn = document.createElement("a");
    prevBtn.href = "#";
    prevBtn.textContent = "«";
    prevBtn.onclick = (e) => {
      e.preventDefault();
      if (currentPage > 1) {
        currentPage--;
        renderPagination();
        renderPage(currentPage);
      }
    };
    paginationContainer.appendChild(prevBtn);

    // Tạo nút số trang (1, 2, 3, ...)
    for (let i = 1; i <= totalPages; i++) {
      const pageLink = document.createElement("a");
      pageLink.href = "#";
      pageLink.textContent = i;
      if (i === currentPage) pageLink.classList.add("active"); // Đánh dấu trang hiện tại

      pageLink.onclick = (e) => {
        e.preventDefault();
        currentPage = i;
        renderPagination();
        renderPage(currentPage);
      };
      paginationContainer.appendChild(pageLink);
    }

    // Tạo nút "Tiếp" (>>)
    const nextBtn = document.createElement("a");
    nextBtn.href = "#";
    nextBtn.textContent = "»";
    nextBtn.onclick = (e) => {
      e.preventDefault();
      if (currentPage < totalPages) {
        currentPage++;
        renderPagination();
        renderPage(currentPage);
      }
    };
    paginationContainer.appendChild(nextBtn);
  }

  // Gắn sự kiện click cho mỗi nút lọc danh mục
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const category = btn.getAttribute("data-category");
      filterNews(category);
    });
  });

  // Khởi động: hiển thị tất cả tin tức khi trang vừa load xong
  filterNews("all");
});
