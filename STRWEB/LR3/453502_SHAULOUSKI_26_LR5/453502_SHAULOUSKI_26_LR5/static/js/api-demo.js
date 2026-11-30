document.addEventListener('DOMContentLoaded', () => {

    const btnGeo = document.getElementById('btn-geo');
    const geoResult = document.getElementById('geo-result');

    if (btnGeo) {
        btnGeo.addEventListener('click', () => {
            if (!navigator.geolocation) {
                geoResult.innerHTML = "❌ Ваш браузер не поддерживает геолокацию.";
                return;
            }

            geoResult.innerHTML = "⏳ Определяем координаты...";
            geoResult.style.color = "#666";

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude.toFixed(4);
                    const lon = position.coords.longitude.toFixed(4);
                    geoResult.style.color = "#2e7d32";
                    geoResult.innerHTML = `✅ Ваши координаты:<br>Широта: ${lat}<br>Долгота: ${lon}`;
                },
                (error) => {
                    geoResult.style.color = "#e63946";
                    switch(error.code) {
                        case error.PERMISSION_DENIED:
                            geoResult.innerHTML = "❌ Вы запретили доступ к геолокации.";
                            break;
                        case error.POSITION_UNAVAILABLE:
                            geoResult.innerHTML = "❌ Информация о местоположении недоступна.";
                            break;
                        case error.TIMEOUT:
                            geoResult.innerHTML = "❌ Время запроса истекло.";
                            break;
                        default:
                            geoResult.innerHTML = "❌ Неизвестная ошибка.";
                    }
                }
            );
        });
    }

    const btnSpeak = document.getElementById('btn-speak');
    const speakResult = document.getElementById('speak-result');

    if (btnSpeak) {
        btnSpeak.addEventListener('click', () => {
            if (!('speechSynthesis' in window)) {
                speakResult.innerHTML = "❌ Ваш браузер не поддерживает синтез речи.";
                speakResult.style.color = "#e63946";
                return;
            }

            window.speechSynthesis.cancel();

            const text = "Качество, которому можно доверять. EliteEstate — ваше идеальное агентство недвижимости.";
            const utterance = new SpeechSynthesisUtterance(text);

            utterance.lang = 'ru-RU';
            utterance.rate = 1; // speed
            utterance.pitch = 1; // ton

            utterance.onstart = () => {
                speakResult.innerHTML = "🔊 Идет воспроизведение...";
                speakResult.style.color = "#112340";
            };

            utterance.onend = () => {
                speakResult.innerHTML = "✅ Воспроизведение завершено.";
                speakResult.style.color = "#2e7d32";
            };

            utterance.onerror = (e) => {
                speakResult.innerHTML = "❌ Ошибка воспроизведения.";
                speakResult.style.color = "#e63946";
            };

            window.speechSynthesis.speak(utterance);
        });
    }


    const btnBattery = document.getElementById('btn-battery');
    const batteryResult = document.getElementById('battery-result');

    if (btnBattery) {
        btnBattery.addEventListener('click', () => {
            if (!navigator.getBattery) {
                batteryResult.innerHTML = "❌ API батареи не поддерживается вашим браузером (обычно не работает в Firefox/Safari).";
                batteryResult.style.color = "#e63946";
                return;
            }

            batteryResult.innerHTML = "⏳ Запрашиваем данные...";
            batteryResult.style.color = "#666";

            navigator.getBattery().then(battery => {
                const updateBatteryInfo = () => {
                    const level = Math.round(battery.level * 100);
                    const charging = battery.charging ? "Да (заряжается)" : "Нет (работает от батареи)";
                    batteryResult.style.color = "#112340";
                    batteryResult.innerHTML = `
                        🔋 Уровень заряда: <strong>${level}%</strong><br>
                        ⚡ Зарядка: <strong>${charging}</strong>
                    `;
                };

                updateBatteryInfo();

                battery.addEventListener('levelchange', updateBatteryInfo);
                battery.addEventListener('chargingchange', updateBatteryInfo);
            }).catch(error => {
                batteryResult.style.color = "#e63946";
                batteryResult.innerHTML = "❌ Не удалось получить данные о батарее.";
            });
        });
    }
});