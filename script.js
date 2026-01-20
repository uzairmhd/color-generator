const button = document.getElementById('change-color');
const colorCode = document.getElementById("color-code");
const main = document.querySelector('.main');

button.addEventListener("click", changeColor);
function changeColor() {
    const randomColor = Math.floor(Math.random() * 16667845);
    const hexColor = "#" + randomColor.toString(16).padStart(6, '0');
    main.style.backgroundColor = hexColor;
    button.style.backgroundColor = hexColor;
    colorCode.textContent = hexColor;

}
changeColor();

colorCode.addEventListener("click", copyToClipboard);
function copyToClipboard() {
    const colorText = colorCode.textContent;
    navigator.clipboard.writeText(colorText).then(() => {
       alert(`Copied the color code: ${colorText}`);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}
