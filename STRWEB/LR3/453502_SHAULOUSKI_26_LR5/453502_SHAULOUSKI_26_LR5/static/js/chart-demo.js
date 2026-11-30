document.addEventListener('DOMContentLoaded', () => {
    let myChart = null;

    const btnBuild = document.getElementById('btn-build');
    const btnSave = document.getElementById('btn-save');

    const seriesFunc = (x, nMax) => {
        let sum = 0;
        for (let n = 0; n <= nMax; n++) {
            sum += 1 / ((2 * n + 1) * Math.pow(x, 2 * n + 1));
        }
        return 2 * sum;
    };

    const mathFunc = (x) => {
        return Math.log((x + 1) / (x - 1));
    };

    const buildChart = () => {
        const xStart = parseFloat(document.getElementById('x-start').value);
        const xEnd = parseFloat(document.getElementById('x-end').value);
        const nTerms = parseInt(document.getElementById('n-terms').value);

        if (xStart <= 1 || xEnd <= 1 || xStart >= xEnd) {
            alert('Пожалуйста, введите корректный диапазон x > 1 (от меньшего к большему).');
            return;
        }

        const labels = [];
        const seriesData = [];
        const mathData = [];
        const tableBody = document.getElementById('table-body');

        tableBody.innerHTML = '';

        const step = (xEnd - xStart) / 50;

        for (let x = xStart; x <= xEnd + 0.0001; x += step) {
            const fixedX = parseFloat(x.toFixed(2));

            const seriesVal = seriesFunc(fixedX, nTerms);
            const mathVal = mathFunc(fixedX);

            labels.push(fixedX);
            seriesData.push(seriesVal);
            mathData.push(mathVal);

            if (labels.length % 8 === 0 || labels.length === 1) {
                const eps = Math.abs(mathVal - seriesVal);
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td style="padding: 8px; border: 1px solid #dfd2af; text-align: center;">${fixedX}</td>
                    <td style="padding: 8px; border: 1px solid #dfd2af; text-align: center;">${nTerms}</td>
                    <td style="padding: 8px; border: 1px solid #dfd2af; text-align: center;">${seriesVal.toFixed(6)}</td>
                    <td style="padding: 8px; border: 1px solid #dfd2af; text-align: center;">${mathVal.toFixed(6)}</td>
                    <td style="padding: 8px; border: 1px solid #dfd2af; text-align: center; color: #e63946; font-weight: 600;">${eps.toExponential(2)}</td>
                `;
                tableBody.appendChild(tr);
            }
        }

        if (myChart) {
            myChart.destroy();
        }

        const ctx = document.getElementById('functionChart').getContext('2d');
        myChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: `Ряд Тейлора (n=${nTerms})`,
                        data: seriesData,
                        borderColor: '#d4af37',
                        backgroundColor: 'rgba(212, 175, 55, 0.1)',
                        borderWidth: 3,
                        pointRadius: 0,
                        tension: 0.1
                    },
                    {
                        label: 'Функция Math.log',
                        data: mathData,
                        borderColor: '#112340',
                        borderDash: [5, 5],
                        borderWidth: 2,
                        pointRadius: 0,
                        tension: 0.1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                animation: {
                    duration: 1500,
                    easing: 'easeOutQuart'
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: { font: { family: 'Inter', size: 14 } }
                    },
                    title: {
                        display: true,
                        text: 'Сравнение разложения в ряд и функции Math.log',
                        font: { family: 'Playfair Display', size: 18 }
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(17, 35, 64, 0.9)',
                        titleColor: '#f0d67a',
                        bodyColor: '#ffffff',
                        borderColor: '#d4af37',
                        borderWidth: 1,
                        padding: 10,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    label += context.parsed.y.toFixed(6);
                                }
                                return label;
                            }
                        }
                    },
                    annotation: {
                        annotations: {
                            line1: {
                                type: 'line',
                                xMin: labels[0],
                                xMax: labels[0],
                                borderColor: 'rgba(230, 57, 70, 0.5)',
                                borderWidth: 2,
                                borderDash: [5, 5],
                                label: {
                                    display: true,
                                    content: 'Начало диапазона (x)',
                                    position: 'start'
                                }
                            }
                        }
                    }
                },
                elements: {
                    point: {
                        radius: 0,
                        hoverRadius: 6,
                        hoverBorderWidth: 2,
                        hoverBackgroundColor: '#fff'
                    }
                },
                scales: {
                    x: {
                        title: { display: true, text: 'Значение x' },
                        grid: { color: 'rgba(0,0,0,0.05)' }
                    },
                    y: {
                        title: { display: true, text: 'Значение F(x)' },
                        grid: { color: 'rgba(0,0,0,0.05)' }
                    }
                }
            }
        });
    };

    if (btnBuild) {
        btnBuild.addEventListener('click', buildChart);
        setTimeout(buildChart, 100);
    }

    if (btnSave) {
        btnSave.addEventListener('click', () => {
            if (!myChart) return;

            const image = myChart.toBase64Image();

            const link = document.createElement('a');
            link.download = 'chart_series_variant26.png';
            link.href = image;
            link.click();
        });
    }
});