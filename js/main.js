document.addEventListener('DOMContentLoaded', () => {
    const day = parseInt(prompt("Введите день рождения:"));
    const month = parseInt(prompt("Введите месяц рождения:"));
    const year = parseInt(prompt("Введите год рождения:"));

    const dayOfWeekText = "День недели: " + getDayOfWeek(day, month, year);
    const leepYearText = "Високосный год: " + (isLeapYear(year) ? "Да" : "Нет");
    const ageText = "Возраст: " + getAge(day, month, year);

    console.log(dayOfWeekText);
    console.log(leepYearText);
    console.log(ageText);

    if (document.getElementById('dayOfWeek')) {
        document.getElementById('dayOfWeek').textContent = dayOfWeekText;
    }

    if (document.getElementById('leepYear')) {
        document.getElementById('leepYear').textContent = leepYearText;
    }

    if (document.getElementById('age')) {
        document.getElementById('age').textContent = ageText;
    }

    printDateWithStars(day, month, year);
});

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function getAge(day, month, year)
{
    const today = new Date();
    let age = today.getFullYear() - year;

    if (
        today.getMonth() + 1 < month ||
        (today.getMonth() + 1 === month && today.getDate() < day)
    ) {
        age--;
    }

    return age;
}

function getDayOfWeek(day, month, year) {
    const days = [
        "Воскресенье",
        "Понедельник", 
        "Вторник",
        "Среда",
        "Четверг",
        "Пятница",
        "Суббота"
    ];
    
    const dateObj = new Date(year, month - 1, day);
    
    if (isNaN(dateObj.getTime())) {
        return "Некорректная дата";
    }
    
    const dayIndex = dateObj.getDay();
    
    return days[dayIndex];
}

function printDateWithStars(day, month, year) {
    const digits = {
        "0": [" *** ", "*   *", "*   *", "*   *", " *** "],
        "1": ["  *  ", " **  ", "  *  ", "  *  ", " *** "],
        "2": [" *** ", "    *", " *** ", "*    ", "*****"],
        "3": [" *** ", "    *", " *** ", "    *", " *** "],
        "4": ["*   *", "*   *", "*****", "    *", "    *"],
        "5": ["*****", "*    ", "**** ", "    *", "**** "],
        "6": [" *** ", "*    ", "**** ", "*   *", " *** "],
        "7": ["*****", "    *", "   * ", "  *  ", "  *  "],
        "8": [" *** ", "*   *", " *** ", "*   *", " *** "],
        "9": [" *** ", "*   *", " ****", "    *", " *** "]
    };

    const dateStr = 
        day.toString().padStart(2, "0") + " " +
        month.toString().padStart(2, "0") + " " +
        year;

    const lines = ["", "", "", "", ""];

    for (let char of dateStr) {
        if (char === " ") {
            for (let i = 0; i < 5; i++) {
                lines[i] += "   ";
            }
        } else {
            for (let i = 0; i < 5; i++) {
                lines[i] += digits[char][i] + " ";
            }
        }
    }

    console.log("Дата рождения (табло):");
    lines.forEach(line => console.log(line));
}