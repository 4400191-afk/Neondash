document.getElementById("btnDescarga").addEventListener("click", function () {

    const enlace = document.createElement("a");

    enlace.href = "https://github.com/4400191-afk/proyecto-intermodular/blob/main/main.py";
    enlace.download = "https://github.com/4400191-afk/proyecto-intermodular/blob/main/main.py";

    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);

});
