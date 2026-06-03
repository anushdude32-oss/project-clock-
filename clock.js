
window.onload = () => {
    // Body background gradient
    document.body.style.background = 'linear-gradient(to bottom, #00296b, #000814)';
    document.body.style.display = 'flex';
    document.body.style.justifyContent = 'center';
    document.body.style.alignItems = 'center';
    document.body.style.height = '100vh';
    document.body.style.margin = '0';
    document.body.style.fontFamily = 'Arial, sans-serif';

    // Main clock box
    const box = document.createElement('div');
    box.style.background = '#000';
    box.style.color = 'white';
    box.style.padding = '25px 40px';
    box.style.borderRadius = '8px';
    box.style.textAlign = 'center';
    box.style.boxShadow = '0 4px 15px rgba(0,0,0,0.6)';
    document.body.appendChild(box);

    // Title
    const title = document.createElement('div');
    title.textContent = 'Digital Clock - Indian Standard Time';
    title.style.color = '#0096c7';
    title.style.fontSize = '16px';
    title.style.marginBottom = '12px';
    box.appendChild(title);

    // Time display
    const timeDiv = document.createElement('div');
    timeDiv.style.fontSize = '48px';
    timeDiv.style.fontWeight = 'bold';
    timeDiv.style.marginBottom = '8px';
    box.appendChild(timeDiv);

    // Date display
    const dateDiv = document.createElement('div');
    dateDiv.style.fontSize = '15px';
    dateDiv.style.marginBottom = '18px';
    box.appendChild(dateDiv);

    // Toggle button
    const btn = document.createElement('button');
    btn.style.background = '#0077b6';
    btn.style.color = 'white';
    btn.style.border = 'none';
    btn.style.padding = '8px 16px';
    btn.style.borderRadius = '4px';
    btn.style.cursor = 'pointer';
    btn.style.fontSize = '14px';
    box.appendChild(btn);

    // Clock logic
    let is24Hour = false;

    function updateClock() {
        const ist = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
        
        let h = ist.getHours();
        const m = String(ist.getMinutes()).padStart(2, '0');
        const s = String(ist.getSeconds()).padStart(2, '0');
        
        if (is24Hour) {
            timeDiv.textContent = `${String(h).padStart(2, '0')}:${m}:${s}`;
            btn.textContent = 'Switch to 12-hour format';
        } else {
            const ampm = h >= 12 ? 'PM' : 'AM';
            h = h % 12 || 12;
            timeDiv.textContent = `${h}:${m}:${s} ${ampm}`;
            btn.textContent = 'Switch to 24-hour format';
        }
        
        const dd = String(ist.getDate()).padStart(2, '0');
        const mm = String(ist.getMonth() + 1).padStart(2, '0');
        const yyyy = ist.getFullYear();
        dateDiv.textContent = `${dd}/${mm}/${yyyy}`;
    }

    btn.onclick = () => {
        is24Hour = !is24Hour;
        updateClock();
    };

    setInterval(updateClock, 1000);
    updateClock();
};