function calculerIMC() {
    const poids = document.getElementById('poids').value;
    const tailleCm = document.getElementById('taille').value;
    const resultDiv = document.getElementById('resultat');

    if (poids > 0 && tailleCm > 0) {
        const tailleM = tailleCm / 100;
        const imc = (poids / (tailleM * tailleM)).toFixed(2);
        
        document.getElementById('imc-valeur').innerText = "Votre IMC est : " + imc;
        
        let statut = "";
        let conseil = "";

        if (imc < 18.5) {
            statut = "Insuffisance pondérale";
             message = "Consommer beaucoup plus de protéines";
        } else if (imc < 25) {
            statut = "Poids normal";
             message = "Continuez à surveiller votre alimentation";
        } else if (imc < 30) {
            statut = "Surpoids";
             message = "Réduisez votre consommation de protéines";
        } else if (imc < 35) {
            statut = "Obésité modérée";
            message = "Oulala, il est temps de vous prendre en main : Arrêtez le poulet et la mayo et beaucoup de sports";
        } else {
            statut = "Obésité sévère";
            message = "Oh, il est temps de suivre votre état de santé : régime et beaucoup de sports";
        }
        document.getElementById('imc-statut').innerText = statut;
        document.getElementById('imc-conseil').innerText = message;
        resultDiv.style.display = "block";
    } else {
        alert("Veuillez entrer des valeurs valides.");
    }
}
