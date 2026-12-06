
// MENU PARA CELULARES

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

// FECHAR MENU AO CLICAR EM UM LINK

const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
    });
});

// DOWNLOADS

const downloadButtons = document.querySelectorAll(".download-btn");
const downloadMessage = document.getElementById("downloadMessage");

// Adicione aqui os links das versões publicadas.

const downloads = {
    PC: "",
    Android: ""
};

downloadButtons.forEach(button => {

    button.addEventListener("click", () => {

        const platform = button.dataset.platform;
        const downloadLink = downloads[platform];

        if (downloadLink) {

            window.location.href = downloadLink;

        } else {

            downloadMessage.textContent =
                `A versão ${platform} ainda não está disponível para download.`;

        }

    });

});
