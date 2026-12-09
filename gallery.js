var defaultText = "Survolez ou sélectionnez une image ci-dessous.";

// Affiche l'image survolée (souris) ou sélectionnée (clavier)
function upDate(previewPic) {
  console.log("Événement déclenché : mouseover / focus");
  console.log("alt : " + previewPic.alt + " | src : " + previewPic.src);
  document.getElementById("caption").innerHTML = previewPic.alt;
  document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
}

// Revient à l'état initial quand la souris sort ou que l'image perd le focus
function unDo() {
  console.log("Événement déclenché : mouseleave / blur");
  document.getElementById("caption").innerHTML = defaultText;
  document.getElementById("image").style.backgroundImage = "";
}

// Appelée au chargement de la page : ajoute tabindex à chaque image
function addTabFocus() {
  console.log("Événement onload déclenché : ajout des attributs tabindex");
  var images = document.querySelectorAll(".preview");
  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
