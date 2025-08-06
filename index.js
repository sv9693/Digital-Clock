function updateClock() {
  const clock = document.getElementById('clock');
  const now = new Date();

  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12;
  hours = hours ? hours : 12; // 0 => 12

  const formattedTime = 
    `${pad(hours)}:${pad(minutes)}:${pad(seconds)} ${ampm}`;

  clock.textContent = formattedTime;
}

function pad(number) {
  return number < 10 ? '0' + number : number;
}

// Initial call + update every second
updateClock();
setInterval(updateClock, 1000);
