const myForm = document.getElementById('myForm');
const captchaSection = document.getElementById('captchaSection');
const captchaText = document.getElementById('captchaText');
const captchaInput = document.getElementById('captchaInput');

let generatedCaptcha = "";

function generateCaptcha() {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let captcha = "";
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    generatedCaptcha = captcha;
    captchaText.innerText = captcha;
}

generateCaptcha();

myForm.addEventListener('submit', (e) => {
    e.preventDefault(); 

    if (captchaSection.classList.contains('hidden')) {
        captchaSection.classList.remove('hidden');
        captchaInput.focus();
        return; 
    }

    const userInput = captchaInput.value.trim();

    if (userInput === generatedCaptcha) {
        alert("Submitted Successfully!"); 
        myForm.reset();
        captchaSection.classList.add('hidden');
        generateCaptcha();
    
    } else {
        alert("Wrong code. Please try again.");
        generateCaptcha();
        captchaInput.value = "";
    }
});