'use strict';

import { CONFIG } from './config.js';
import { formatCurrency, calculateBalance, calculateSummary, state } from './model.js';

// Selectors
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');
const labelTotalTransactions = document.querySelector('#totalTransactions');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements-container');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

// UI helpers
export const setWelcome = (name) => {
	labelWelcome.textContent = name ? `Welcome back, ${name}!` : 'Log in to get started';
};

export const showApp = () => {
	containerApp.style.animation = `fadeIn ${CONFIG.ANIMATION_DURATION} ease-out forwards`;
};

export const hideApp = () => {
	containerApp.style.animation = 'none';
	// force reflow then hide
	containerApp.offsetHeight;
	containerApp.style.opacity = '0';
};

export const clearInputs = (...inputs) => {
	inputs.forEach(input => { if (input) { input.value = ''; input.blur(); } });
};

export const renderMovements = (acc) => {
	containerMovements.innerHTML = '';
	if (!acc.movements.length) {
		containerMovements.innerHTML = '<div class="movements__empty">No transactions yet</div>';
		labelTotalTransactions.textContent = '0';
		return;
	}
	acc.movements.forEach((mov, i) => {
		const date = new Date(acc.movementsDates[i]);
		const intl = new Intl.DateTimeFormat(acc.locale).format(date);
		const type = mov >= 0 ? 'deposit' : 'withdrawal';
		const html = `<div class="movements__row">
						<div class="movements__type movements__type--${type}">${i + 1} ${type}</div>
						<div class = "movements__date"> ${intl}</div>
						<div class="movements__value">${formatCurrency(mov, acc.locale, acc.currency)}</div>
					</div>`;
		containerMovements.insertAdjacentHTML('beforeend', html);
	});
	labelTotalTransactions.textContent = String(acc.movements.length);
};

export const renderBalance = (acc) => {
	const balance = calculateBalance(acc.movements);
	labelBalance.textContent = formatCurrency(balance, acc.locale, acc.currency);
};

export const renderSummary = (acc) => {
	const summary = calculateSummary(acc.movements, acc.interestRate);
	labelSumIn.textContent = formatCurrency(summary.income, acc.locale, acc.currency);
	labelSumOut.textContent = formatCurrency(summary.outcome, acc.locale, acc.currency);
	labelSumInterest.textContent = formatCurrency(summary.interest, acc.locale, acc.currency);
};

export const renderDate = (acc) => {
	const date = new Date();
	const options = { hour: 'numeric', minute: 'numeric', day: 'numeric', month: 'numeric', year: 'numeric' };
	labelDate.textContent = new Intl.DateTimeFormat(acc.locale, options).format(date);
};

export const updateTimerUI = (text) => { labelTimer.textContent = text; };

export const renderAll = (acc) => {
	if (!acc) return;
	renderMovements(acc);
	renderBalance(acc);
	renderSummary(acc);
	renderDate(acc);
};

// Bindings
export const bindLogin = (handler) => {
	btnLogin.addEventListener('click', (e) => {
		e.preventDefault();
		handler({ username: inputLoginUsername.value.trim(), pin: inputLoginPin.value });
		clearInputs(inputLoginUsername, inputLoginPin);
	});
};

export const bindTransfer = (handler) => {
	btnTransfer.addEventListener('click', (e) => {
		e.preventDefault();
		handler({ to: inputTransferTo.value.trim(), amount: +inputTransferAmount.value });
		clearInputs(inputTransferAmount, inputTransferTo);
	});
};

export const bindLoan = (handler) => {
	btnLoan.addEventListener('click', (e) => {
		e.preventDefault();
		handler({ amount: +Math.floor(inputLoanAmount.value) });
		clearInputs(inputLoanAmount);
	});
};

export const bindClose = (handler) => {
	btnClose.addEventListener('click', (e) => {
		e.preventDefault();
		handler({ username: inputCloseUsername.value.trim(), pin: inputClosePin.value });
		clearInputs(inputCloseUsername, inputClosePin);
	});
};

export const bindSort = (handler) => {
	btnSort.addEventListener('click', (e) => {
		e.preventDefault();
		handler();
	});
};

export const setSortButtonText = (text) => { btnSort.textContent = text; };

