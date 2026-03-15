let noCount = 0;

function answerYes() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <h1>Ale super! Najlepsza decyzja! ❤️</h1>
        <p style="font-size: 50px;">🌹</p>
    `;
}

function answerNo() {
    noCount++;
    const questionText = document.getElementById('question');

    if (noCount === 1) {
        questionText.innerText = "Czy jesteś pewna że nie chcesz zemna isc na randke zemna????";
    } else if (noCount === 2) {
        questionText.innerText = "ALE na pewno nie chcesz ze mną na randkę pójść???";
    } else if (noCount >= 3) {
        const content = document.getElementById('content');
        content.innerHTML = `
            <h1>NIE znaczy TAK xD</h1>
            <p style="font-size: 20px; color: #555;">Widzimy się wkrótce! 😉</p>
            <p style="font-size: 50px;"></p>
        `;
    }
}