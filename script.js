const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const chatOverlay = document.getElementById("chatOverlay");
const base_link='https://lipahub.com/register.php?ref=Lanno'
const base_link1='https://starnova.co.ke/auth/register?ref=DDF753D5'

openBtn.addEventListener("click", function () {

    chatOverlay.style.display = "flex";

});


closeBtn.addEventListener("click", function () {

    chatOverlay.style.display = "none";

});






const liveActivity = document.getElementById("liveActivity");

const statuses = [ " $ 86"," $ 21"," $ 11", "$ 15", "$ 12","$ 58", "$ 49", "$ 51", "$ 120","$ 80", "$ 29"];

const names = ["GRACE A.","LINDA M.","JAMES K.","PETER O.","FAITH N.","DANIEL W.","ESTHER B.","MICHAEL T.","RUTH C.","KEVIN J.","SHARON P.","BRIAN L.","JANE D.","SAMUEL R.","CYNTHIA E.","DAVID M.","PRISCILLA K.","ERIC N.","HELEN W.","JOHN S.","NAOMI A.","VICTOR O.","BEATRICE J.","COLLINS P.","ALICE T.","FRED H.","DORCAS M.","GEORGE B.","MIRIAM K.","PATRICK N."];
const times=['just now','1m ago','3m 4s ago','4m ago','5m ago', '2m ago', '3m ago']

function randomItem(array){
    return array[Math.floor(Math.random() * array.length)];
}

function createActivity(){
    return `
        <div class="activity">
            ${randomItem(names)}
            <span class="activity-status">${randomItem(statuses)}</span>
            <span class="activity-time">${randomItem(times)}</span>
        </div>
    `;
}

let activities = "";

for(let i = 0; i < 15; i++){
    activities += createActivity();
}

liveActivity.innerHTML = `
    <div class="activity-track">
        ${activities}
        ${activities}
    </div>
`;

const counter = document.getElementById("activeCount");

function updateCount() {
    let current = Number(counter.textContent);
    let next;

    do {
        next = Math.floor(Math.random() * 18) + 91;
    } while (next === current);

    counter.textContent = next;
}

// Change the number every 3–6 seconds
function startCounter() {
    updateCount();

    setTimeout(() => {
        startCounter();
    }, Math.random() * 3000 + 3000);
}

startCounter();
