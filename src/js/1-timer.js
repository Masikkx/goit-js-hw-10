import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const btnStart = document.querySelector('[data-start]');
const inputDate = document.querySelector('#datetime-picker');
const daysValue = document.querySelector('[data-days]');
const hoursValue = document.querySelector('[data-hours]');
const minsValue = document.querySelector('[data-minutes]');
const secsValue = document.querySelector('[data-seconds]');

btnStart.disabled = true;
let chosenDate = null;
let countdownId = null;

const pickerOptions = {
  enableTime: true,
  time_24hr: true,
  defaultDate: new Date(),
  minuteIncrement: 1,
  onClose(selectedDates) {
    const date = selectedDates[0];
    if (!date) {
      btnStart.disabled = true;
      chosenDate = null;
      return;
    }
    if (date <= new Date()) {
      btnStart.disabled = true;
      chosenDate = null;
      iziToast.error({
        title: 'Error',
        message: 'Please choose a date in the future',
        position: 'topRight',
      });
    } else {
      chosenDate = date;
      btnStart.disabled = false;
    }
  },
};

flatpickr(inputDate, pickerOptions);

function pad(value) {
  return String(value).padStart(2, '0');
}

function convertMs(ms) {
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;
  const days = Math.floor(ms / day);
  const hours = Math.floor((ms % day) / hour);
  const minutes = Math.floor((ms % hour) / minute);
  const seconds = Math.floor((ms % minute) / second);
  return { days, hours, minutes, seconds };
}

function renderTimer({ days, hours, minutes, seconds }) {
  daysValue.textContent = pad(days);
  hoursValue.textContent = pad(hours);
  minsValue.textContent = pad(minutes);
  secsValue.textContent = pad(seconds);
}

function updateCountdown() {
  const diff = chosenDate - new Date();
  if (diff <= 0) {
    clearInterval(countdownId);
    countdownId = null;
    renderTimer({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    inputDate.disabled = false;
    btnStart.disabled = true;
    return;
  }
  renderTimer(convertMs(diff));
}

btnStart.addEventListener('click', () => {
  if (!chosenDate || chosenDate <= new Date()) {
    iziToast.error({
      title: 'Error',
      message: 'Please choose a date in the future',
      position: 'topRight',
    });
    btnStart.disabled = true;
    return;
  }
  btnStart.disabled = true;
  inputDate.disabled = true;
  clearInterval(countdownId);
  updateCountdown();
  countdownId = setInterval(updateCountdown, 1000);
});
