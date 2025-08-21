'use strict';

import { CONFIG } from './config.js';

// Application state
export const state = {
	accounts: [],
	loggedInUser: null,
	isSorted: false,
	originalMovements: [],
};

const account1 = {
	owner: 'Fady Shenouda',
	movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
	interestRate: 1.2,
	pin: 1111,
	movementsDates: [
		'2025-11-18T21:31:17.178Z',
		'2025-12-23T07:42:02.383Z',
		'2025-01-28T09:15:04.904Z',
		'2025-04-01T10:17:24.185Z',
		'2025-05-08T14:11:59.604Z',
		'2025-07-26T17:01:17.194Z',
		'2025-07-28T23:36:17.929Z',
		'2025-08-01T10:51:36.790Z',
	],
	currency: 'EUR',
	locale: 'en-CA',
};

// Initialize
state.accounts = [account1];
// Generate usernames (initials)
state.accounts.forEach(acc => acc.username = acc.owner.toLowerCase().split(' ').map(n => n[0]).join(''));

// Utilities (business/domain)
export const formatCurrency = (amount, locale, currency) => {
	return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
};

export const calculateBalance = (movements) => movements.reduce((acc, curr) => acc + curr, 0);

export const calculateSummary = (movements, interestRate) => {
	const income = movements.filter(mov => mov > 0).reduce((acc, curr) => acc + curr, 0);
	const outcome = movements.filter(mov => mov < 0).reduce((acc, curr) => acc + curr, 0);
	const interest = movements
		.filter(mov => mov > 0)
		.map(dep => dep * interestRate / 100)
		.filter(int => int >= CONFIG.MIN_INTEREST_THRESHOLD)
		.reduce((acc, int) => acc + int, 0);
	return { income, outcome: Math.abs(outcome), interest: Math.abs(interest) };
};

// Auth and account operations
export const login = (username, pin) => {
	if (!username || !pin) throw new Error('Please enter both username and PIN');
	if (String(pin).length !== CONFIG.MIN_PIN_LENGTH || isNaN(pin)) throw new Error('PIN must be 4 digits');
	const user = state.accounts.find(acc => acc.username === username && acc.pin === +pin);
	if (!user) throw new Error('Invalid username or PIN');
	state.loggedInUser = user;
	return user;
};

export const logout = () => {
	state.loggedInUser = null;
};

export const transfer = (recipientUsername, amount) => {
	if (!state.loggedInUser) throw new Error('Please log in first');
	if (!amount || amount <= 0) throw new Error('Please enter a valid amount');
	if (!recipientUsername) throw new Error('Please enter recipient username');
	const recipient = state.accounts.find(acc => acc.username === recipientUsername);
	if (!recipient) throw new Error('Recipient not found');
	if (recipient.username === state.loggedInUser.username) throw new Error('Cannot transfer to yourself');
	const balance = calculateBalance(state.loggedInUser.movements);
	if (balance < amount) throw new Error('Insufficient funds');
	state.loggedInUser.movements.push(-amount);
	state.loggedInUser.movementsDates.push(new Date().toISOString());
	recipient.movements.push(amount);
	recipient.movementsDates.push(new Date().toISOString());
};

export const requestLoan = (amount) => {
	if (!state.loggedInUser) throw new Error('Please log in first');
	const floored = Math.floor(+amount);
	if (floored <= 0) throw new Error('Invalid amount');
	const canLoan = state.loggedInUser.movements.some(mov => mov > 0.10 * floored);
	if (!canLoan) throw new Error('You cannot take a loan of that amount');
		state.loggedInUser.movements.push(floored);
	    state.loggedInUser.movementsDates.push(new Date().toISOString());
	
};

export const closeAccount = (username, pin) => {
	if (!state.loggedInUser) throw new Error('Please log in first');
	if (state.loggedInUser.username !== username || state.loggedInUser.pin !== +pin) {
		throw new Error('Invalid credentials for account closure');
	}
	const idx = state.accounts.findIndex(acc => acc.username === username);
	if (idx !== -1) state.accounts.splice(idx, 1);
	state.loggedInUser = null;
};

export const toggleSort = () => {
	if (!state.loggedInUser) return;
	if (!state.isSorted) {
		state.originalMovements = [...state.loggedInUser.movements];
		state.loggedInUser.movements = [...state.loggedInUser.movements].sort((a, b) => b - a);
		state.isSorted = true;
		return 'sorted';
	} else { 	
		state.loggedInUser.movements = [...state.originalMovements];
		state.isSorted = false;
		return 'unsorted';
	}
};

