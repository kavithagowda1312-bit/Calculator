const display = document.getElementById("display");

document.querySelectorAll(".calculator button").forEach(button => {
    button.addEventListener("click", function () {
        let value = this.textContent;

        if (value === "C") {
            display.value = "";
        }
        else if (value === "=") {
            try {
                if (!/^[0-9+\-*/. ]+$/.test(display.value)) {
                    throw new Error("Invalid");
                }
                display.value = Function(
                    '"use strict"; return (' + display.value + ')'
                )();
            }
            catch {
                display.value = "Error";
            }
        }
        else {
            display.value += value;
        }
    });
});