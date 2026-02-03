// --- Typing Effect (Arabic) ---
const words = ["أستاذة قانون", "مستشارة قانونية", "خبيرة تحكيم دولي"];
let i = 0;
let timer;

function typeWriter() {
    const heading = document.getElementById("typewriter");
    const word = words[i];
    let currentText = heading.innerText;

    if (!this.isDeleting && currentText !== word) {
        // Typing
        heading.innerText = word.substring(0, currentText.length + 1);
        timer = setTimeout(typeWriter, 100);
    } else if (!this.isDeleting && currentText === word) {
        // Finished typing word, wait before deleting
        this.isDeleting = true;
        timer = setTimeout(typeWriter, 2000);
    } else if (this.isDeleting && currentText !== "") {
        // Deleting
        heading.innerText = word.substring(0, currentText.length - 1);
        timer = setTimeout(typeWriter, 50);
    } else {
        // Finished deleting, move to next word
        this.isDeleting = false;
        i = (i + 1) % words.length;
        timer = setTimeout(typeWriter, 500);
    }
}

// --- Copy to Clipboard Functionality ---
function copyEmail() {
    const email = document.getElementById('emailText').innerText;
    navigator.clipboard.writeText(email).then(() => {
        showToast();
    }).catch(err => {
        console.error('Failed to copy text: ', err);
    });
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// --- Start typing effect on page load ---
window.addEventListener('DOMContentLoaded', () => {
    typeWriter();
});
