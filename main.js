let h = "12", m = "00", p = "AM", activeFocus = 'H';

setInterval(() => {
    
ocument.getElementById('liveClock').innerText = new Date().toLocaleTimeString([], {
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
}, 1000);

function toggleTheme() {
    document.getElementById('body').classList.toggle('dark-mode');
}

function openModal() {
    const now = new Date();
    let hours = now.getHours();
    let mins = now.getMinutes();
    p = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    h = hours.toString();
    m = mins.toString().padStart(2, '0');
    updateDisplay();
    updateHand();
    document.getElementById('alarmModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('alarmModal').style.display = 'none';
}

function toggleKeyboard() {
    const numpad = document.getElementById('numpad');
    const analog = document.getElementById('analogView');
    const isKb = numpad.style.display === 'grid';
    numpad.style.display = isKb ? 'none' : 'grid';
    analog.style.display = isKb ? 'block' : 'none';
}

function switchFocus(f) {
    activeFocus = f;
    document.getElementById('hSlot').classList.toggle('active', f === 'H');
    document.getElementById('mSlot').classList.toggle('active', f === 'M');
}

function pressNum(n) {
    if (activeFocus === 'H') {
        h = (h === "00" || h === "") ? n.toString() : (h + n).slice(-2);
        if (parseInt(h) > 12) h = "12";
        if (parseInt(h) === 0 && h.length === 2) h = "12";
    } else {
        m = (m === "00" || m === "") ? n.toString() : (m + n).slice(-2);
        if (parseInt(m) > 59) m = "59";
    }
    updateDisplay();
    updateHand();
}

function updateDisplay() {
    document.getElementById('hVal').innerText = h === "" ? "--" : h.padStart(2, '0');
    document.getElementById('mVal').innerText = m === "" ? "--" : m.padStart(2, '0');
    document.getElementById('pVal').innerText = p;
}

function clearField() {
    if (activeFocus === 'H') { h = ""; } 
    else { m = ""; }
    updateDisplay();
    updateHand();
}

function updateHand() {
    const val = parseInt(h) || 0;
    const angle = (val % 12) * 30;
    document.getElementById('hand').style.transform = `translateX(-50%) rotate(${angle}deg)`;
}

function toggleAMPM() {
    p = (p === "AM") ? "PM" : "AM";
    updateDisplay();
}

const face = document.getElementById('face');
for(let i=1; i<=12; i++) {
    const num = document.createElement('div');
    num.className = 'number';
    num.innerText = i;
    const angle = (i/12) * 2 * Math.PI;
    num.style.left = (95 + 75 * Math.sin(angle)) + "px";
    num.style.top = (95 - 75 * Math.cos(angle)) + "px";
    num.onclick = () => { 
        h = i.toString(); 
        updateDisplay();
        updateHand(); 
    };
    face.appendChild(num);
}

function save() {
    if (!h || !m) { alert("Please complete the time selection"); return; }
    alert(`Alarm set for ${h.padStart(2,'0')}:${m.padStart(2,'0')} ${p}`);
    closeModal();
}