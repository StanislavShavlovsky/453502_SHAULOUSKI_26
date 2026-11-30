document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('toggle-generator');
    const controlsBlock = document.getElementById('generator-controls');
    const generateBtn = document.getElementById('btn-generate');
    const elementsContainer = document.getElementById('elements-container');
    const emptyMessage = document.getElementById('empty-message');
    const errorsBlock = document.getElementById('generator-errors');

    const inputs = {
        name: document.getElementById('attr-name'),
        placeholder: document.getElementById('attr-placeholder'),
        minlength: document.getElementById('attr-minlength'),
        maxlength: document.getElementById('attr-maxlength'),
        pattern: document.getElementById('attr-pattern'),
        required: document.getElementById('attr-required')
    };

    let savedElements = JSON.parse(localStorage.getItem('generatedPasswordInputs')) || [];

    const saveToLocalStorage = () => {
        localStorage.setItem('generatedPasswordInputs', JSON.stringify(savedElements));
    };

    const renderElement = (data) => {
        emptyMessage.style.display = 'none';

        const wrapper = document.createElement('div');
        wrapper.className = 'generated-element-wrapper';
        wrapper.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px;
            background: #fbf9f4;
            border: 1px dashed #dfd2af;
            border-radius: 6px;
            gap: 15px;
        `;

        const inputEl = document.createElement('input');
        inputEl.type = 'password';
        inputEl.name = data.name || '';
        inputEl.placeholder = data.placeholder || '';
        if (data.minlength) inputEl.minLength = data.minlength;
        if (data.maxlength) inputEl.maxLength = data.maxlength;
        if (data.pattern) inputEl.pattern = data.pattern;
        inputEl.required = data.required;

        inputEl.style.cssText = `
            flex-grow: 1;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 4px;
            font-family: inherit;
            font-size: 1rem;
        `;

        const deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = '🗑 Удалить';
        deleteBtn.style.cssText = `
            background: #e63946;
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 4px;
            cursor: pointer;
            font-weight: 600;
        `;

        deleteBtn.addEventListener('click', () => {
            wrapper.remove();
            savedElements = savedElements.filter(el => el.id !== data.id);
            saveToLocalStorage();

            if (savedElements.length === 0) {
                emptyMessage.style.display = 'block';
            }
        });

        wrapper.appendChild(inputEl);
        wrapper.appendChild(deleteBtn);
        elementsContainer.appendChild(wrapper);
    };

    savedElements.forEach(renderElement);

    toggleBtn.addEventListener('change', (e) => {
        controlsBlock.style.display = e.target.checked ? 'block' : 'none';
    });

    generateBtn.addEventListener('click', () => {
        errorsBlock.innerHTML = '';

        if (!inputs.name.value.trim()) {
            errorsBlock.innerHTML = 'Атрибут <strong>name</strong> обязателен для заполнения!';
            inputs.name.style.borderColor = 'red';
            return;
        } else {
            inputs.name.style.borderColor = '#ccc';
        }

        if (inputs.minlength.value && inputs.maxlength.value) {
            if (parseInt(inputs.minlength.value) > parseInt(inputs.maxlength.value)) {
                errorsBlock.innerHTML = 'minlength не может быть больше maxlength!';
                return;
            }
        }

        const newElementData = {
            id: Date.now(),
            name: inputs.name.value.trim(),
            placeholder: inputs.placeholder.value.trim(),
            minlength: inputs.minlength.value ? parseInt(inputs.minlength.value) : null,
            maxlength: inputs.maxlength.value ? parseInt(inputs.maxlength.value) : null,
            pattern: inputs.pattern.value.trim(),
            required: inputs.required.checked
        };

        savedElements.push(newElementData);
        saveToLocalStorage();

        renderElement(newElementData);

        Object.values(inputs).forEach(input => {
            if (input.type === 'checkbox') input.checked = false;
            else input.value = '';
        });

        const originalText = generateBtn.innerHTML;
        generateBtn.innerHTML = '✅ Элемент добавлен!';
        generateBtn.style.background = '#2e7d32';
        generateBtn.style.color = '#fff';

        setTimeout(() => {
            generateBtn.innerHTML = originalText;
            generateBtn.style.background = 'var(--gradient-gold)';
            generateBtn.style.color = '#112340';
        }, 1500);
    });
});