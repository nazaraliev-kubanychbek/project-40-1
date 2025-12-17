
const headerMenu = document.getElementById('header-menu');
const headerList = document.getElementById('header-list');
const burgerBtn = document.getElementById('burger-btn');
const closeBtn = document.getElementById('burger-close');
const linkList = document.querySelectorAll('.header-link');

headerList.onclick = (e) => {
    e.stopPropagation()
}


const burgerFunc = () => {
    if (headerMenu.className.includes('show')) {
        headerMenu.className = 'header-menu'
    } else {
        headerMenu.className = 'header-menu header-menu-show'
    }
}

burgerBtn.onclick = () => {
    burgerFunc()
}

closeBtn.onclick = () => {
    burgerFunc()
}

linkList.forEach(item => {
    item.onclick = () => {
        burgerFunc()
    }
})

headerMenu.onclick = () =>{
    burgerFunc()
}
