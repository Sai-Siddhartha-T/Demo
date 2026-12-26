document.addEventListener('DOMContentLoaded', () => {
    const clickBtn = document.getElementById('clickBtn');
    const countSpan = document.getElementById('count');
    let count = 0;

    clickBtn.addEventListener('click', () => {
        count++;
        countSpan.textContent = count;
    });
});