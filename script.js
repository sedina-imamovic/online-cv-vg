const button = document.getElementById(
    "scrollButton"
);

button.addEventListener(
    "click",
    () => {

        document
            .getElementById("projects")
            .scrollIntoView({

                behavior: "smooth"

            });

    }
);