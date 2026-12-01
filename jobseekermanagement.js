// const form = document.getElementById("jobSubmission");
// let jobTitle=document.getElementById("jobTitle");
// let companyName = document.getElementById("companyName");
// let pay=document.getElementById("pay-salary");
// let jobdesription=document.getElementById("message-text");
// let location=document.getElementById("location");
// let addbotton=document.getElementById("addBotton");

let selectedJobTitle = "";
let selectedCompany = "";
const jobList=document.getElementById("jobList");

const welcome=document.getElementById("welcome");
let user = JSON.parse(localStorage.getItem("user"));

welcome.innerHTML = "<h2>WELCOME " + user.Fullname + "</h2>";

fetch("retrieveAlljob.php")
    .then(response=>response.json())
    .then(data=>{

        data.user.forEach(job=>{
            jobList.innerHTML += `
                     
<div class="job-card text-white p-4 mb-3"
     style="min-height: auto; border-radius: 10px;">

    <span class="badge badge-light text-primary p-2">
        Full-time
    </span>

    <h3 class="font-weight-bold mt-3">
        ${job.Jobtitle}
    </h3>

    <p class="mb-2">
        <i class="bi bi-building"></i> ${job.Company}
    </p>

    <p class="mb-3">
        <i class="bi bi-geo-alt"></i> ${job.Location}
    </p>

    <div class="d-flex justify-content-between align-items-center mt-4">

        <strong>${job.Pay}</strong>

        <button type="button" class="btn btn-light btn-sm">
            More <i class="bi bi-arrow-right"></i>
        </button>

    </div>

</div>

            `;

        });

        // Get all the job cards
        const jobCards = document.querySelectorAll(".job-card");

        // Add click event to each card
        jobCards.forEach((card, index) => {

            card.addEventListener("click", function () {

                let job = data.user[index];
                selectedJobTitle = job.Jobtitle;
                selectedCompany = job.Company;

                document.getElementById("jobTitle").textContent = job.Jobtitle;
                document.getElementById("company").textContent = job.Company;
                document.getElementById("location").textContent = job.Location;
                document.getElementById("salary").textContent = job.Pay;

                document.getElementById("description").textContent = job.Description;

            });

        });
    }) .catch(error => {
    console.log("Error:", error);
});

const applicationForm = document.getElementById("jobApplication");
const applyButton = document.getElementById("applyButton");

applyButton.addEventListener("click", function() {

    if (selectedJobTitle === "") {
        alert("Please select a job first.");
        return;
    }

    if (!applicationForm.checkValidity()) {
        applicationForm.reportValidity();
        return;
    }

    let applicantName = user.Fullname;

    let applicantResume = document.getElementById("applicantResume").files[0];

    let formData = new FormData();

    formData.append("applicantName", applicantName);
    formData.append("jobTitle", selectedJobTitle);
    formData.append("companyName", selectedCompany);
    formData.append("applicantResume", applicantResume);

    fetch("applyjob.php", {
        method: "POST",
        body: formData
    })
        .then(response => response.json())
        .then(data => {

            console.log(data);

            if (data.success) {

                alert(data.message);

                applicationForm.reset();

                selectedJobTitle = "";
                selectedCompany = "";

                $('#exampleModal').modal('hide');

            } else {

                alert(data.message);

            }

        })
        .catch(error => {
            console.log("Error:", error);
        });

});
