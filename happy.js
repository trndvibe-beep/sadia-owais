const btn = document.getElementById('btn');
const message = document.getElementById('message');
const surprise = document.getElementById('surprise');

btn.addEventListener('click', () => {
    message.style.display = "none";
    btn.style.display = "none";
    surprise.classList.remove("hidden");
});