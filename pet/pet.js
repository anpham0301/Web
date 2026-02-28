import { amphibianDT } from './data/amphibianDT.js';
import { arthropodaDT } from './data/arthropodaDT.js';
import { mammaliaDT } from './data/mammaliaDT.js';
import { reptiliaDT } from './data/reptiliaDT.js';
let allData = [...amphibianDT, ...arthropodaDT, ...mammaliaDT, ...reptiliaDT];
let dataArray = [...allData];
let productList = document.querySelector('.product-list');
let pageButtons = document.querySelectorAll('.page-item button');
let sidebarButtons = document.querySelectorAll('.sublist-item button');
let filterSelect = document.querySelector('.filter-select');
let pageList = document.querySelector('.page-list');
let addToCartButtons;
let productItemHTML;
let pickedItems;
let totalPage =
	dataArray.length % 6 == 0
		? dataArray.length / 6
		: Math.floor(dataArray.length / 6 + 1);
let currentPage = 1;
function changeProductList() {
	pickedItems = dataArray.slice(6 * currentPage - 6, 6 * currentPage);
	productItemHTML = pickedItems
		.map((pet) => {
			return `
    <div class="product-item" id="${pet.dataID}">
    <div class="product-image" style="background-image: url('${
		pet.dataImage
	}');"></div>
    <div class="product-region">${pet.dataRegion}</div>
    <div class="product-name">${pet.dataName}</div>
    <div class="product-price" >${formatCurrency(pet.dataPrice)} VNĐ</div>
    <div class="buttons">
        <button class="buy-button">MUA NGAY</button
        ><button class="add-button" >
            <span class="material-symbols-outlined">
                shopping_bag </span
            ><span
                class="material-symbols-outlined"
            >
                add
            </span>
        </button>
    </div>
    </div>
    `;
		})
		.join('');
	productList.innerHTML = productItemHTML;
}

function disablePageButton(i) {
	pageButtons[i].style.pointerEvents = 'none';
	pageButtons[i].style.opacity = '0.3';
}
function enablePageButton(i) {
	pageButtons[i].style.pointerEvents = 'all';
	pageButtons[i].style.opacity = '1';
}
function reloadPage() {
	pageButtons[currentPage].classList.remove('onpage');
	totalPage =
		dataArray.length % 6 == 0
			? dataArray.length / 6
			: Math.floor(dataArray.length / 6 + 1);
	currentPage = 1;
	if (currentPage == 1) disablePageButton(0);
	if (currentPage == totalPage) disablePageButton(4);
	pageButtons[currentPage].classList.add('onpage');
	document.querySelector('.page-list').style.display = 'flex';
	changeProductList();
	loadAddToCart();
	loadBuyNowButton();
}

function buyNowAmountButton(initPrice) {
	let BNdown = document.querySelector('.bn-down');
	let BNup = document.querySelector('.bn-up');
	BNdown.onclick = () => {
		if (BNdown.nextElementSibling.value > 1) {
			BNdown.nextElementSibling.value--;
			let convertValue = Number.parseInt(totalPrice.ariaValueNow);
			convertValue -= initPrice;
			totalPrice.ariaValueNow = convertValue;
			totalPrice.innerHTML = `Tổng: ${formatCurrency(convertValue)} VNĐ`;
		}
	};
	BNup.onclick = () => {
		if (BNup.previousElementSibling.value < 100) {
			BNup.previousElementSibling.value++;
			let convertValue = Number.parseInt(totalPrice.ariaValueNow);
			convertValue += initPrice;
			totalPrice.ariaValueNow = convertValue;
			totalPrice.innerHTML = `Tổng: ${formatCurrency(convertValue)} VNĐ`;
		}
	};
}

function loadBuyNowButton() {
	let buyNowButtons = document.querySelectorAll('.buy-button');
	buyNowButtons.forEach((btn) => {
		btn.onclick = () => {
			cartList.style.display = 'none';
			cartBuyButton.value = 'now';
			cartBN.style.display = 'flex';
			let parentItem = btn.parentElement.parentElement;
			let foundItem = dataArray.find(
				(pet) => pet.dataID == parentItem.id
			);
			cartBN.innerHTML = `
			<img
			src="${foundItem.dataImage}"
			alt=""
			class="bn-img"
		/>
		<div class="bn-content">
			<h2 class="bn-name">${foundItem.dataName}</h2>
			<p class="bn-region">${foundItem.dataRegion}</p>
			<h3 class="bn-price">${formatCurrency(foundItem.dataPrice)} VNĐ</h3>
			<div class="bn-quantity">
				<button class="bn-down">
					<span class="material-symbols-outlined">
						remove
					</span>
				</button>
				<input
					type="number"
					name="bn-display"
					min="1"
					max="99"
					value="1"
				/>
				<button class="bn-up">
					<span class="material-symbols-outlined"> add </span>
				</button>
			</div>
			<p class="bn-description">${foundItem.dataDescription}</p>
		</div>
			`;
			totalPrice.ariaValueNow = foundItem.dataPrice;
			totalPrice.innerHTML = `Tổng: ${formatCurrency(
				foundItem.dataPrice
			)} VNĐ`;
			buyNowAmountButton(foundItem.dataPrice);
			totalAmount.innerHTML = '1 sản phẩm';
			cartIcon.click();
		};
	});
	document.querySelectorAll('.product-name').forEach((element) => {
		element.addEventListener('click', () => {
			element.nextElementSibling.nextElementSibling.firstElementChild.click();
		});
	});
}

