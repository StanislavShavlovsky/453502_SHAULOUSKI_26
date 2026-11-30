document.addEventListener('DOMContentLoaded', () => {
    const tbody = document.getElementById('staff-table-body');
    if (!tbody) return;

    const NO_PHOTO = (typeof NO_PHOTO_URL !== 'undefined' && NO_PHOTO_URL) ? NO_PHOTO_URL : '/static/images/no-photo.png';

    let employees = [...initialEmployees];
    let filteredEmployees = [...employees];
    let currentPage = 1;
    const rowsPerPage = 3;
    let sortDirection = 1;
    let currentSortKey = 'name';
    let selectedIds = new Set();

    const paginationContainer = document.getElementById('staff-pagination');
    const searchInput = document.getElementById('staff-search');
    const searchBtn = document.getElementById('staff-search-btn');
    const detailsBlock = document.getElementById('staff-details');
    const detailsContent = document.getElementById('staff-details-content');
    const selectAllCheck = document.getElementById('select-all-staff');
    const rewardBtn = document.getElementById('btn-reward');
    const rewardResult = document.getElementById('reward-result');

    const preloader = document.querySelector('.preloader');

    const simulateLoading = (callback) => {
        if (preloader) preloader.style.display = 'flex';
        setTimeout(() => {
            callback();
            if (preloader) preloader.style.display = 'none';
        }, 600);
    };

    const showAddFormBtn = document.getElementById('btn-show-add-form');
    const addForm = document.getElementById('add-staff-form');
    const submitBtn = document.getElementById('btn-submit-staff');
    const formErrors = document.getElementById('form-errors');
    const inputs = {
        name: document.getElementById('new-name'),
        position: document.getElementById('new-position'),
        email: document.getElementById('new-email'),
        phone: document.getElementById('new-phone'),
        url: document.getElementById('new-url'),
        photo: document.getElementById('new-photo')
    };

    const validatePhone = (phone) => {
        const regex = /^(\+375|80)\s?\(?(29|25|33|44|17)\)?\s?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;
        return regex.test(phone.trim());
    };

    const validateURL = (url) => {
        const regex = /^https?:\/\/.*\.(php|html)$/i;
        return regex.test(url.trim());
    };

    const checkFormValidity = () => {
        let isValid = true;
        let errors = [];

        if (!inputs.name.value.trim()) { errors.push('Введите ФИО'); isValid = false; }
        if (!inputs.position.value.trim()) { errors.push('Введите должность'); isValid = false; }
        if (!inputs.email.value.includes('@')) { errors.push('Некорректный Email'); isValid = false; }

        if (!validatePhone(inputs.phone.value)) {
            errors.push('Некорректный телефон. Пример: +375 (29) 111-22-33');
            isValid = false;
            inputs.phone.style.borderColor = 'red';
            inputs.phone.style.backgroundColor = '#ffe6e6';
        } else {
            inputs.phone.style.borderColor = '#ccc';
            inputs.phone.style.backgroundColor = '#fff';
        }

        if (!validateURL(inputs.url.value)) {
            errors.push('URL должен быть http(s)://... и заканчиваться на .php или .html');
            isValid = false;
            inputs.url.style.borderColor = 'red';
            inputs.url.style.backgroundColor = '#ffe6e6';
        } else {
            inputs.url.style.borderColor = '#ccc';
            inputs.url.style.backgroundColor = '#fff';
        }

        if (inputs.photo && inputs.photo.value.trim()) {
            const photoUrl = inputs.photo.value.trim();
            const isPhotoUrl = /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp|svg)$/i.test(photoUrl) || photoUrl.startsWith('/') || photoUrl.startsWith('data:image/');
            if (!isPhotoUrl) {
                inputs.photo.style.borderColor = 'red';
                inputs.photo.style.backgroundColor = '#ffe6e6';
            } else {
                inputs.photo.style.borderColor = '#ccc';
                inputs.photo.style.backgroundColor = '#fff';
            }
        } else if (inputs.photo) {
            inputs.photo.style.borderColor = '#ccc';
            inputs.photo.style.backgroundColor = '#fff';
        }

        formErrors.innerHTML = errors.join('<br>');
        submitBtn.disabled = !isValid;
        return isValid;
    };

    Object.values(inputs).forEach(input => {
        if (input) input.addEventListener('input', checkFormValidity);
    });

    const renderTable = () => {
        filteredEmployees.sort((a, b) => {
            let valA = a[currentSortKey] || '';
            let valB = b[currentSortKey] || '';
            return valA.localeCompare(valB) * sortDirection;
        });

        const totalPages = Math.ceil(filteredEmployees.length / rowsPerPage) || 1;
        if (currentPage > totalPages) currentPage = totalPages;

        const startIndex = (currentPage - 1) * rowsPerPage;
        const paginatedEmployees = filteredEmployees.slice(startIndex, startIndex + rowsPerPage);

        tbody.innerHTML = '';
        if (paginatedEmployees.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 20px;">Нет данных</td></tr>';
            return;
        }

        paginatedEmployees.forEach(emp => {
            const tr = document.createElement('tr');
            tr.style.cursor = 'pointer';
            tr.style.borderBottom = '1px solid #dfd2af';
            tr.style.transition = 'background 0.2s';

            if (selectedIds.has(emp.id)) {
                tr.style.backgroundColor = '#f0f7fa';
            }

            tr.addEventListener('click', (e) => {
                if (e.target.type !== 'checkbox') {
                    detailsBlock.style.display = 'block';
                    detailsContent.innerHTML = `
                        <img src="${emp.photo || NO_PHOTO}"
                             alt="Фото ${emp.name}"
                             style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; float: left; margin-right: 15px; margin-bottom: 10px; border: 2px solid #dfd2af;"
                             onerror="this.onerror=null;this.src='${NO_PHOTO}';">
                        <p style="margin: 0 0 6px 0;"><strong>ФИО:</strong> ${emp.name}</p>
                        <p style="margin: 0 0 6px 0;"><strong>Должность:</strong> ${emp.position}</p>
                        <p style="margin: 0 0 6px 0;"><strong>Email:</strong> ${emp.email || '—'}</p>
                        <p style="margin: 0 0 6px 0;"><strong>Телефон:</strong> ${emp.phone || '—'}</p>
                        <div style="clear: both;"></div>
                    `;
                }
            });

            tr.innerHTML = `
                <td style="padding: 10px; border: 1px solid #dfd2af; text-align: center; width: 40px;">
                    <input type="checkbox" class="staff-checkbox" data-id="${emp.id}" ${selectedIds.has(emp.id) ? 'checked' : ''} style="cursor: pointer;">
                </td>
                <td style="padding: 10px; border: 1px solid #dfd2af; text-align: center; width: 80px;">
                    <img src="${emp.photo || NO_PHOTO}"
                         alt="Фото ${emp.name}"
                         style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover; border: 2px solid #dfd2af; display: inline-block; vertical-align: middle;"
                         onerror="this.onerror=null;this.src='${NO_PHOTO}';">
                </td>
                <td style="padding: 10px; border: 1px solid #dfd2af;">${emp.name}</td>
                <td style="padding: 10px; border: 1px solid #dfd2af;">${emp.position}</td>
                <td style="padding: 10px; border: 1px solid #dfd2af;">${emp.email || '—'}</td>
                <td style="padding: 10px; border: 1px solid #dfd2af;">${emp.phone || '—'}</td>
            `;
            tbody.appendChild(tr);
        });

        document.querySelectorAll('.staff-checkbox').forEach(cb => {
            cb.addEventListener('change', (e) => {
                const row = e.target.closest('tr');
                if (e.target.checked) {
                    selectedIds.add(e.target.dataset.id);
                    if (row) row.style.backgroundColor = '#f0f7fa';
                } else {
                    selectedIds.delete(e.target.dataset.id);
                    if (row) row.style.backgroundColor = '';
                }
            });
        });

        renderPagination(totalPages);
    };

    const renderPagination = (totalPages) => {
        paginationContainer.innerHTML = '';
        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            btn.textContent = i;
            btn.style.padding = '6px 12px';
            btn.style.border = '1px solid #112340';
            btn.style.background = i === currentPage ? '#112340' : '#fff';
            btn.style.color = i === currentPage ? '#fff' : '#112340';
            btn.style.cursor = 'pointer';
            btn.style.borderRadius = '4px';

            btn.addEventListener('click', () => {
                simulateLoading(() => {
                    currentPage = i;
                    renderTable();
                });
            });
            paginationContainer.appendChild(btn);
        }
    };

    searchBtn.addEventListener('click', () => {
        simulateLoading(() => {
            const query = searchInput.value.toLowerCase().trim();
            filteredEmployees = employees.filter(emp =>
                emp.name.toLowerCase().includes(query) ||
                emp.position.toLowerCase().includes(query)
            );
            currentPage = 1;
            renderTable();
        });
    });

    document.querySelectorAll('th[data-sort]').forEach(th => {
        th.addEventListener('click', () => {
            const sortKey = th.dataset.sort;
            if (sortKey === 'check') return;

            simulateLoading(() => {
                if (currentSortKey === sortKey) {
                    sortDirection *= -1;
                } else {
                    currentSortKey = sortKey;
                    sortDirection = 1;
                }

                document.querySelectorAll('th[data-sort]').forEach(header => {
                    if (header.dataset.sort === 'check') return;
                    header.textContent = header.textContent.replace(' ↑', '').replace(' ↓', '').replace(' ↕', '') + ' ↕';
                });
                th.textContent = th.textContent.replace(' ↕', '').replace(' ↑', '').replace(' ↓', '') + (sortDirection === 1 ? ' ↑' : ' ↓');

                renderTable();
            });
        });
    });

    selectAllCheck.addEventListener('change', (e) => {
        const checkboxes = document.querySelectorAll('.staff-checkbox');
        checkboxes.forEach(cb => {
            cb.checked = e.target.checked;
            const row = cb.closest('tr');
            if (e.target.checked) {
                selectedIds.add(cb.dataset.id);
                if (row) row.style.backgroundColor = '#f0f7fa';
            } else {
                selectedIds.delete(cb.dataset.id);
                if (row) row.style.backgroundColor = '';
            }
        });
    });

    rewardBtn.addEventListener('click', () => {
        if (selectedIds.size === 0) {
            alert('Выберите хотя бы одного сотрудника!');
            return;
        }

        simulateLoading(() => {
            const selectedNames = employees
                .filter(emp => selectedIds.has(emp.id))
                .map(emp => emp.name);

            rewardResult.style.display = 'block';
            rewardResult.innerHTML = `🎉 <strong>Приказ о премировании:</strong><br>Настоящим приказываю премировать следующих сотрудников: <br><br><em>${selectedNames.join(', ')}</em>`;
        });
    });

    showAddFormBtn.addEventListener('click', () => {
        addForm.style.display = addForm.style.display === 'none' ? 'block' : 'none';
    });

    submitBtn.addEventListener('click', () => {
        if (!checkFormValidity()) return;

        simulateLoading(() => {
            const photoUrl = inputs.photo && inputs.photo.value.trim() ? inputs.photo.value.trim() : NO_PHOTO;

            const newEmp = {
                id: 'new_' + Date.now(),
                name: inputs.name.value.trim(),
                position: inputs.position.value.trim(),
                email: inputs.email.value.trim(),
                phone: inputs.phone.value.trim(),
                photo: photoUrl
            };

            employees.push(newEmp);
            filteredEmployees = [...employees];

            Object.values(inputs).forEach(input => {
                if (!input) return;
                input.value = '';
                input.style.borderColor = '#ccc';
                input.style.backgroundColor = '#fff';
            });
            formErrors.innerHTML = '';
            submitBtn.disabled = true;
            addForm.style.display = 'none';

            renderTable();
        });
    });

    renderTable();
});