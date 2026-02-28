import { favoriteDT } from './data/favoriteDT.js';
import { feedbackDT } from './data/feedbackDT.js';
let carouselWrapper = document.querySelector('.my-carousel-wrapper');
let carousel = document.querySelector('.my-carousel');
let carouselImgWidth =
	document.querySelector('.my-carousel-item').offsetWidth + 12;
let leftArrow = document.querySelector('.left-arrow');
let rightArrow = document.querySelector('.right-arrow');
let carouselChildren = [...carousel.children];
let sliceNumber = 3;
if (window.innerWidth < 992) sliceNumber = 2;
if (window.innerWidth < 768) {
	sliceNumber = 1;
	carouselImgWidth -= 12;
}
carouselChildren
	.slice(-sliceNumber)
	.reverse()
	.forEach((children) => {
		carousel.insertAdjacentHTML('afterbegin', children.outerHTML);
	});

carouselChildren.slice(0, sliceNumber).forEach((children) => {
	carousel.insertAdjacentHTML('beforeend', children.outerHTML);
});
let infScroll = () => {
	if (carousel.scrollLeft == 0) {
		carousel.classList.add('no-smooth-behavior');
		carousel.scrollLeft = carousel.scrollWidth - carousel.offsetWidth * 2;
		carousel.classList.remove('no-smooth-behavior');
	} else if (
		Math.ceil(carousel.scrollLeft) + 1 ==
		carousel.scrollWidth - carousel.offsetWidth
	) {
		carousel.classList.add('no-smooth-behavior');
		carousel.scrollLeft = carousel.offsetWidth;
		carousel.classList.remove('no-smooth-behavior');
	}
};
leftArrow.onclick = () => {
	carousel.scrollLeft -= carouselImgWidth;
};
rightArrow.onclick = () => {
	carousel.scrollLeft += carouselImgWidth;
};

let isDragging = false;
let startScrollLeft, startPageX;
let startDrag = (e) => {
	isDragging = true;
	startScrollLeft = carousel.scrollLeft;
	startPageX = e.pageX;
	carousel.classList.add('dragging');
};
let whileDrag = (e) => {
	if (!isDragging) return;
	carousel.scrollLeft = startScrollLeft - (e.pageX - startPageX);
};
let stopDrag = (e) => {
	isDragging = false;
	carousel.classList.remove('dragging');
};
carousel.addEventListener('mousedown', startDrag);
carousel.addEventListener('mousemove', whileDrag);
carousel.addEventListener('mouseup', stopDrag);
carousel.addEventListener('scroll', infScroll);

let viewMores = document.querySelectorAll('.view-more');
viewMores.forEach((btn) => {
	let isOpen = false;
	btn.onclick = () => {
		let pcsText = btn.previousSibling.previousSibling;
		if (!isOpen) {
			btn.innerHTML = 'Thu gọn';
			pcsText.style.overflow = 'unset';
			pcsText.style.maxHeight = 'max-content';
			isOpen = !isOpen;
		} else {
			btn.innerHTML = 'Xem thêm...';
			pcsText.style.overflow = 'hidden';
			pcsText.style.maxHeight = '120px';
			isOpen = !isOpen;
		}
	};
});
let toPetPage = () => {
	location.href = '/pet/pet.html';
};

document
	.querySelectorAll('.pcs-explore')
	.forEach((btn) => (btn.onclick = toPetPage));
document.querySelectorAll('.favorite-link').forEach((link) => {
	link.href = 'javascript: void(0)';
	link.onclick = toPetPage;
});

let carouselInner = document.querySelector('.carousel-inner');
carouselInner.innerHTML = favoriteDT
	.map(
		(item) => `
<div class="carousel-item">
							<a href="#" class="favorite-link"
								><img
									src="${item.imgURL}"
									alt=""
								/>
								<div class="favorite-link--hover">
									<span class="material-symbols-outlined">
										visibility
									</span>
								</div>
							</a>
							<div class="carousel-caption d-none d-md-block">
								<h5 class="fo-sz-48">${item.petName}</h5>
								<p>
									${item.petIntroduction}
								</p>
							</div>
						</div>
`
	)
	.join('');
carouselInner.children[0].classList.add('active');

let myCarousel = document.querySelector('.my-carousel');
myCarousel.innerHTML = feedbackDT
	.map(
		(feedback) => `
	<div class="my-carousel-item">
	<img
		src="${feedback}"
		alt=""
		draggable="false"
	/>
	</div>
`
	)
	.join('');
