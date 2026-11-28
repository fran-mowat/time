import { getOrdinalSuffix } from "./index.js"

const selectedLocation = document.getElementById("location").innerHTML;
const timeStore = document.getElementById("time");
const dateStore = document.getElementById("date");
const weekStore = document.getElementById("week");

const getDateTime = () => {
    const [timeZone, locale] = getTimeZone(selectedLocation);

    const currentDate = luxon.DateTime.now()
        .setZone(timeZone)
        .setLocale(locale);
    
    timeStore.textContent = currentDate.toFormat("HH:mm:ss");

    const currentYear = currentDate.year;
    const currentMonth = currentDate.monthLong;
    const currentDay = currentDate.day;
    const currentWeekday = currentDate.weekdayLong; 

    const ordinalIndicator = getOrdinalSuffix(currentDay); 

    const weekNumber = currentDate.weekNumber;

    dateStore.innerHTML = `${currentWeekday} ${currentDay}<sup>${ordinalIndicator}</sup> ${currentMonth} ${currentYear},`;
    weekStore.textContent = `week ${weekNumber}`;
};

const getTimeZone = (selectedLocation) => {
    let timeZone = ""; 
    let locale = "en-US"; 
    switch (selectedLocation) {
        case "New York":
            timeZone = "America/New_York";
            break;
        case "Paris":
            timeZone = "Europe/Paris";
            break;
        case "Los Angeles":
            timeZone = "America/Los_Angeles";
            break;
        case "London":
            timeZone = "Europe/London";
            break;
        case "Beijing":
            timeZone = "Asia/Shanghai";
            break;
        case "Tokyo":
            timeZone = "Asia/Tokyo";
            break;
    }
    return [timeZone, locale]; 
};

getDateTime();
setInterval(getDateTime, 500);