function converte(){
    alert("chamou a funcao...");
    let valorbrl = document.getElementById("valorbrl").value;
    let valorusd = valorbrl / 5.46;
    document.getElementById("valorusd").innerHTML = "US$" +valorus.toFixed(2);
}