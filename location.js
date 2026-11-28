import { getOrdinalSuffix } from "./index.js"

const selectedLocation = document.getElementById("location").innerHTML;
const timeStore = document.getElementById("time");
const dateStore = document.getElementById("date");
const weekStore = document.getElementById("week");

const getDateTime = () => {
    const [timeZone, locale] = getTimeZone(selectedLocation);

    const options = { timeZone: timeZone, hour12: false };
    const dateTime = new Date().toLocaleString(locale, options);

    const [date, time] = dateTime.split(" "); 

    timeStore.innerHTML = time;

    const currentDate = new Date(date);
    const currentYear = currentDate.getFullYear(); 

    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const currentMonth = months[currentDate.getMonth()]; 

    const currentDay = currentDate.getDate(); 
    let ordinalIndicator = getOrdinalSuffix(currentDay); 

    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const currentWeekday = weekdays[currentDate.getDay()]; 

    const weekNumber = luxon.DateTime.now().setZone(timeZone).weekNumber;
    weekStore.innerHTML = `week ${weekNumber}`;

    dateStore.innerHTML = `${currentWeekday} ${currentDay}<sup>${ordinalIndicator}</sup> ${currentMonth} ${currentYear},`;
};

const getTimeZone = (selectedLocation) => {
    let timeZone = ""; 
    let locale = "en-US"; 
    if (selectedLocation === "New York"){
        timeZone = "America/New_York";
    } else if (selectedLocation === "Paris"){
        timeZone = "Europe/Paris";
    } else if (selectedLocation === "Los Angeles"){
        timeZone = "America/Los_Angeles";
    } else if (selectedLocation === "London"){
        timeZone = "Europe/London";
    } else if (selectedLocation === "Beijing"){
        timeZone = "Asia/Shanghai";
    } else if (selectedLocation === "Tokyo"){
        timeZone = "Asia/Tokyo";
    }
    return [timeZone, locale]; 
};

const dateTimeUpdate = setInterval(getDateTime, 500);