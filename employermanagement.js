
const form = document.getElementById("jobSubmission");

const addbotton = document.getElementById("addBotton");

const jobList = document.getElementById("joblist");

const applicantList = document.getElementById("applicantList");

let user = JSON.parse(localStorage.getItem("user"));


// RETRIEVE JOBS
fetch("retrievejobapplied.php", {
    method: "POST",
    headers: {
        "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
        companyNames: user.Company
    }),
})
    .then(response => response.json())
    .then(data => {

        jobList.innerHTML = "";

        data.user.forEach((job, index) => {

            jobList.innerHTML += `
            <div class="job-card text-white p-4 mb-3"
     style="min-height: auto; border-radius: 10px;">

    <span class="badge badge-light text-primary p-2">
        Full-time
    </span>

    <h3 class="font-weight-bold mt-3">${job.Jobtitle}</h3>

    <p class="mb-2">
        <i class="bi bi-building"></i> ${job.Company}
    </p>

    <p class="mb-3">
        <i class="bi bi-geo-alt"></i> ${job.Location}
    </p>

    <div class="d-flex justify-content-between align-items-center">

        <strong>${job.Pay}</strong>

        <div>
            <button type="button"
                    class="btn btn-light btn-sm viewbutton mr-2"
                    data-index="${index}">
                View Applicants
            </button>

            <button type="button"
                    class="btn btn-outline-light btn-sm deletebutton"
                    data-index="${index}">
                Delete
            </button>
        </div>

    </div>

</div>
        `;

        });


        // VIEW APPLICANTS

        const viewbutton = document.querySelectorAll(".viewbutton");

        viewbutton.forEach((button) => {

            button.addEventListener("click", function() {

                let index = this.getAttribute("data-index");

                let job = data.user[index];
                //
                // document.getElementById("jobTitle").textContent = job.Jobtitle;
                // document.getElementById("company").textContent = job.Company;
                // document.getElementById("location").textContent = job.Location;
                // document.getElementById("salary").textContent = job.Pay;
                // document.getElementById("description").textContent = job.Jobdescription;


                // RETRIEVE APPLICANTS
                console.log(job.Jobtitle,job.Company);

                applicantList.innerHTML = "<p>Loading applicants...</p>";

                fetch("retriveapplicants.php", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    body: new URLSearchParams({
                        companyNames: job.Company,
                        jobTitle: job.Jobtitle
                    }),
                })
                    .then(response => response.json())
                    .then(data => {

                        applicantList.innerHTML = "";

                        if (!data.user ) {

                            applicantList.innerHTML = "<p>No applicants for this job yet.</p>";

                            return;
                        }

                        data.user.forEach(applicant => {

                            applicantList.innerHTML += `
                        
<div class="job-card text-white p-4 mb-3"
     style="border-radius: 10px;">

    <h4 class="font-weight-bold mb-3">
        ${applicant.Applicant}
    </h4>

    <p class="mb-2">
        <i class="bi bi-briefcase"></i> ${applicant.Jobtitle}
    </p>

    <p class="mb-3">
        <i class="bi bi-building"></i> ${applicant.Company}
    </p>

    <div class="d-flex justify-content-between align-items-center">

        <span class="badge badge-warning p-2">
            ${applicant.Status}
        </span>

        <a href="${applicant.Resume}" target="_blank"
           class="btn btn-light btn-sm">
            <i class="bi bi-file-earmark-pdf"></i>
            View Resume
        </a>

    </div>

</div>

                    `;

                        });

                    })
                    .catch(error => {
                        console.log("Applicant Error:", error);
                    });

            });

        });

    })
    .catch(error => {
        console.log("Job Error:", error);
    });


// ADD NEW JOB

addbotton.addEventListener("click", function() {

    let jobTitle = document.getElementById("job-name").value;

    let companyName = document.getElementById("companyName").value;

    let pay = document.getElementById("pay-salary").value;

    let jobdesription = document.getElementById("message-text").value;

    let joblocation = document.getElementById("joblocation").value;


    console.log(jobTitle, companyName, pay, jobdesription);


    fetch("addjob.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
            jobTitle: jobTitle,
            companyName: companyName,
            pay: pay,
            jobdesription: jobdesription,
            joblocation: joblocation
        })
    })
        .then(response => response.json())
        .then(data => {

            console.log(data);

            alert(data.message);

            if (data.success) {

                form.reset();

                $('#exampleModal').modal('hide');

            }

        })
        .catch(error => {
            console.log("Error:", error);
        });

});
