document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.inline-form').forEach((form) => {
        form.addEventListener('submit', () => {
            form.querySelector('button').textContent = 'Updating...';
        });
    });
});
