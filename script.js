// --------- LOAD DATA ----------
let totalVisits = localStorage.getItem("totalVisits") || 0;
let crowdCount = localStorage.getItem("crowdCount") || 0;

let placeCount = JSON.parse(localStorage.getItem("placeCount")) || {
  "Hawa Mahal": 0,
  "City Palace": 0,
  "Jantar Mantar": 0
};

let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

// --------- TOURIST VISIT ----------
function recordVisit() {
  let place = document.getElementById("place").value;
  let rating = document.getElementById("rating").value;
  let feedback = document.getElementById("feedback").value;

  totalVisits++;
  placeCount[place]++;

  if (feedback !== "") {
    feedbacks.push(place + " (" + rating + "⭐): " + feedback);
  }

  saveData();
  document.getElementById("msg").innerText = "✅ Visit Recorded";
}

// --------- QR SCAN ----------
function simulateQRScan() {
  crowdCount++;
  saveData();
  updateCrowdUI();
  alert("QR Scanned Successfully");
}

// --------- SAVE DATA ----------
function saveData() {
  localStorage.setItem("totalVisits", totalVisits);
  localStorage.setItem("crowdCount", crowdCount);
  localStorage.setItem("placeCount", JSON.stringify(placeCount));
  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
}

// --------- UPDATE UI ----------
function updateCrowdUI() {
  let crowd = document.getElementById("crowdCount");
  if (crowd) {
    crowd.innerText = crowdCount + " people";
  }
}

function updateAdminUI() {
  if (document.getElementById("totalVisits")) {
    document.getElementById("totalVisits").innerText = totalVisits;
    document.getElementById("hmCount").innerText = placeCount["Hawa Mahal"];
    document.getElementById("cpCount").innerText = placeCount["City Palace"];
    document.getElementById("jmCount").innerText = placeCount["Jantar Mantar"];

    let list = document.getElementById("feedbackList");
    list.innerHTML = "";
    feedbacks.slice(-5).forEach(f => {
      let li = document.createElement("li");
      li.innerText = f;
      list.appendChild(li);
    });
  }
}

// --------- AUTO LOAD ----------
document.addEventListener("DOMContentLoaded", () => {
  updateCrowdUI();
  updateAdminUI();
});

