document.querySelector("#poll-form-1").addEventListener("submit", function (e) {
    e.preventDefault();

    document.querySelector("#poll-form-1").style.display = "none";
    document.querySelector("#poll-form-2").style.display = "block";
});

// Nút "New vote"
document.querySelector("#poll-form-2 .btn-primary").addEventListener("click", function () {
    document.querySelector("#poll-form-2").style.display = "none";
    document.querySelector("#poll-form-1").style.display = "block";
});

// Nút "View results"
document.querySelector("#poll-form-2 .btn-outline").addEventListener("click", function () {
    document.querySelector("#poll-form-2").style.display = "none";
    document.querySelector("#poll-form-3").style.display = "block";
});

// Nút "New Vote"
document.querySelector("#poll-form-3 #new-vote").addEventListener("click", function () {
    document.querySelector("#poll-form-3").style.display = "none";
    document.querySelector("#poll-form-1").style.display = "block";
});


document.querySelectorAll("#poll-form-3 .option").forEach(option => {
    const percentSpan = option.querySelector(".percent");
    if (percentSpan) {
        let percent = parseInt(percentSpan.textContent);
        option.style.setProperty("--progress", percent + "%");
        option.style.setProperty("--progress-color", "#FF6F20");
        option.style.setProperty("--progress-opacity", "0.2");
    }
});