if (currentPage == 1) disablePageButton(0);
if (currentPage == totalPage) disablePageButton(4);
pageButtons[currentPage].classList.add('onpage');
changeProductList();
loadAddToCart();
loadBuyNowButton();
function onPageHandle(currentPage) {
	pageButtons.forEach((btn) => {
		if (btn.classList.contains('onpage')) btn.classList.remove('onpage');
	});
	pageButtons.forEach((btn) => {
		if (Number.parseInt(btn.value) == currentPage)
			btn.classList.add('onpage');
	});
}
pageButtons.forEach((btn) => {
	btn.onclick = () => {
		let buttonValue = Number.parseInt(btn.value);
		let pageListChildren = [...pageList.children];
		if (buttonValue <= totalPage && buttonValue > 0) {
			currentPage = buttonValue;
			changeProductList();
		} else if (buttonValue == -1 && currentPage > 1) {
			currentPage--;
			if (
				currentPage + 1 ==
				pageListChildren[1].firstElementChild.value
			) {
				pageListChildren.forEach((page, index) => {
					if (index > 0 && index < 4) {
						page.firstElementChild.value--;
						page.firstElementChild.innerHTML =
							page.firstElementChild.value;
					}
				});
			}
			changeProductList();
		} else if (buttonValue == 0 && currentPage < totalPage) {
			currentPage++;
			if (
				currentPage - 1 ==
				pageListChildren[3].firstElementChild.value
			) {
				pageListChildren.forEach((page, index) => {
					if (index > 0 && index < 4) {
						page.firstElementChild.value++;
						page.firstElementChild.innerHTML =
							page.firstElementChild.value;
					}
				});
			}
			changeProductList();
		}
		if (currentPage == 1) disablePageButton(0);
		else enablePageButton(0);
		if (currentPage == totalPage) disablePageButton(4);
		else enablePageButton(4);
		onPageHandle(currentPage);
		loadAddToCart();
		loadBuyNowButton();
	};
});

sidebarButtons.forEach((btn) => {
	btn.onclick = () => {
		dataArray = allData.filter((obj) => obj.dataType == btn.value);
		reloadPage();
	};
});
filterSelect.onchange = () => {
	if (filterSelect.value == 'by-cost-asc')
		dataArray = dataArray.sort((a, b) => a.dataPrice - b.dataPrice);
	else if (filterSelect.value == 'by-cost-desc')
		dataArray = dataArray.sort((a, b) => b.dataPrice - a.dataPrice);
	else if (filterSelect.value == 'by-name-asc')
		dataArray = dataArray.sort(
			(a, b) => a.dataName.charCodeAt(0) - b.dataName.charCodeAt(0)
		);
	else if (filterSelect.value == 'by-name-desc')
		dataArray = dataArray.sort(
			(a, b) => b.dataName.charCodeAt(0) - a.dataName.charCodeAt(0)
		);

	reloadPage();
};

cartList = document.querySelector('.cart__list');
function checkItemExisted(id) {
	let cartListArray = [...cartList.children];
	for (let i = 0; i < cartListArray.length; i++)
		if (cartListArray[i].id == id) return i;
	return -1;
}
function addToCartHandle(id) {
	let itemExistedIndex = checkItemExisted(id);
	if (itemExistedIndex != -1) {
		cartList.children[itemExistedIndex].children[1].children[2].children[1]
			.value++;
		loadTotalPrice();
	} else {
		let foundItem = dataArray.find((pet) => pet.dataID == id);
		let itemHTML = `
	<li class="cart__item" id="${foundItem.dataID}">
				<button class="item-remove">
					<span class="material-symbols-outlined"> close </span>
				</button>
				<div class="item-body">
					<div class="item-leftside">
						<img
							src="${foundItem.dataImage}"
							alt=""
							class="item-image"
						/>
						<div class="item-content">
							<p>${foundItem.dataName}</p>
							<p>${foundItem.dataRegion}</p>
						</div>
					</div>
					<p class="item-price" aria-valuenow="${foundItem.dataPrice}">${formatCurrency(
			foundItem.dataPrice
		)}</p>
					<div class="item-quantity">
						<button class="quantity-down">
							<span class="material-symbols-outlined">
								remove
							</span>
						</button>
						<input
							type="number"
							name="quantity-display"
							min="1"
							max="99"
							value="1"
						/>
						<button class="quantity-up">
							<span class="material-symbols-outlined">
								add
							</span>
						</button>
					</div>
				</div>
			</li>
	`;
		cartList.insertAdjacentHTML('beforeend', itemHTML);
		loadTotalAmount();
		loadCartQuantityButtons(foundItem.dataID);
		loadTotalPrice();
		loadRemoveButtons(foundItem.dataID);
	}
}
function loadAddToCart() {
	addToCartButtons = document.querySelectorAll('.add-button');
	addToCartButtons.forEach((btn) => {
		btn.onclick = () => {
			let itemID = btn.parentElement.parentElement.id;
			addToCartHandle(itemID);
			cartNumber.innerHTML = cartList.children.length;
		};
	});
}
let searchField = document.getElementById('search-field');
let searchMaximized = document.querySelector('.search-icon--maximized');

searchMaximized.onclick = () => {
	let pattern = new RegExp(searchField.value, 'i');
	dataArray = allData.filter((item) => pattern.test(item.dataName));
	if (dataArray.length != 0) reloadPage();
	else {
		productList.innerHTML = `
	<div class="not-found">
		<div class="not-found-icon">
			<span class="material-symbols-outlined">
				sentiment_sad
			</span>
		</div>
		<h1>KHÔNG TÌM THẤY SẢN PHẨM</h1>
	</div>`;
		pageList.style.display = 'none';
	}
	searchClear.click();
	searchAfter.click();
};
searchField.addEventListener('keypress', (e) => {
	if (e.key == 'Enter') searchMaximized.click();
});
