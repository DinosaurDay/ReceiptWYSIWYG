var editeur = document.getElementById("editeur"),
	btnDel = document.getElementById("btn-del");

// btnBold.addEventListener("click", function () {
// 	// if (document.getSelection) 
// 	var sel = document.getSelection();//contenu selectionné
// 	var val = $('#editeur').val();//contenu du textarea

// 	// if (document.selection) 
// 	// sel = document.selection.createRange().text;
// 	console.log("<BOLD>" + sel + "</BOLD>");
// 	editeur.value = "<BOLD>" + sel + "</BOLD>";
// 	// editeur.value=(val + '  ' + '<BOLD>' + sel + '</BOLD>');
// 	// $("#editeur").replaceSelectedText("<BOLD>" + sel + "</BOLD>");
// 	return false;
// });

//To recup the text highlited by user
function getSelectedText() {
	var len = $("#editeur").val().length;
	var start = $("#editeur")[0].selectionStart;
	var end = $("#editeur")[0].selectionEnd;
	var sel = $("#editeur").val().substring(start, end);
	if (len <= 0) {
		return false;
	}
	return sel
}

//To right beacons around selected text
function toRightBeacon(balise) {
	var tmpVal = getSelectedText();
	if (tmpVal) {
		$("#editeur").val($("#editeur").val().replace(tmpVal, '<' + balise + '>' + tmpVal + '</' + balise + '>'));
	}
}

//To erase selected text
btnDel.addEventListener("click", function () {
	var tmpVal = getSelectedText();
	if (tmpVal) {
		$("#editeur").val($("#editeur").val().replace(tmpVal, ''));
	}
});

//To erase the whole textarea
btnDel.addEventListener("dblclick", function () {
	editeur.value = "";
});

var tooltipTimeout;

$("#btn-bold").hover(function () { tooltipTimeout = setTimeout(showTooltipBold, 1000); },
	hideTooltip);

function showTooltipBold() {
	var tooltip = $("<div id='info-container' class='info-container'><br>Texte en gras</div>");
	tooltip.appendTo($("#btn-bold"));
}

$("#btn-cb").hover(function () {
	tooltipTimeout = setTimeout(showTooltipCB, 1000);
},
	hideTooltip);

function showTooltipCB() {
	var tooltip = $("<div id='info-container' class='info-container'><br>Texte centré avec double hauteur</div>");
	tooltip.appendTo($("#btn-cb"));
}

$("#btn-c").hover(function () {
	tooltipTimeout = setTimeout(showTooltipC, 1000);
},
	hideTooltip);

function showTooltipC() {
	var tooltip = $("<div id='info-container' class='info-container'><br>Texte centré</div>");
	tooltip.appendTo($("#btn-c"));
}

$("#btn-l").hover(function () {
	tooltipTimeout = setTimeout(showTooltipL, 1000);
},
	hideTooltip);

function showTooltipL() {
	var tooltip = $("<div id='info-container' class='info-container'><br>Double hauteur</div>");
	tooltip.appendTo($("#btn-l"));
}

$("#btn-w").hover(function () {
	tooltipTimeout = setTimeout(showTooltipW, 1000);
},
	hideTooltip);

function showTooltipW() {
	var tooltip = $("<div id='info-container' class='info-container'><br>Double largeur</div>");
	tooltip.appendTo($("#btn-w"));
}

$("#btn-img").hover(function () {
	tooltipTimeout = setTimeout(showTooltipIMG, 1000);
},
	hideTooltip);

function showTooltipIMG() {
	var tooltip = $("<div id='info-container' class='info-container'><br>Insertion images JPG, GIF, PNG</div>");
	tooltip.appendTo($("#btn-img"));
}

$("#btn-qr").hover(function () {
	tooltipTimeout = setTimeout(showTooltipQR, 1000);
},
	hideTooltip);

function showTooltipQR() {
	var tooltip = $("<div id='info-container' class='info-container'><br>Insertion QR Code</div>");
	tooltip.appendTo($("#btn-qr"));
}

$("#btn-ean").hover(function () {
	tooltipTimeout = setTimeout(showTooltipEAN, 1000);
},
	hideTooltip);

function showTooltipEAN() {
	var tooltip = $("<div id='info-container' class='info-container'><br>Insertion code à barre EAN13</div>");
	tooltip.appendTo($("#btn-ean"));
}

$("#btn-del").hover(function () {
	tooltipTimeout = setTimeout(showTooltipDEL, 1000);
},
	hideTooltip);

function showTooltipDEL() {
	var tooltip = $("<div id='info-container' class='info-container'>Clique : suppression séléction DblClique : suppression complète</div>");
	tooltip.appendTo($("#btn-del"));
}

function hideTooltip() {
	clearTimeout(tooltipTimeout);
	$("#info-container").fadeOut().remove();
}