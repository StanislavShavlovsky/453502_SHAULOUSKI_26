document.addEventListener('DOMContentLoaded', () => {
    const birthDateInput = document.getElementById('birth-date-input');
    const checkBtn = document.getElementById('check-age-btn');
    const resultBlock = document.getElementById('age-result-block');

    if (!birthDateInput || !checkBtn || !resultBlock) return;

    checkBtn.addEventListener('click', () => {
        const dateValue = birthDateInput.value;

        if (!dateValue) {
            alert('Пожалуйста, выберите дату рождения!');
            return;
        }

        const birthDate = new Date(dateValue);
        const today = new Date();

        if (birthDate > today) {
            alert('Дата рождения не может быть в будущем!');
            return;
        }

        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        const daysOfWeek = [
            'Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'
        ];
        const dayOfWeek = daysOfWeek[birthDate.getDay()];

        resultBlock.style.display = 'block';

        if (age >= 18) {
            resultBlock.style.background = '#e8f5e9';
            resultBlock.style.borderLeft = '5px solid #2e7d32';
            resultBlock.style.color = '#1b5e20';
            resultBlock.innerHTML = `
                <h4 style="margin-top: 0; color: #2e7d32;">✅ Доступ разрешен</h4>
                <p><strong>Ваш возраст:</strong> ${age} лет(года).</p>
                <p><strong>День недели вашего рождения:</strong> ${dayOfWeek}.</p>
            `;
        } else {
            resultBlock.style.background = '#fff3e0';
            resultBlock.style.borderLeft = '5px solid #ef6c00';
            resultBlock.style.color = '#e65100';
            resultBlock.innerHTML = `
                <h4 style="margin-top: 0; color: #e65100;">⚠️ Внимание</h4>
                <p><strong>Ваш возраст:</strong> ${age} лет(года).</p>
                <p><strong>День недели вашего рождения:</strong> ${dayOfWeek}.</p>
                <p style="margin-bottom: 0;"><strong>Вам меньше 18 лет.</strong> Для использования сайта необходимо разрешение родителей.</p>
            `;

            alert(`Вам ${age} лет. Вы несовершеннолетний. Для использования сайта необходимо разрешение родителей!`);
        }
    });
});