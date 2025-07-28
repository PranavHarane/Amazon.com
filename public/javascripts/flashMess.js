let messages = document.querySelectorAll(".flash");

setTimeout(() => {
    messages.forEach((mess) => {
        mess.style.display = "none";
    })
} , 3000);