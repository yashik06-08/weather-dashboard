const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const FULL_DAY_NAME = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function getFullDayName(d) {
    d = convertToDate(d);
    return FULL_DAY_NAME[d.getDay()];
}
function getDayName(d) {
    d = convertToDate(d);
    return DAYS[d.getDay()];
}

function timeWithSuffix(dateTimeString) {
    const d = new Date(dateTimeString);
    const hr = d.getHours();

    if(hr < 12) {
        return `${hr}:00 AM`;
    } 

    if(hr > 12) {
        return `${hr%12}:00 PM`;
    }
    
    return `${hr}:00 PM`;
}

function dateSuffixWithMonth(dateString) {
    const d = new Date(dateString);
    return dateWithSuffix(d.getDate()) + " " + MONTHS[d.getMonth()];
}
function dateWithSuffix(date) {
    const d = date%10;
    const k = date%100;

    if(d === 1 && k !== 11) return `${date}st`;
    if(d === 2 && k !== 12) return `${date}nd`;
    if(d === 3 && k !== 13) return `${date}rd`;
    return `${date}th`;
}

function isToday(d) {
    return isEquals(d, new Date());
}

function convertToDate(d) {
    if(typeof(d) === "string") {
        return new Date(d);
    }
    if(typeof(d) === "object" && d.constructor.name === "Date") {
        return d;
    }
    throw new Error(`${d} cannot be converted to Date Object!`);
}
function isEquals(d1, d2) {
    d1 = convertToDate(d1);
    d2 = convertToDate(d2);
    return d1.getFullYear() === d2.getFullYear() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getDate() === d2.getDate();
}
