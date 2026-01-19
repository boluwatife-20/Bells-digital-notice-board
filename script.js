function filterNotices(category) {
    let notices = document.querySelectorAll('.notice-card');

    notices.forEach(notice => {
        if (category === 'all') {
            notice.style.display = 'block';
        } else {
            if (notice.classList.contains(category)) {
                notice.style.display = 'block';
            } else {
                notice.style.display = 'none';
            }
        }
    });
}
