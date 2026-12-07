// Store the selected academic level

let selectedLevel = "secondary";


// Function to select academic level

function  selectLevel(level, button) {

    selectedLevel = level;

    // Remove active class from all buttons

    let buttons = document.querySelectorAll(".level-btn");

    buttons.forEach(function(btn) {
        btn.classList.remove("active");
    });    

    // Add active class to selected button

    button.classList.add("active");


    // Change input label and hint

    let label = document.getElementById("input-label");
    let input = document.getElementById("score");
    let hint = document.getElementById("input-hint");

    if (level === "secondary") {

        label.textContent = "Enter Your Score";
        input.placeholder = "Enter score (0 - 100)";
        hint.textContent = "Enter a score between 0 and 100.";

    }

    else if (level === "university") {

        label.textContent = "Enter Your CGPA";
        input.placeholder = "Enter CGPA (0 - 5.0)";
        hint.textContent = "Enter your CGPA between 0 and 5.0.";

    }

    else if (level === "polytechnic") {

        label.textContent = "Enter Your GPA";
        input.placeholder = "Enter GPA (0 - 4.0)";
        hint.textContent = "Enter your GPA between 0 and 4.0.";

    }

    // Hide previous result

    document.getElementById("result").style.display = "none";

    input.value = "";

}


// Function to check grade

function checkGrade() {

    let score = Number(document.getElementById("score").value);

    let grade = "";
    let remark = "";
    let message = "";


    // Validate input

    if (document.getElementById("score").value === "") {

        alert("Please enter your score or GPA.");

        return;

    }
 

    // SECONDARY SCHOOL GRADING

    if (selectedLevel === "secondary") {

        if (score < 0 || score > 100) {

            alert("Please enter a valid score between 0 and 100.");
            return;

        }

        if (score >= 75) {

            grade = "A1";
            remark = "Excellent";

        }

        else if (score >= 70) {

            grade = "B2";
            remark = "Very Good";

        }

        else if (score >= 65) {

            grade = "B3";
            remark = "Good";

        }

        else if (score >= 60) {

            grade = "C4";
            remark = "Credit";

        }

        else if (score >= 55) {

            grade = "C5";
            remark = "Credit";

        }

        else if (score >= 50) {

            grade = "C6";
            remark = "Credit";

        }

        else if (score >= 45) {

            grade = "D7";
            remark = "Pass";

        }

        else if (score >= 40) {

            grade = "E8";
            remark = "Pass";

        }

        else {

            grade = "F9";
            remark = "Fail";

        }

        message = "Your examination score is " + score + " out of 100.";

    }


    // UNIVERSITY GRADING

    else if (selectedLevel === "university") {

        if (score < 0 || score > 5) {

             alert("Please enter a valid CGPA between 0 and 5.0.");
            return;

        }

        if (score >= 4.50) {

            grade = "First Class";
            remark = "Outstanding";

        }

        else if (score >= 3.50) {

            grade = "Second Class Upper";
            remark = "Very Good";

        }

        else if (score >= 2.40) {

            grade = "Second Class Lower";
            remark = "Good";

        }

        else if (score >= 1.50) {

            grade = "Third Class";
            remark = "Satisfactory";

        }

        else if (score >= 1.00) {

            grade = "Pass";
            remark = "Fair";

        }

        else {

            grade = "Fail";
            remark = "Poor";

        }

        message = "Your CGPA is " + score.toFixed(2) + " out of 5.00.";

    }


    // POLYTECHNIC GRADING

    else if (selectedLevel === "polytechnic") {

        if (score < 0 || score > 4) {

            alert("Please enter a valid GPA between 0 and 4.0.");
            return;

        }

        if (score >= 3.50) {

            grade = "Distinction";
            remark = "Excellent";

        }

        else if (score >= 3.00) {

            grade = "Upper Credit";
            remark = "Very Good";

        }

        else if (score >= 2.50) {

            grade = "Lower Credit";
            remark = "Good";

        }

        else if (score >= 2.00) {

            grade = "Pass";
            remark = "Satisfactory";

        }

        else {

            grade = "Fail";
            remark = "Poor";

        }

        message = "Your GPA is " + score.toFixed(2) + " out of 4.00.";

    }


    // DISPLAY RESULT

    document.getElementById("grade").textContent = grade;

    document.getElementById("remark").textContent = remark;

    document.getElementById("result-message").textContent = message;

    document.getElementById("result").style.display = "block";

}