export function kartyaMegjelenit(adat = { fajnev, kepUrl, tipus, elohely, atlagEletkor, kulonlegesseg }, ARTICLEELEM) {
    let kod = `
    <div class="allat-kartya-container">
        <div class="card">
            <div class="card-header">
                <h4 class="card-title">${adat.fajnev}</h4>
            </div>
            <div class="card-image">
                <img src="${adat.kepUrl}" alt="${adat.fajnev} illusztrációja">
            </div>
            <div class="card-body">
                <p class="type"><strong>Típus:</strong> ${adat.tipus}</p>
                <p class="habitat"><strong>Élőhely:</strong> ${adat.elohely}</p>
                <p class="age"><strong>Átlagéletkor:</strong> ${adat.atlagEletkor} év</p>
                <p class="special"><strong>Különlegesség:</strong> ${adat.kulonlegesseg}</p>
            </div>
        </div>
    </div> 
    `;
    ARTICLEELEM.innerHTML += kod;
}