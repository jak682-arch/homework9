document.addEventListener("DOMContentLoaded", function() {

console.log("Hello World!");

const name = "Josh Katzman";
let hasDownloadedResume = false;
let downloadCount = 0;

const resumeButton = document.getElementById("resumeBtn");
const downloadDisplay = document.getElementById("downloadCount");

resumeButton.addEventListener("click", function() {

    downloadCount++;
    downloadDisplay.textContent = downloadCount;

    if (!hasDownloadedResume) {
        hasDownloadedResume = true;

        setTimeout(function() {
            alert("Your resume is downloaded successfully!");
        }, 2000);
    }

});

// ================= GREETING =================
function showGreeting(name) {
    return "Hello, my name is " + name + "! Welcome to my portfolio!";
}

function getTimeGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning";
    else if (hour < 18) return "Good Afternoon";
    else return "Good Evening";
}

const greetingElement = document.getElementById("greeting");
greetingElement.textContent =
getTimeGreeting() + "! " + showGreeting(name);


// ================= SKILLS (jQuery) =================
let skills = ["HTML", "CSS", "JavaScript", "Python", "Git & GitHub", "Problem Solving"];

function renderSkills(filteredSkills = skills) {
    const list = $("#skillsList");
    list.empty();

    filteredSkills.forEach((skill, index) => {

        const skillCard = $(`
            <div class="col-md-4 col-lg-3 mb-4">
                <div class="card text-center shadow-sm h-100">
                    <div class="card-body">
                        <span class="skill-text">${skill}</span><br>
                        <button class="btn btn-sm btn-danger mt-2 delete-btn">Delete</button>
                    </div>
                </div>
            </div>
        `);

        // DELETE
        skillCard.find(".delete-btn").click(() => {
            skills.splice(index, 1);
            renderSkills();
        });

        // EDIT
        skillCard.find(".skill-text").click(function () {
            const newSkill = prompt("Edit skill:", skill);
            if (newSkill && !skills.includes(newSkill)) {
                skills[index] = newSkill;
                renderSkills();
            }
        });

        skillCard.hide().fadeIn();
        list.append(skillCard);
    });
}

// ADD SKILL
$("#addSkillBtn").click(function () {
    const skill = $("#skillInput").val();

    if (skill && !skills.includes(skill)) {
        skills.push(skill);
        renderSkills();
        $("#skillInput").val("");
    }
});

// SEARCH (BONUS)
$("#skillSearch").on("input", function () {
    const value = $(this).val().toLowerCase();

    const filtered = skills.filter(skill =>
        skill.toLowerCase().includes(value)
    );

    renderSkills(filtered);
});

// KEYBOARD EVENTS
$("#skillInput").keydown(function (e) {
    if (e.key === "Enter") $("#addSkillBtn").click();
    if (e.key === "Escape") $(this).val("");
});

renderSkills();


// ================= PROJECTS =================
let projects = [
{
    title: "Calculator App",
    description: "JavaScript-based calculator application.",
    deadline: new Date("2025-04-01"),
    image: "https://calculator-1.com/images/screens/calculator_1.png"
},
{
    title: "GPA Calculator",
    description: "Tool to calculate GPA using JavaScript.",
    deadline: new Date("2025-03-01"),
    image: "https://gpacalculator.net/wp-content/uploads/college-gpa-calculator-step-2-class-credits.png"
},
{
    title: "To-Do List",
    description: "Task manager app.",
    deadline: new Date("2025-05-10"),
    image: "https://www.codewithrandom.com/wp-content/uploads/2022/09/Untitled-1200-%C3%97-720-px-8.png"
}
];

function renderProjects() {
    const container = $("#projectsList");
    container.empty();

    projects.forEach(project => {

        const status = project.deadline > new Date() ? "Ongoing" : "Completed";

        const card = $(`
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card h-100 shadow-sm">
                    <img src="${project.image}" class="card-img-top">
                    <div class="card-body">
                        <h5>${project.title}</h5>
                        <p>${project.description}</p>
                        <p>Deadline: ${project.deadline.toDateString()} | ${status}</p>
                    </div>
                </div>
            </div>
        `);

        container.append(card);
    });
}

// SORT PROJECTS
$("#sortProjectsBtn").click(function () {
    projects.sort((a, b) => a.deadline - b.deadline);
    renderProjects();
});

renderProjects();


// ================= NAVBAR (jQuery) =================
const navItems = ["summary", "education", "skills", "projects", "contact"];

navItems.forEach(item => {
    const li = $(`
        <li class="nav-item">
            <a class="nav-link" href="#${item}">
            ${item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
        </li>
    `);

    $("#navMenuList").append(li);
});

// SMOOTH SCROLL
$(document).on("click", "a.nav-link", function (e) {
    e.preventDefault();

    const target = $(this).attr("href");

    $("html, body").animate({
        scrollTop: $(target).offset().top
    }, 600);
});


// ================= TABLES (same as before) =================
const educationData = [
["Thunderbird High School", "High School Diploma", "2021 - 2025"],
["Northern Arizona University", "Computer Science", "2025 - Present"]
];

const educationTableDiv = document.getElementById("educationTable");

const eduTable = document.createElement("table");
eduTable.className = "table table-striped";

eduTable.innerHTML =
"<thead><tr><th>School</th><th>Degree</th><th>Years</th></tr></thead>";

const eduBody = document.createElement("tbody");

for (let i = 0; i < educationData.length; i++) {
    const row = document.createElement("tr");

    for (let j = 0; j < educationData[i].length; j++) {
        const cell = document.createElement("td");
        cell.textContent = educationData[i][j];
        row.appendChild(cell);
    }

    eduBody.appendChild(row);
}

eduTable.appendChild(eduBody);
educationTableDiv.appendChild(eduTable);


// EXPERIENCE
const experienceData = [
["Junior Developer Intern", "CodeCamp", "June 2024 - August 2024"]
];

const experienceDiv = document.getElementById("experienceTable");

const expTable = document.createElement("table");
expTable.className = "table table-striped";

expTable.innerHTML =
"<thead><tr><th>Role</th><th>Company</th><th>Duration</th></tr></thead>";

const expBody = document.createElement("tbody");

for (let i = 0; i < experienceData.length; i++) {
    const row = document.createElement("tr");

    for (let j = 0; j < experienceData[i].length; j++) {
        const cell = document.createElement("td");
        cell.textContent = experienceData[i][j];
        row.appendChild(cell);
    }

    expBody.appendChild(row);
}

expTable.appendChild(expBody);
experienceDiv.appendChild(expTable);

});