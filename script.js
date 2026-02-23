let interviewList = [];
let rejectedList = [];
let currentStatus = "all";

let total = document.getElementById("total");
let interview = document.getElementById("interview");
let rejected = document.getElementById("rejected");

const allBtn = document.getElementById("all_show_btn");
const interviewBtn = document.getElementById("interview_btn");
const rejectedBtn = document.getElementById("rejected_btn");

const Cards = document.getElementById("cards");
const main = document.querySelector("main");
const filterSection = document.getElementById("filter_section");

function calculate() {
    total.innerText = Cards.children.length;
    interview.innerText = interviewList.length;
    rejected.innerText = rejectedList.length;
    document.getElementById("total_jobs").innerHTML = `${Cards.children.length} <span>jobs</span>`;
}
calculate();

function toggleStyle(id) {
    allBtn.classList.remove("bg-blue-400", "text-white");
    interviewBtn.classList.remove("bg-blue-400", "text-white");
    rejectedBtn.classList.remove("bg-blue-400", "text-white");

    allBtn.classList.add("bg-white", "text-gray-400");
    interviewBtn.classList.add("bg-white", "text-gray-400");
    rejectedBtn.classList.add("bg-white", "text-gray-400");

    const selected = document.getElementById(id);
    currentStatus = id;
    selected.classList.remove("bg-white", "text-gray-400");
    selected.classList.add("bg-blue-400", "text-white");

    if (id == "interview_btn") {
        Cards.classList.add("hidden");
        filterSection.classList.remove("hidden");
        renderInterview();
    } else if (id == "all_show_btn") {
        Cards.classList.remove("hidden");
        filterSection.classList.add("hidden");
    } else if (id == "rejected_btn") {
        Cards.classList.add("hidden");
        filterSection.classList.remove("hidden");
        renderRejected();
    }
}

main.addEventListener("click", function (event) {
    
    if (event.target.classList.contains("card_interview_btn")) {
        const parentNode = event.target.parentNode.parentNode;

        const companyName = parentNode.querySelector(".company_name").innerText;
        const position = parentNode.querySelector(".position").innerText;
        const desc = parentNode.querySelector(".desc").innerText;
        const status = parentNode.querySelector(".status").innerText;
        const notes = parentNode.querySelector(".notes").innerText;
            parentNode.querySelector(".status").innerText = "Interview";

        const cardInfo = {
            companyName,
            position,
            desc,
            status: "Interview",
            notes
        }
        const card_exist = interviewList.find(item => item.companyName == cardInfo.companyName);
        if (!card_exist) {
            interviewList.push(cardInfo);
        }
        rejectedList = rejectedList.filter(item => item.companyName != cardInfo.companyName)
        // interviewList = interviewList.filter(item => item.companyName != cardInfo.companyName);
        if(currentStatus == "rejected_btn"){
            renderRejected();
        }
        calculate();
    }
    else if (event.target.classList.contains("card_rejected_btn")) {
        const parentNode = event.target.parentNode.parentNode;

        const companyName = parentNode.querySelector(".company_name").innerText;
        const position = parentNode.querySelector(".position").innerText;
        const desc = parentNode.querySelector(".desc").innerText;
        const status = parentNode.querySelector(".status").innerText;
        const notes = parentNode.querySelector(".notes").innerText;
            parentNode.querySelector(".status").innerText = "Rejected";

        const cardInfo = {
            companyName,
            position,
            desc,
            status: "Rejected",
            notes
        }
        const card_exist = rejectedList.find(item => item.companyName == cardInfo.companyName);
        if (!card_exist) {
            rejectedList.push(cardInfo);
        }
        interviewList = interviewList.filter(item => item.companyName != companyName);
        // rejectedList = rejectedList.filter(item => item.companyName != cardInfo.companyName);
        if(currentStatus == "interview_btn"){
            renderInterview();
        }
        calculate();
    }
})
main.addEventListener("click", function(event){
    if(event.target.closest(".delete_btn")){
        const card = event.target.closest(".card");
        const companyName = card.querySelector(".company_name").innerText;
        interviewList = interviewList.filter(item => item.companyName !== companyName);
        rejectedList = rejectedList.filter(item => item.companyName !== companyName);
        card.remove();
        calculate();

        if(currentStatus === "interview_btn"){
            renderInterview();
        } else if(currentStatus === "rejected_btn"){
            renderRejected();
        }
    }
});



