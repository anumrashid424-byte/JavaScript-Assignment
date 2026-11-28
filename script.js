// Counter App

let count = 0;

const countDisplay = document.getElementById("count");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

function updateCounter() {
    countDisplay.textContent = count;
}

incrementBtn.addEventListener("click", function () {
    count++;
    updateCounter();
});

decrementBtn.addEventListener("click", function () {
    count--;
    updateCounter();
});

resetBtn.addEventListener("click", function () {
    count = 0;
    updateCounter();
});


// Fetch Local JSON Data

const loadLocalBtn = document.getElementById("loadLocal");
const localData = document.getElementById("localData");

loadLocalBtn.addEventListener("click", function () {

    fetch("data.json")
        .then(response => response.json())
        .then(data => {

            localData.innerHTML = "";

            data.forEach(student => {

                localData.innerHTML += `
                    <p>
                        <strong>ID:</strong> ${student.id}
                        <br>
                        <strong>Name:</strong> ${student.name}
                        <br>
                        <strong>Course:</strong> ${student.course}
                        <br>
                        <strong>Status:</strong> ${student.status}
                    </p>
                `;

            });

        });

});


// Fetch JSONPlaceholder API Data

const loadAPIBtn = document.getElementById("loadAPI");
const apiData = document.getElementById("apiData");

loadAPIBtn.addEventListener("click", function () {

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(users => {

            apiData.innerHTML = "";

            users.slice(0,5).forEach(user => {

                apiData.innerHTML += `
                    <p>
                        <strong>Name:</strong> ${user.name}
                        <br>
                        <strong>Email:</strong> ${user.email}
                    </p>
                `;

            });

        });

});