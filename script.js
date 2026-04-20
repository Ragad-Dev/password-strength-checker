function checkStrength() {
    let password = document.getElementById("password").value;
    let strengthText = document.getElementById("strength");
    let progress = document.getElementById("progress");

    let strength = 0;

    if (password.length >= 6) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[\W]/.test(password)) strength++;

    if (password.length === 0) {
        strengthText.innerHTML = "";
        progress.style.width = "0%";
        return;
    }

    if (strength <= 1) {
        strengthText.innerHTML = "Weak ❌";
        strengthText.className = "strength weak";
        progress.style.width = "30%";
        progress.style.background = "red";
    } 
    else if (strength <= 3) {
        strengthText.innerHTML = "Medium ⚠️";
        strengthText.className = "strength medium";
        progress.style.width = "60%";
        progress.style.background = "orange";
    } 
    else {
        strengthText.innerHTML = "Strong 🔥";
        strengthText.className = "strength strong";
        progress.style.width = "100%";
        progress.style.background = "limegreen";
    }
}