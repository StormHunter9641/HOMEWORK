const name = 'Шаповал Дмитро';
document.getElementById('headerName').textContent = name;

const currentYear = new Date().getFullYear();
document.getElementById('footerName').textContent = `${currentYear} ${name}`;

const button = document.getElementById('theme-toggle');

let isDarkMode = false;

button.addEventListener('click', function(){
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);

    button.textContent = isDarkMode ?
     '☀️' :
     '🌙' ;
    })

// такс такс тут я мучався зі створенням секрета

    document.addEventListener("DOMContentLoaded", () => {
    const passwordInput = document.getElementById("password-input");
    const checkButton = document.getElementById("check-password");
    const secretContent = document.getElementById("secret-content");
    const passwordArea = document.getElementById("password-area");
    
    const SECRET_PASSWORD = "ЕПП251/9"; // якщо вам ліньки щось відгадувать ось пароль

    checkButton.addEventListener("click", () => {
        const entered = passwordInput.value.trim();
        if (entered === SECRET_PASSWORD) {
            secretContent.classList.remove("hidden");
            passwordArea.classList.add("hidden");
            alert("Відмінно! Секрат відкрито");
        } else {
            alert("Неправильно!");
        }
    });
// а тут я взагалі був у шоці, типу тут мені прям прийшлося біндити клавішу для вводу, впринципі з цим цвесь мій шоловняк і був пов'язаний
// я впенений навіть що десь у коді залишилися шматки, спроб зробити вхід по натисненню конпки, це капець
    passwordInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            checkButton.click();
        }
    });
});
