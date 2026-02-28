let currencyFormatter = new Intl.NumberFormat('vi-VN', {
	style: 'currency',
	currency: 'VND',
});
let formatCurrency = (money) => {
	let priceFormatted = currencyFormatter.format(money);
	return priceFormatted.slice(0, priceFormatted.length - 2);
};
let totalAmount = document.querySelector('.cart__total-amount');

function loadTotalAmount() {
	let total = document.querySelector('.cart__list').children.length;
	totalAmount.innerHTML = `${total} sản phẩm`;
}
let cartNumber = document.querySelector('.cart-number');

let totalPrice = document.querySelector('.cart__total-price');
function loadTotalPrice() {
	let total = 0;
	let cartItems = document.querySelectorAll('.cart__item');
	cartItems.forEach((item) => {
		let price = Number.parseInt(item.children[1].children[1].ariaValueNow);
		let quantity = Number.parseInt(
			item.children[1].children[2].children[1].value
		);
		total += quantity * price;
	});

	totalPrice.ariaValueNow = total;
	totalPrice.innerHTML = `Tổng: ${formatCurrency(total)} VNĐ`;
}
function loadCartQuantityButtons(id) {
	let downBtn = document.querySelector(
		`.cart__item[id="${id}"] .quantity-down`
	);
	let upBtn = document.querySelector(`.cart__item[id="${id}"] .quantity-up`);
	downBtn.onclick = () => {
		let quantityDisplay = downBtn.nextElementSibling;
		if (quantityDisplay.value > 0) quantityDisplay.value--;
		loadTotalPrice();
	};
	upBtn.onclick = () => {
		let quantityDisplay = upBtn.previousElementSibling;
		if (quantityDisplay.value < 100) quantityDisplay.value++;
		loadTotalPrice();
	};
}
function loadRemoveButtons(id) {
	let removeBtn = document.querySelector(
		`.cart__item[id="${id}"] .item-remove`
	);
	removeBtn.onclick = () => {
		document.querySelector(
			`.cart__item[id="${id}"] input[name="quantity-display"]`
		).value = 0;

		removeBtn.parentElement.remove();
		let number = Number.parseInt(cartNumber.innerHTML);
		number--;
		cartNumber.innerHTML = '' + number;
		loadTotalAmount();
		loadTotalPrice();
	};
}
let addressSelect = document.querySelector('select[name="address-select"]');
let cartBN = document.querySelector('.bn-wrapper');
let cartList = document.querySelector('.cart__list');
let cartForm = document.querySelector('.info-form');
let cartAlert = document.querySelector('.buy-successfully');
let cartBuyButton = document.querySelector('.cart-buy-button');
let cartTitle = document.querySelector('.cart__title');
let shipCost = document.querySelector('.cart__ship-cost');

(async function getProvince() {
	let response = await fetch('https://provinces.open-api.vn/api/');
	let provinces = await response.json();
	let addressHTML = provinces.map(
		(province) => `
	<option value="${province.code}">${province.name}</option>
	`
	);
	addressSelect.innerHTML = addressHTML.join('');
})();
let computeShip = () => {
	let ship = Number.parseInt(addressSelect.value) * 1000;
	let totalPriceValue = Number.parseInt(totalPrice.ariaValueNow);
	shipCost.innerHTML = `Phí ship: ${formatCurrency(ship)} VNĐ`;
	totalPrice.innerHTML = `Tổng: ${formatCurrency(
		ship + totalPriceValue
	)} VNĐ`;
};
function resetCart() {
	totalAmount.innerHTML = '0 sản phẩm';
	totalPrice.ariaValueNow = 0;
	totalPrice.innerHTML = 'Tổng: 0 VNĐ';
	cartNumber.innerHTML = '0';
}
function checkRequiredInput() {
	if (
		document.querySelector('.info-form input[name="name-input"]').value ==
		''
	) {
		alert('Bạn chưa điền họ tên');
		return false;
	}
	if (
		document.querySelector('.info-form input[name="phone-input"]').value ==
		''
	) {
		alert('Bạn chưa điền số điện thoại');
		return false;
	}
	if (
		document.querySelector('.info-form input[name="address-input"]')
			.value == ''
	) {
		alert('Bạn chưa điền địa chỉ');
		return false;
	}
	return true;
}
addressSelect.onchange = computeShip;

cartBuyButton.onclick = () => {
	if (
		(cartBuyButton.value == 'list' || cartBuyButton.value == 'now') &&
		(totalPrice.ariaValueNow != '0'
			? true
			: alert('Bạn chưa có sản phẩm nào'))
	) {
		cartBuyButton.value = 'form';
		cartBuyButton.innerHTML = 'XÁC NHẬN';
		cartTitle.innerHTML = 'THANH TOÁN';
		cartList.style.display = 'none';
		cartBN.style.display = 'none';
		cartForm.style.display = 'grid';
		shipCost.style.display = 'inline-block';
		computeShip();
	} else if (cartBuyButton.value == 'form' && checkRequiredInput()) {
		cartBuyButton.value = 'alert';
		cartBuyButton.innerHTML = 'XONG';
		cartForm.style.display = 'none';
		cartAlert.style.display = 'flex';
		shipCost.style.display = 'none';
		totalPrice.style.display = 'none';
	} else if (cartBuyButton.value == 'alert') {
		cartBuyButton.value = 'list';
		cartTitle.innerHTML = 'GIỎ HÀNG';
		cartBuyButton.innerHTML = 'MUA NGAY';
		cartAlert.style.display = 'none';
		cartList.style.display = 'block';
		totalPrice.style.display = 'block';
		resetCart();
		cartDisable();
		let items = [...cartList.children];
		items.forEach((item) => {
			item.firstElementChild.click();
		});
	}
};
let cartClose = document.querySelector('.cart-close');
cartClose.onclick = () => {
	if (cartBuyButton.value == 'now') {
		cartBN.style.display = 'none';
		cartBuyButton.value = 'alert';
		cartBuyButton.click();
	} else cartDisable();
};
