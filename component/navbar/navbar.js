let navbar = document.querySelector('.navbar');
let navIcon = document.querySelector('.nav-icon');
let navList = document.querySelector('.navbar-list');
let navItems = document.querySelectorAll('.navbar-item');
let navbarListAfter = document.querySelector('.navbar-list-after');
let searchMini = document.querySelector('.search-icon--minimized');
let searchPopup = document.querySelector('.search-popup');
let searchAfter = document.querySelector('.search-after');
let searchClear = document.querySelector('.clear-icon');
let cartIcon = document.querySelector('.cart-icon');

let cartPopup = document.querySelector('.cart-popup');
if (window.innerWidth >= 768) {
	window.onscroll = () => {
		if (window.scrollY > 0) {
			navbar.classList.add('sticky');
		} else {
			navbar.classList.remove('sticky');
		}
	};
}

let isNavListEnable = false;
let isCartEnable = false;
let navListEnable = () => {
	navList.style.display = 'flex';
	let delay = 0.6;

	navItems.forEach((item) => {
		delay -= 0.1;
		item.style.animation = `scaleAppear 0.3s ease ${delay}s forwards`;
		item.style.display = 'block';
	});
	isNavListEnable = true;
};
let navListDisable = () => {
	navList.style.display = 'none';
	isNavListEnable = false;
};
let cartEnable = () => {
	cartPopup.style.display = 'flex';
	let cartItems = document.querySelectorAll('.cart__item');
	cartItems.forEach((item) => {
		console.log('scrolled');
		item.scrollLeft = item.scrollWidth - item.offsetWidth;
	});
	isCartEnable = true;
};
let cartDisable = () => {
	cartPopup.style.display = 'none';
	isCartEnable = false;
};
let searchEnable = () => {
	searchPopup.style.display = 'flex';
	searchAfter.style.display = 'block';
};

let searchDisable = () => {
	searchPopup.style.display = 'none';
	searchAfter.style.display = 'none';
};

navIcon.onclick = () => {
	cartDisable();
	searchDisable();
	isNavListEnable ? navListDisable() : navListEnable();
};

navbarListAfter.addEventListener('click', navListDisable);

cartIcon.onclick = () => {
	if (window.innerWidth < 768) navListDisable();
	searchDisable();
	isCartEnable ? cartDisable() : cartEnable();
};
searchMini.onclick = () => {
	if (window.innerWidth < 768) navListDisable();
	cartDisable();
	searchEnable();
};
searchAfter.addEventListener('click', searchDisable);

searchClear.onclick = () => {
	document.querySelector('.search-popup input').value = '';
};
