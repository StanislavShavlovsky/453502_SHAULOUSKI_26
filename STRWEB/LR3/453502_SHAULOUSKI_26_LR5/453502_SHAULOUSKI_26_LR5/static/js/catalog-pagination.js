document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.catalog-item');
    const paginationContainer = document.getElementById('catalog-pagination');
    const pageSizeSelect = document.getElementById('page-size-select');

    if (!items.length || !paginationContainer) return;

    let currentPage = 1;
    let itemsPerPage = parseInt(pageSizeSelect.value) || 3;

    const renderPagination = () => {
        const totalPages = Math.ceil(items.length / itemsPerPage) || 1;
        paginationContainer.innerHTML = '';

        if (totalPages <= 1) return;

        const prevBtn = document.createElement('button');
        prevBtn.textContent = '← Назад';
        prevBtn.disabled = currentPage === 1;
        prevBtn.style.cssText = `padding: 8px 15px; border: 1px solid #112340; background: ${currentPage === 1 ? '#e0e0e0' : '#112340'}; color: ${currentPage === 1 ? '#999' : '#fff'}; cursor: ${currentPage === 1 ? 'not-allowed' : 'pointer'}; border-radius: 4px; font-weight: 600; transition: 0.2s;`;
        prevBtn.onclick = () => {
            if (currentPage > 1) {
                currentPage--;
                updateView();
            }
        };
        paginationContainer.appendChild(prevBtn);

        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            btn.textContent = i;
            btn.style.cssText = `padding: 8px 15px; border: 1px solid #112340; background: ${i === currentPage ? '#f0d67a' : '#fff'}; color: #112340; cursor: pointer; border-radius: 4px; font-weight: 600; transition: 0.2s;`;
            btn.onclick = () => {
                currentPage = i;
                updateView();
            };
            paginationContainer.appendChild(btn);
        }

        const nextBtn = document.createElement('button');
        nextBtn.textContent = 'Вперед →';
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.style.cssText = `padding: 8px 15px; border: 1px solid #112340; background: ${currentPage === totalPages ? '#e0e0e0' : '#112340'}; color: ${currentPage === totalPages ? '#999' : '#fff'}; cursor: ${currentPage === totalPages ? 'not-allowed' : 'pointer'}; border-radius: 4px; font-weight: 600; transition: 0.2s;`;
        nextBtn.onclick = () => {
            if (currentPage < totalPages) {
                currentPage++;
                updateView();
            }
        };
        paginationContainer.appendChild(nextBtn);
    };

    const updateView = () => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;

        items.forEach((item, index) => {
            if (index >= startIndex && index < endIndex) {
                item.style.setProperty('display', 'flex', 'important');
            } else {
                item.style.setProperty('display', 'none', 'important');
            }
        });

        renderPagination();
    };

    pageSizeSelect.addEventListener('change', (e) => {
        itemsPerPage = parseInt(e.target.value);
        currentPage = 1;
        updateView();
    });

    updateView();
});