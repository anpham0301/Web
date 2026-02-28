let hrefArr = [
	'/pet/pet.html',
	'/food/food.html',
	'/medical/medical.html',
	'/accessory/accessory.html',
];
document.querySelectorAll('.navmenu-item a').forEach((a, index) => {
	a.href = 'javascript: void(0)';
	a.addEventListener('click', () => {
		location.href = hrefArr[index];
	});
});
document.querySelectorAll('.hot-pet-item a').forEach((a) => {
	a.href = 'javascript: void(0)';
	a.addEventListener('click', () => (location.href = '/pet/pet.html'));
});
