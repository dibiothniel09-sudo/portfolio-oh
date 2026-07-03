function convertir() {
    let nombre = parseInt(document.querySelector("#numberInput").value);
    let resultat = document.querySelector("#resultat");

    if (isNaN(nombre)) {
        resultat.innerText = "Veuillez entrer un nombre";
        return;
    }

    if (nombre === 0) {
        resultat.innerText = "zéro";
        return;
    }

    const unites = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"];
    const onzeALeiz = ["dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
    const dizaines = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante-dix", "quatre-vingt", "quatre-vingt-dix"];

    function enLettres(num) {
        if (num === 0) return "";


        if (num < 10) {
            return unites[num];
        }
        
    
        if (num < 20) {
            return onzeALeiz[num - 10];
        }

        if (num < 100) {
            let diz = Math.floor(num / 10);
            let reste = num % 10;
            
    
            if (diz === 7 || diz === 9) {
                let liaison = (reste === 1 && diz === 7) ? " et " : "-";
                return dizaines[diz - 1] + liaison + onzeALeiz[reste];
            } else {
                let liaison = (reste === 1) ? " et " : (reste > 0 ? "-" : "");
                return dizaines[diz] + liaison + unites[reste];
            }
        }
        if (num < 1000) {
            let centaine = Math.floor(num / 100);
            let reste = num % 100;
            let prefixe = centaine > 1 ? unites[centaine] + " cent" : "cent";
            
            if (centaine > 1 && reste === 0) prefixe += "s";
            
            return prefixe + (reste > 0 ? " " + enLettres(reste) : "");
        }
        
        if (num < 1000000) {
            let mille = Math.floor(num / 1000);
            let reste = num % 1000;
            let prefixe = mille > 1 ? enLettres(mille) + " mille" : "mille";
            
            return prefixe + (reste > 0 ? " " + enLettres(reste) : "");
        }
        
        if (num < 1000000000) {
            let million = Math.floor(num / 1000000);
            let reste = num % 1000000;
            let prefixe = million > 1 ? enLettres(million) + " millions" : "un million";
            
            return prefixe + (reste > 0 ? " " + enLettres(reste) : "");
        }

        let milliard = Math.floor(num / 1000000000);
        let reste = num % 1000000000;
        let prefixe = milliard > 1 ? enLettres(milliard) + " milliards" : "un milliard";
        
        return prefixe + (reste > 0 ? " " + enLettres(reste) : "");
    }
    resultat.innerText = enLettres(nombre).trim();
}