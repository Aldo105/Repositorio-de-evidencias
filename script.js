document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const catalogoContents = document.querySelectorAll('.catalogo-content');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault(); 

            navItems.forEach(nav => nav.classList.remove('active'));
            catalogoContents.forEach(content => content.classList.remove('active'));

            e.target.classList.add('active');

            const targetCatalogoId = e.target.dataset.catalogo;
            const targetCatalogo = document.getElementById(targetCatalogoId);
            if (targetCatalogo) {
                targetCatalogo.classList.add('active');
            }
        });
    });
});