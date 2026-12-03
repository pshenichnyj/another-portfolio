
document.addEventListener("DOMContentLoaded", function () {

    // Определяем текущую страницу
    let currentPage = window.location.pathname.split("/").pop();

    // Если адрес не содержит имени файла, считаем страницей главную
    if (currentPage === "") {
        currentPage = "index.html";
    }

    // Получаем все ссылки навигационного меню
    const navigationLinks = document.querySelectorAll("nav a");

    navigationLinks.forEach(function (link) {

        const linkPage = new URL(link.href).pathname.split("/").pop();

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }

    });

    // Проверяем загрузку изображений
    const images = document.querySelectorAll("img");

    images.forEach(function (image) {

        image.addEventListener("error", function () {
            console.error("Не удалось загрузить изображение:", image.src);
        });

    });

    console.log("JavaScript успешно подключён");

});
