$(document).ready(function () {
    const body = $('body');
    const themeToggle = $('#theme-toggle');

    // 1. Check for saved theme preference in local storage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.addClass('dark-theme');
        themeToggle.removeClass('fa-moon').addClass('fa-sun');
    }

    // 2. Add a click event listener to the icon
    themeToggle.on('click', function (e) {
        e.preventDefault(); // Prevent the link from jumping the page

        // Toggle the 'dark-theme' class on the body
        body.toggleClass('dark-theme');

        // Swap the icon
        if (body.hasClass('dark-theme')) {
            themeToggle.removeClass('fa-moon').addClass('fa-sun');
            localStorage.setItem('theme', 'dark'); // Save preference
        } else {
            themeToggle.removeClass('fa-sun').addClass('fa-moon');
            localStorage.setItem('theme', 'light'); // Save preference
        }
    });
});