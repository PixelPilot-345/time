// Target date: April 9, 2026, 09:20 AM IST
// IST is UTC+5:30.
const targetDate = new Date("2026-04-09T09:20:00+05:30");

function updateClock() {
    const now = new Date();
    const diff = now - targetDate; // Difference in milliseconds
    
    if (diff < 0) {
        // If the current date is before the target date
        document.getElementById('days').textContent = "00";
        document.getElementById('hours').textContent = "00";
        document.getElementById('minutes').textContent = "00";
        document.getElementById('seconds').textContent = "00";
        document.getElementById('totalDaysText').textContent = "Waiting for the date to arrive...";
        return;
    }
    
    // Calculate time units
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    
    // Format with leading zeros
    const formatNumber = (num) => num.toString().padStart(2, '0');
    
    // Update DOM elements
    document.getElementById('days').textContent = formatNumber(days);
    document.getElementById('hours').textContent = formatNumber(hours);
    document.getElementById('minutes').textContent = formatNumber(minutes);
    document.getElementById('seconds').textContent = formatNumber(seconds);
    
    // Summary text
    document.getElementById('totalDaysText').textContent = `Total of ${days.toLocaleString()} days, ${hours} hours, and ${minutes} minutes so far.`;
}

// Initial render
updateClock();

// Update every second
setInterval(updateClock, 1000);
