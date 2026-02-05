document.addEventListener("DOMContentLoaded", function () {
  const newsItems = Array.from(document.querySelectorAll(".news"));
  const filterButtons = document.querySelectorAll(".news-cat");
  const paginationContainer = document.querySelector(".pagination");

  const ITEMS_PER_PAGE = 3;
  let currentCategory = "all";
  let currentPage = 1;
  let filteredItems = newsItems;

  function filterNews(category) {
    currentCategory = category;
    currentPage = 1; // Reset to page 1

    if (category === "all") {
      filteredItems = newsItems;
    } else {
      filteredItems = newsItems.filter(
        (item) => item.getAttribute("data-category") === category,
      );
    }

    // Update active button state
    filterButtons.forEach((btn) => {
      if (btn.getAttribute("data-category") === category) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    renderPagination();
    renderPage(currentPage);
  }

  function renderPage(page) {
    // Hide all items first
    newsItems.forEach((item) => item.classList.add("hidden"));

    // Calculate start and end index
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;

    // Show items for current page
    const itemsToShow = filteredItems.slice(startIndex, endIndex);
    itemsToShow.forEach((item) => item.classList.remove("hidden"));
  }

  function renderPagination() {
    paginationContainer.innerHTML = "";
    const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);

    if (totalPages <= 1) return; // Hide pagination if only 1 page

    // Prev Button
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

    // Page Numbers
    for (let i = 1; i <= totalPages; i++) {
      const pageLink = document.createElement("a");
      pageLink.href = "#";
      pageLink.textContent = i;
      if (i === currentPage) pageLink.classList.add("active");

      pageLink.onclick = (e) => {
        e.preventDefault();
        currentPage = i;
        renderPagination();
        renderPage(currentPage);
      };
      paginationContainer.appendChild(pageLink);
    }

    // Next Button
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

  // Init Events
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const category = btn.getAttribute("data-category");
      filterNews(category);
    });
  });

  // Initial render
  filterNews("all");
});
