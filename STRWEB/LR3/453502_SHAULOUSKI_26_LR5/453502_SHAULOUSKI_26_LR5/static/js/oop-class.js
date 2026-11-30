(function () {
    'use strict';

    class BaseResident {
        constructor(surname, city) {
            this.surname = surname;
            this.city = city;
        }

        getSurname() { return this.surname; }
        getCity()    { return this.city; }

        setCity(newCity) { this.city = newCity; }

        static createFromForm(formData) {
            return new this(formData.surname, formData.city);
        }

        static renderAll(array, targetId = 'list-residents') {
            const el = document.getElementById(targetId);
            if (!el) return;

            if (!array || array.length === 0) {
                el.innerHTML = '<li style="color: gray; font-style: italic;">Список пуст...</li>';
                return;
            }

            el.innerHTML = array.map(p => p.render()).join('');
        }

        static solve(array) {
            const addressMap = new Map();

            array.forEach(person => {
                const addr = `${person.street}, д. ${person.house}, кв. ${person.apartment}`;
                if (!addressMap.has(addr)) addressMap.set(addr, []);
                addressMap.get(addr).push(person);
            });

            for (const [addr, people] of addressMap) {
                if (people.length >= 2) {
                    const city1 = people[0].getCity();
                    const match = people.find(p => p.getCity() !== city1);
                    if (match) {
                        return `Найдено совпадение! <br>Адрес: <b>${addr}</b><br>` +
                               `Жители: <b>${people[0].getSurname()} (${city1})</b>` +
                               ` и <b>${match.getSurname()} (${match.getCity()})</b>`;
                    }
                }
            }
            return 'Совпадений не найдено.';
        }

        static showResult(array, targetId = 'result-text') {
            const el = document.getElementById(targetId);
            if (!el) return;
            el.innerHTML = this.solve(array);
        }

        render() {
            return `<li>${this.getSurname()} — г. ${this.getCity()}</li>`;
        }
    }

    class VitebskResident extends BaseResident {
        constructor(surname, city, street, house, apartment) {
            super(surname, city);
            this.street    = street;
            this.house     = house;
            this.apartment = apartment;
        }

        static createFromForm(formData) {
            return new this(
                formData.surname, formData.city,
                formData.street, formData.house, formData.apartment
            );
        }

        render() {
            return `<li><b>${this.getSurname()}</b> (г. ${this.getCity()}) — ул. ` +
                   `${this.street}, д. ${this.house}, кв. ${this.apartment}</li>`;
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        let residents = [];
        const list   = document.getElementById('list-residents');
        const result = document.getElementById('result-text');
        const modeRadios = document.querySelectorAll('input[name="oop-mode"]');

        const FIELD_IDS = ['inp-surname', 'inp-city', 'inp-street', 'inp-house', 'inp-apartment'];

        function getMode() {
            const checked = document.querySelector('input[name="oop-mode"]:checked');
            return checked ? checked.value : null;
        }

        function readForm() {
            const data = {};
            FIELD_IDS.forEach(id => {
                const el = document.getElementById(id);
                data[id.replace('inp-', '')] = el ? el.value.trim() : '';
            });
            return data;
        }

        function clearForm() {
            FIELD_IDS.forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
        }

        document.getElementById('btn-add-person').addEventListener('click', () => {
            if (getMode() !== 'class') return;

            const formData = readForm();
            const required = ['surname', 'city', 'street', 'house', 'apartment'];
            for (const key of required) {
                if (!formData[key]) {
                    alert('Заполните все обязательные поля!');
                    return;
                }
            }

            residents.push(VitebskResident.createFromForm(formData));
            clearForm();
            VitebskResident.renderAll(residents, 'list-residents');
        });

        document.getElementById('btn-solve').addEventListener('click', () => {
            if (getMode() !== 'class') return;
            VitebskResident.showResult(residents, 'result-text');
        });

        modeRadios.forEach(radio => {
            radio.addEventListener('change', e => {
                residents = [];
                if (e.target.value === 'class') {
                    list.innerHTML = '<li style="color: gray; font-style: italic;">Используется класс (ES6). Добавьте жителей.</li>';
                    result.innerHTML = '';
                }
            });
        });
    });
})();