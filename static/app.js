document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Only apply smooth scroll if it's a section link, not just a brand link
            if (this.getAttribute('href').length > 1) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }

            // Close the navbar on mobile after clicking a link
            const navbarCollapse = document.getElementById('navbarNav');
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) {
                bsCollapse.hide();
            }
        });
    });

    // Copy buttons
    document.querySelectorAll('[data-copy-target]').forEach(button => {
        const label = button.querySelector('.copy-button-text');
        const icon = button.querySelector('i');
        let resetTimer;

        button.addEventListener('click', async () => {
            const target = document.querySelector(button.dataset.copyTarget);
            let copied = true;
            try {
                await navigator.clipboard.writeText(target.textContent.trim());
            } catch {
                // Clipboard unavailable: leave the text selected for manual copying
                window.getSelection().selectAllChildren(target);
                copied = false;
            }

            label.textContent = copied ? 'Copied!' : 'Selected';
            icon.className = copied ? 'fa-solid fa-check' : 'fa-regular fa-copy';
            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
                label.textContent = 'Copy';
                icon.className = 'fa-regular fa-copy';
            }, 2000);
        });
    });
});
