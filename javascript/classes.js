"use strict";

// Build the calendar for the current month and put it in the #calendar div.

var thisDay = new Date();
document.getElementById("calendar").innerHTML = createCalendar(thisDay);

// Run the clock once right away, then repeat every second (1000 ms)

clockSys();
setInterval(clockSys, 1000);

function clockSys() {
   var currentDay = new Date();
   
   var date = currentDay.toLocaleDateString();
   var timeStr = currentDay.toLocaleTimeString();
   updateCurrentStatus();

   document.getElementById("dateNow").innerHTML = date + "<br />" + timeStr;

}


// Compares the current day and hour to the gym hours. Shows a green box
// when classes are running and a red box when they are not.
function updateCurrentStatus() {
    var statusElement = document.getElementById("currentStatus");
    var currentDay = new Date();
    var currentHour = currentDay.getHours();

    if (currentHour >= 6 && currentHour < 22 && currentDay.getDay() !== 0 && currentDay.getDay() !== 5 && currentDay.getDay() !== 6) {
        statusElement.textContent = "All classes are running as scheduled.";
        document.getElementById("currentStatusContainer").style.backgroundColor = "green";
    } else if (currentHour >= 6 && currentHour < 18 && currentDay.getDay() == 0) {
        statusElement.textContent = "All classes are running as scheduled.";
        document.getElementById("currentStatusContainer").style.backgroundColor = "green";
    }   else if (currentHour >= 6 && currentHour < 21 && (currentDay.getDay() == 5 || currentDay.getDay() == 6)) {
        statusElement.textContent = "All classes are running as scheduled.";
        document.getElementById("currentStatusContainer").style.backgroundColor = "green";
    } else if (currentHour >= 6 && currentHour < 20 && currentDay.getDay() == 6) {
        statusElement.textContent = "All classes are running as scheduled.";
        document.getElementById("currentStatusContainer").style.backgroundColor = "green";

    }
    
    else {
        statusElement.textContent = "No classes are currently running.";
        document.getElementById("currentStatusContainer").style.backgroundColor = "red";
        document.getElementById("currentStatusContainer").style.color = "white";
    }
}

// Puts the caption, weekday row, and day cells together into one table.
function createCalendar(calDate) {
   var calendarHTML = "<table id='calendar_table'>";
   calendarHTML += calCaption(calDate);
   calendarHTML += calWeekdayRow();
   calendarHTML += calDays(calDate);
   calendarHTML += "</table>";
   return calendarHTML;
}

function calCaption(calDate) {
   var monthName = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
   var thisMonth = calDate.getMonth();
   var thisYear = calDate.getFullYear();
   return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>";
}

function calWeekdayRow() {
   var dayName = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
   var rowHTML = "<tr>";
   for (var i = 0; i < dayName.length; i++) {
      rowHTML += "<th class='calendar_weekdays'>" + dayName[i] + "</th>";
   }
   rowHTML += "</tr>";
   return rowHTML;
}

function daysInMonth(calDate) {
   var dayCount = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
   var thisYear = calDate.getFullYear();
   var thisMonth = calDate.getMonth();

   if (thisYear % 4 === 0) {
      if ((thisYear % 100 !== 0) || (thisYear % 400 === 0)) {
         dayCount[1] = 29;
      }
   }

   return dayCount[thisMonth];
}
// Builds the table rows: blank cells before the 1st, then one cell per day
function calDays(calDate) {
   var day = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
   var weekDay = day.getDay();
   var htmlCode = "<tr>";
   for (var i = 0; i < weekDay; i++) {
      htmlCode += "<td></td>";
   }
   var totalDays = daysInMonth(calDate);
   var highlightDay = calDate.getDate();
   for (var i = 1; i <= totalDays; i++) {
      day.setDate(i);
      weekDay = day.getDay();
      if (weekDay === 0) {
         htmlCode += "<tr>";
      }
      if (i === highlightDay) {
         htmlCode += "<td class='calendar_dates' id='calendar_today'>" + i + dayEvent[i] + "</td>";
      } else {
         htmlCode += "<td class='calendar_dates'>" + i + dayEvent[i] + "</td>";
      }
      if (weekDay === 6) {
         htmlCode += "</tr>";
      }
   }
   return htmlCode;
}
