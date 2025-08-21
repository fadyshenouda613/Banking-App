'use strict';

import { state, login, logout, transfer, requestLoan, closeAccount, toggleSort } from './model.js';
import { setWelcome, showApp, hideApp, renderAll, updateTimerUI, bindLogin, bindTransfer, bindLoan, bindClose, bindSort, setSortButtonText } from './view.js';

let timerHandle;

const startLogOutTimer = () => {
	let time = 120; // seconds
	clearInterval(timerHandle);
	const tick = () => {
		const minutes = String(Math.trunc(time / 60)).padStart(2, 0);
		const seconds = String(time % 60).padStart(2, 0);
		updateTimerUI(`${minutes}:${seconds}`);
		time--;
		if (time < 0) {
			clearInterval(timerHandle);
			logout();
			setWelcome(null);
			hideApp();
		}
	};
	tick();
	timerHandle = setInterval(tick, 1000);
};

const controlLogin = ({ username, pin }) => {
	try {
		const user = login(username, pin);
		setWelcome(user.owner.split(' ')[0]);
		showApp();
		renderAll(state.loggedInUser);
		startLogOutTimer();
	} catch (err) {
		alert(err.message);
	}
};

const controlTransfer = ({ to, amount }) => {
	try {
		transfer(to, amount);
		renderAll(state.loggedInUser);
		startLogOutTimer();
	} catch (err) {
		alert(err.message);
	}
};

const controlLoan = ({ amount }) => {
	try {
		requestLoan(amount);
		setTimeout(()=>{
			renderAll(state.loggedInUser);
			startLogOutTimer();
		},2000);
		
	} catch (err) {
		alert(err.message);
	}
};

const controlClose = ({ username, pin }) => {
	try {
		closeAccount(username, pin);
		setWelcome(null);
		hideApp();
		clearInterval(timerHandle);
		updateTimerUI('00:00');
	} catch (err) {
		alert(err.message);
	}
};

const controlSort = () => {
	const stateText = toggleSort();
	if (stateText === 'sorted') setSortButtonText('UNSORT');
	else if (stateText === 'unsorted') setSortButtonText('SORT');
	renderAll(state.loggedInUser);
};

const init = () => {
	bindLogin(controlLogin);
	bindTransfer(controlTransfer);
	bindLoan(controlLoan);
	bindClose(controlClose);
	bindSort(controlSort);
};

init();

