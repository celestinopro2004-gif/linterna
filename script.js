document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('toggle-btn');
    const body = document.body;
    
    // Check initial state (optional, or rely on CSS default)
    let isOn = false;

    toggleBtn.addEventListener('click', () => {
        isOn = !isOn;
        
        if (isOn) {
            body.classList.add('light-on');
            toggleBtn.setAttribute('aria-label', 'Apagar linterna');
        } else {
            body.classList.remove('light-on');
            toggleBtn.setAttribute('aria-label', 'Encender linterna');
        }
    });
});
