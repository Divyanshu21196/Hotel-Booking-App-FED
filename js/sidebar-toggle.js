document.addEventListener('DOMContentLoaded', function() {
    const sidebar = document.querySelector('.sidebar');
    const toggleBtn = document.querySelector('.sidebar__toggle');
    toggleBtn.addEventListener('click', function() {
        sidebar.classList.toggle('sidebar--collapsed');
    });
});
