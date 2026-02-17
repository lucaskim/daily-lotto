function seededRandom(seed) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

function generateLottoNumbers(seed) {
    const numbers = [];
    let currentSeed = seed;

    while (numbers.length < 6) {
        currentSeed += 1;
        const r = seededRandom(currentSeed);
        const num = Math.floor(r * 45) + 1;
        
        if (!numbers.includes(num)) {
            numbers.push(num);
        }
    }
    return numbers.sort((a, b) => a - b);
}

function getBallColorClass(num) {
    if (num <= 10) return 'n1-10';
    if (num <= 20) return 'n11-20';
    if (num <= 30) return 'n21-30';
    if (num <= 40) return 'n31-40';
    return 'n41-45';
}

function init() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    
    document.getElementById('current-date').innerText = `${year}년 ${month}월 ${day}일 추천`;

    const display = document.getElementById('lotto-display');
    const dateSeed = year * 10000 + month * 100 + day;

    for (let i = 0; i < 5; i++) {
        const setNumbers = generateLottoNumbers(dateSeed + (i * 100));
        
        const row = document.createElement('div');
        row.className = 'lotto-row';

        setNumbers.forEach(num => {
            const ball = document.createElement('div');
            ball.className = `ball ${getBallColorClass(num)}`;
            ball.innerText = num;
            row.appendChild(ball);
        });

        display.appendChild(row);
    }
}

document.addEventListener('DOMContentLoaded', init);