const menu = document.querySelector('.bar')
const ul = document.querySelector('ul')

menu.addEventListener('click', () => {
    ul.classList.toggle('open')

    if (ul.classList.contains('open')) {
        menu.src = 'images/icon-close.svg'
    }
    else {
        menu.src = 'images/icon-hamburger.svg'
    }
})