document.addEventListener('DOMContentLoaded', () => {
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Treure la classe activa de tots els botons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Afegir la classe activa al botó seleccionat
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            // Filtrar les targetes de projectes
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

});