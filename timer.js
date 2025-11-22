class CountdownTimer {
  constructor({ selector, targetDate }) {
    this.timerRef = document.querySelector(selector);
    this.targetDate = targetDate;

    this.daysSpan = this.timerRef.querySelector('[data-value="days"]');
    this.hoursSpan = this.timerRef.querySelector('[data-value="hours"]');
    this.minsSpan = this.timerRef.querySelector('[data-value="mins"]');
    this.secsSpan = this.timerRef.querySelector('[data-value="secs"]');

    this.start();
  }

  start() {
    this.intervalId = setInterval(() => {
      const currentTime = Date.now();
      const time = this.targetDate - currentTime;

      if (time <= 0) {
        clearInterval(this.intervalId);
        this.updateClock(0, 0, 0, 0);
        return;
      }

      const days = Math.floor(time / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((time % (1000 * 60)) / 1000);

      this.updateClock(days, hours, mins, secs);
    }, 1000);
  }

  updateClock(days, hours, mins, secs) {
    this.renderDigits(this.daysSpan, days);
    this.renderDigits(this.hoursSpan, this.pad(hours));
    this.renderDigits(this.minsSpan, this.pad(mins));
    this.renderDigits(this.secsSpan, this.pad(secs));
  }

  renderDigits(container, value) {
    const stringValue = String(value);
    container.innerHTML = "";

    stringValue.split("").forEach((digit) => {
      const span = document.createElement("span");
      span.classList.add("digit");
      span.textContent = digit;
      container.appendChild(span);
    });
  }

  pad(value) {
    return String(value).padStart(2, "0");
  }
}

new CountdownTimer({
  selector: "#timer-1",
  targetDate: new Date("Dec 31, 2025"),
});
