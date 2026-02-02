// ================ NavBar ================
$(document).ready(function () {
    $("#btn-search").on("click", function (e) {
        e.stopPropagation();
        $("#search-form").addClass("active");
    });

    $(".sf-btn-close").on("click", function (e) {
        e.stopPropagation();
        $("#search-form").removeClass("active");
    });

    $("#search-form").on("submit", function (e) {
        e.preventDefault();
        $("#search-form").removeClass("active");
    });

    $(document).on("click", function (e) {
        if (!$("#search-form").is(e.target) && $("#search-form").has(e.target).length === 0 && !$("#btn-search").is(e.target) && $("#btn-search").has(e.target).length === 0) {
            $("#search-form").removeClass("active");
        }
    });
});

// HOME ========================================
$(document).ready(function () {
    var cat = $("#categories");
    cat.owlCarousel({
        margin: 10,
        // nav: true,
        loop: true,
        responsiveClass: true,
        responsive: {
            0: {
                items: 1,
            },
            576: {
                items: 2,
            },
            768: {
                items: 3,
            },
            992: {
                items: 4,
            },
            1200: {
                items: 5,
            },
        },
    });
    cat.on("mousewheel", ".owl-stage", function (e) {
        if (e.deltaY > 0) {
            cat.trigger("next.owl");
        } else {
            cat.trigger("prev.owl");
        }
        e.preventDefault();
    });
});

$(document).ready(function () {
    $("#feedbacks").owlCarousel({
        margin: 0,
        // nav: true,
        loop: true,
        responsiveClass: true,
        responsive: {
            0: {
                items: 1,
            },
        },
    });
});

$(document).ready(function () {
    $("#blog").owlCarousel({
        center: true,
        items: 2,
        loop: true,
        responsiveClass: true,
        responsive: {
            0: {
                items: 1,
            },
            576: {
                items: 1,
            },
            768: {
                margin: 20,
                items: 2,
            },
            1200: {
                margin: 50,
                items: 2,
            },
            1400: {
                margin: 20,
                items: 3,
            },
        },
    });
});

$(document).ready(function () {
    $("#brands").owlCarousel({
        center: true,
        margin: 0,
        loop: true,
        autoplay: true,
        autoplayTimeout: 1000,
        autoplayHoverPause: true,
        responsiveClass: true,
        responsive: {
            0: {
                items: 3,
            },
            768: {
                items: 4,
            },
            1200: {
                items: 5,
            },
        },
    });
});

// Nav Product ========================================
function redirectToProduct() {
    window.location.href = "product-detail.html";
}

// SHOP ========================================
$(document).ready(function () {
    const itemsPerPage = 9;
    const totalItems = $(".product-item").length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    let currentPage = 1;

    for (let i = 1; i <= totalPages; i++) {
        $(".page-numbers").append(`<button class="page-number">${i}</button>`);
    }

    function updatePagination() {
        $(".product-item").hide();
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        $(".product-item").slice(start, end).show();

        $(".page-number").removeClass("active");
        $(".page-number")
            .eq(currentPage - 1)
            .addClass("active");

        $(".prev-page").prop("disabled", currentPage === 1);
        $(".next-page").prop("disabled", currentPage === totalPages);
    }

    $(document).on("click", ".page-number", function () {
        currentPage = parseInt($(this).text());
        updatePagination();
    });

    $(".prev-page").click(function () {
        if (currentPage > 1) {
            currentPage--;
            updatePagination();
        }
    });

    $(".next-page").click(function () {
        if (currentPage < totalPages) {
            currentPage++;
            updatePagination();
        }
    });

    updatePagination();
});
