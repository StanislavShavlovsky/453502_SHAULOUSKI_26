(function () {
    'use strict';

    function Resident(surname, city) {
        this.surname = surname;
        this.city = city;
    }

    Resident.prototype.getSurname = function () { return this.surname; };
    Resident.prototype.getCity    = function () { return this.city; };

    Resident.prototype.setCity = function (newCity) { this.city = newCity; };

    Resident.createFromForm = function (formData) {
        return new this(formData.surname, formData.city);
    };

    Resident.renderAll = function (array, targetId) {
        const el = document.getElementById(targetId || 'list-residents');
        if (!el) return;

        if (!array || array.length === 0) {
            el.innerHTML = '<li style="color: gray; font-style: italic;">Список пуст...</li>';
            return;
        }

        el.innerHTML = array.map(function (p) { return p.render(); }).join('');
    };

    Resident.solve = function (array) {
        const addressMap = Object.create(null);

        array.forEach(function (person) {
            const addr = person.street + ', д. ' + person.house + ', кв. ' + person.apartment;
            if (!addressMap[addr]) addressMap[addr] = [];
            addressMap[addr].push(person);
        });

        for (const addr in addressMap) {
            const people = addressMap[addr];
            if (people.length >= 2) {
                const city1 = people[0].getCity();
                const match = people.find(function (p) { return p.getCity() !== city1; });
                if (match) {
                    return 'Найдено совпадение! <br>Адрес: <b>' + addr + '</b><br>' +
                           'Жители: <b>' + people[0].getSurname() + ' (' + city1 + ')</b>' +
                           ' и <b>' + match.getSurname() + ' (' + match.getCity() + ')</b>';
                }
            }
        }
        return 'Совпадений не найдено.';
    };

    Resident.showResult = function (array, targetId) {
        const el = document.getElementById(targetId || 'result-text');
        if (!el) return;
        el.innerHTML = this.solve(array);
    };

    Resident.prototype.render = function () {
        return '<li>' + this.getSurname() + ' — г. ' + this.getCity() + '</li>';
    };

    function VitebskResident(surname, city, street, house, apartment) {
        Resident.call(this, surname, city);
        this.street    = street;
        this.house     = house;
        this.apartment = apartment;
    }

    VitebskResident.prototype = Object.create(Resident.prototype);
    VitebskResident.prototype.constructor = VitebskResident;

    Object.setPrototypeOf(VitebskResident, Resident);

    VitebskResident.createFromForm = function (formData) {
        return new this(
            formData.surname, formData.city,
            formData.street, formData.house, formData.apartment
        );
    };

    VitebskResident.prototype.render = function () {
        return '<li><b>' + this.getSurname() + '</b> (г. ' + this.getCity() + ') — ул. ' +
               this.street + ', д. ' + this.house + ', кв. ' + this.apartment + '</li>';
    };

    document.addEventListener('DOMContentLoaded', function () {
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
            FIELD_IDS.forEach(function (id) {
                const el = document.getElementById(id);
                data[id.replace('inp-', '')] = el ? el.value.trim() : '';
            });
            return data;
        }

        function clearForm() {
            FIELD_IDS.forEach(function (id) {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
        }

        document.getElementById('btn-add-person').addEventListener('click', function () {
            if (getMode() !== 'prototype') return;

            const formData = readForm();
            const required = ['surname', 'city', 'street', 'house', 'apartment'];
            for (let i = 0; i < required.length; i++) {
                if (!formData[required[i]]) {
                    alert('Заполните все обязательные поля!');
                    return;
                }
            }

            residents.push(VitebskResident.createFromForm(formData));
            clearForm();
            VitebskResident.renderAll(residents, 'list-residents');
        });

        document.getElementById('btn-solve').addEventListener('click', function () {
            if (getMode() !== 'prototype') return;
            VitebskResident.showResult(residents, 'result-text');
        });

        modeRadios.forEach(function (radio) {
            radio.addEventListener('change', function (e) {
                residents = [];
                if (e.target.value === 'prototype') {
                    list.innerHTML = '<li style="color: gray; font-style: italic;">Используется прототипное наследование. Добавьте жителей.</li>';
                    result.innerHTML = '';
                }
            });
        });
    });
})();