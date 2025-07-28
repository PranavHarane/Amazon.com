let businesses = document.querySelectorAll(".business");
let underlines = document.querySelectorAll(".underline");

businesses.forEach((business) => {
    business.addEventListener("mouseenter" , (e) => {
        business.style.textDecoration = "underline";
        business.style.textDecorationThickness = "1px";
    });
    business.addEventListener("mouseleave" , (e) => {
        business.style.textDecoration = "none";
    });
});

underlines.forEach((underline) => {
    underline.addEventListener("mouseenter" , (e) => {
        underline.style.textDecoration = "underline";
        underline.style.textDecorationThickness = "1px";
    });
    underline.addEventListener("mouseleave" , (e) => {
        underline.style.textDecoration = "none";
    });
});