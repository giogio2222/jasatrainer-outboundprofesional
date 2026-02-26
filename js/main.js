document.addEventListener('DOMContentLoaded', function() {
    // Back to Top functionality
    const backToTopBtn = document.getElementById('backToTop');
    
    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            backToTopBtn.style.display = "flex";
        } else {
            backToTopBtn.style.display = "none";
        }
    };

    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // TOC Toggle
    const tocHeader = document.querySelector('.toc-header');
    const tocBody = document.querySelector('.toc-body');
    if (tocHeader && tocBody) {
        tocHeader.addEventListener('click', function() {
            const isVisible = tocBody.style.display !== 'none';
            tocBody.style.display = isVisible ? 'none' : 'block';
            this.querySelector('i').className = isVisible ? 'fas fa-chevron-down' : 'fas fa-chevron-up';
        });
    }

    // Share Buttons Logic
    window.shareArticle = function(platform) {
        const url = encodeURIComponent(window.location.href);
        const title = encodeURIComponent(document.title);
        let shareUrl = '';

        switch(platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?text=${title}&url=${url}`;
                break;
            case 'whatsapp':
                shareUrl = `https://api.whatsapp.com/send?text=${title}%20${url}`;
                break;
        }

        if (shareUrl) {
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
    };
});
