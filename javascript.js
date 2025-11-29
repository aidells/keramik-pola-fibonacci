
function generateAllTilings(n) {
    
    const result = [];

    /** 
     * @param {number} currentN 
     * @param {Array<string>} currentTiling 
     */
    function recursiveTiling(currentN, currentTiling) {
        if (currentN === 0) {
            
            result.push(currentTiling);
            return;
        }

        
        if (currentN >= 1) {
            recursiveTiling(currentN - 1, [...currentTiling, 'V']);
        }

    
        if (currentN >= 2) {
            recursiveTiling(currentN - 2, [...currentTiling, 'HH']);
        }
    }

    recursiveTiling(n, []);
    return result;
}

function createTilingElement(tilingArray, index) {
    const container = document.createElement('div');
    container.className = 'tiling-row';
    
    const title = document.createElement('h2');
    title.textContent = `Kombinasi ${index}: `;
    
    const patternText = tilingArray.map(tile => {
        return tile === 'V' ? 'Vertikal (V)' : 'Horizontal (HH)';
    }).join(', ');
    
    
    let tileIndex = 1;
    for (const tileType of tilingArray) {
        if (tileType === 'V') {
            const tileV = document.createElement('div');
            tileV.className = 'tileV';
            tileV.textContent = `V${tileIndex}`;
            container.appendChild(tileV);
            tileIndex++;
        } else if (tileType === 'HH') {
            
            const tileHbox = document.createElement('div');
            tileHbox.className = 'tileHbox';
            
            const h1 = document.createElement('div');
            h1.textContent = `H${tileIndex}-1`;
            
            const h2 = document.createElement('div');
            h2.textContent = `H${tileIndex}-2`;
            
            tileHbox.appendChild(h1);
            tileHbox.appendChild(h2);
            container.appendChild(tileHbox);
            tileIndex += 2; 
        }
    }

    
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `<h3>Kombinasi ${index}: ${patternText}</h3>`;
    wrapper.appendChild(container);
    
    return wrapper;
}


function generateTiling() {
    const n = parseInt(document.getElementById('inputN').value);
    const container = document.getElementById('resultContainer');
    

    if (isNaN(n) || n < 1 || n > 10) {
        container.innerHTML = '<p style="color: red;">Masukkan nilai N yang valid (1-10).</p>';
        return;
    }
    
    const allTilings = generateAllTilings(n);

    container.innerHTML = `<h2>Kombinasi Sususan Keramik 2x${n}</h2>`;
    container.innerHTML += `<p>Total Kombinasi: <strong>${allTilings.length}</strong> (Ini adalah bilangan Fibonacci ke-${n + 1})</p><hr>`;
    
    let combinationIndex = 1;
    for (const tiling of allTilings) {
        const tilingElement = createTilingElement(tiling, combinationIndex);
        container.appendChild(tilingElement);
        combinationIndex++;
    }
}


document.addEventListener('DOMContentLoaded', () => {
    generateTiling();
});