function renderInterview() {
    filterSection.innerHTML = "";

    if (interviewList.length === 0) {
        filterSection.innerHTML = `
            <div class="text-center text-gray-500 mt-6">
                <img class="mx-auto w-30 h-30 mb-4" src="./jobs.png" alt="">
                <p class="font-semibold text-2xl text-black">No jobs available</p>
                <p class="font-normal text-base text-gray-700">Check back soon for new job opportunities</p>
            </div>
        `;
        return;
    }

    for (let interview of interviewList) {
        // console.log(interview);

        let div = document.createElement("div");
        div.className = "card flex justify-between mt-4 p-4 rounded-md bg-white";
        div.innerHTML = `
        <div class="space-y-4">
                    <div>
                        <h4 class="company_name font-bold text-lg">${interview.companyName}</h4>
                        <p class="position font-normal text-base text-gray-500">${interview.position}</p>
                    </div>
                    <div>
                        <p class="desc font-normal text-base text-gray-500">${interview.desc}
                        </p>
                    </div>
                    <p class="status ">Interview</p>
                    <p class="notes font-normal text-base text-gray-800">${interview.notes}</p>
                    <div>
                        <button
                            class="card_interview_btn border border-green-500 text-green-500 px-4 py-2 rounded ">Interview</button>
                        <button
                            class="card_rejected_btn border border-red-500 text-red-500 px-4 py-2 rounded">Rejected</button>
                    </div>
                </div>
                <div class="delete_btn text-gray-500 rounded-full"><span
                        class="border rounded-full px-2 py-2 flex justify-center shadow-gray-500"><iconify-icon
                            icon="boxicons:trash" width="24" height="24"></iconify-icon></span></div>

        `
        filterSection.appendChild(div);
    }
}
function renderRejected() {
    filterSection.innerHTML = "";

    if (rejectedList.length === 0) {
        filterSection.innerHTML = `
            <div class="text-center text-gray-500 mt-6">
                <img class="mx-auto w-30 h-30 mb-4" src="./jobs.png" alt="">
                <p class="font-semibold text-2xl text-black">No jobs available</p>
                <p class="font-normal text-base text-gray-700">Check back soon for new job opportunities</p>
            </div>
        `;
        return;
    }

    for (let rejected of rejectedList) {
        // console.log(rejected);

        let div = document.createElement("div");
        div.className = "card flex justify-between mt-4 p-4 rounded-md bg-white";
        div.innerHTML = `
        <div class="space-y-4">
                    <div>
                        <h4 class="company_name font-bold text-lg">${rejected.companyName}</h4>
                        <p class="position font-normal text-base text-gray-500">${rejected.position}</p>
                    </div>
                    <div>
                        <p class="desc font-normal text-base text-gray-500">${rejected.desc}
                            
                        </p>
                    </div>
                    <p class="status ">Rejected</p>
                    <p class="notes font-normal text-base text-gray-800">${rejected.notes}</p>
                    <div>
                        <button
                            class="card_interview_btn border border-green-500 text-green-500 px-4 py-2 rounded ">Interview</button>
                        <button
                            class="card_rejected_btn border border-red-500 text-red-500 px-4 py-2 rounded">Rejected</button>
                    </div>
                </div>
                <div class="delete_btn text-gray-500 rounded-full"><span
                        class="border rounded-full px-2 py-2 flex justify-center shadow-gray-500"><iconify-icon
                            icon="boxicons:trash" width="24" height="24"></iconify-icon></span></div>

        `
        filterSection.appendChild(div);
    }
}
// function renderAll() {
//     if (Cards.children.length === 0) {
//         Cards.innerHTML = `
//             <div class="flex flex-col items-center justify-center mt-10 p-6 bg-gray-50 rounded-lg shadow-sm">
//                 <img class="mx-auto w-30 h-30 mb-4" src="./jobs.png" alt="">
//                 <p class="font-semibold text-2xl text-black">No jobs available</p>
//                 <p class="font-normal text-base text-gray-700">Check back soon for new job opportunities</p>
//             </div>
//         `;
//     }
// }

