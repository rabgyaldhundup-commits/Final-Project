"use strict";

// Runs when the Join Now button is clicked. Checks each part of the form
function doSubmit()
{
if (validateText() == false)
{
    alert("Required data missing in the text fields");
    return;
}
if (validateSelect() == false)
{
    alert("Please select a membership type");
    console.log("Select validation failed");
    return;
}
if (validateRadio() == false)
{
    alert("Please select a preferred workout time");
    console.log("Workout time validation failed");
    return;
}
if (validateTerms() == false)
{
    alert("You must agree to the Terms & Conditions");
    console.log("Terms validation failed");
    return;
}
// All checks passed, so confirm the registration
alert("Your registration has been submitted.");
console.log("Form submission successful");

return;
}

// Returns false if any of the fieldsare empty
function validateText()
{
var form = document.forms["membership-form"];
if (form["full-name"].value.length == 0) { console.log("Full name validation failed"); return false; }

if (form["email"].value.length == 0) { console.log("Email validation failed"); return false; }
if (form["phone"].value.length == 0) { console.log("Phone validation failed"); return false; }
if (form["age"].value.length == 0) { console.log("Age validation failed"); return false; }
if (form["goals"].value.length == 0) { console.log("Goals validation failed"); return false; }
if (form["start-date"].value.length == 0) { console.log("Start date validation failed"); return false; }
return true;
}

//  Membership type validation 
function validateSelect()
{
var form = document.forms["membership-form"];
if (form["membership-type"].value == "") { console.log("Membership type validation failed"); return false; }
return true;
}

function validateRadio()
{
var form = document.forms["membership-form"];
if (form["workout-time"][0].checked) return true;
if (form["workout-time"][1].checked) return true;
if (form["workout-time"][2].checked) return true;
return false;
}

// Terms & Conditions validation 

function validateTerms()
{
var form = document.forms["membership-form"];
return form["terms"].checked;
}