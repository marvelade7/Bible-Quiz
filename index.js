function login() {
    const username = document.getElementById('name').value.trim();
    // const displayMessage = document.getElementById('displayMessage');
    if (username !== '') {
        
        setTimeout (() => {
            document.querySelector('.a').style.display = 'none';    
        }, 1000);

setTimeout (() => {
document.getElementById('welcomePage').style.display = 'block';    
}, 1000);

const h2 = document.querySelector('#welcomePage .welcome h2');
if (h2) {
    h2.textContent = `Hii ${username}👋`;
}
} else {
        displayMessage.style.display = 'block'
    setTimeout(() => {
        displayMessage.style.display = 'none'
 }, 1000);
     }
}