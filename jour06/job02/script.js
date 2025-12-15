// Redirection du lien Accueil
$('#accueil-link').on('click', function(e) {
	e.preventDefault();
	window.location.href = 'https://laplateforme.io';
});

// Modale Papillon
$('#btn-papillon').on('click', function(e) {
	e.preventDefault();
	var modal = new bootstrap.Modal(document.getElementById('modalPapillon'));
	modal.show();
});

// Citations Blade Runner (hors 2049)
const bladeRunnerQuotes = [
	"J'ai vu des choses que vous, humains, ne pourriez pas croire...",
	"Tous ces moments se perdront dans l'oubli, comme des larmes dans la pluie.",
	"C'est dommage qu'elle ne vivra pas ! Mais après tout, qui vit ?",
	"J'ai fait des choses discutables.",
	"La lumière qui brûle deux fois plus fort brûle deux fois moins longtemps."
];
$('#btn-rebooter').on('click', function(e) {
	e.preventDefault();
	const idx = Math.floor(Math.random() * bladeRunnerQuotes.length);
	$('#jumbotron-title').text('Blade Runner');
	$('#jumbotron-text').text(bladeRunnerQuotes[idx]);
	$('#jumbotron-extra').text('');
});

// Pagination modifie le contenu du jumbotron
$('#jumbotron-pagination .page-link').on('click', function(e) {
	e.preventDefault();
	const page = $(this).text();
	if(page === '1') {
		$('#jumbotron-title').text('Bonjour, monde!');
		$('#jumbotron-text').html("Il existe plusieurs visions du terme :<br> le monde est la matière, l'espace et les phénomènes qui nous sont accessibles par les sens, l'expérience ou la raison. Le sens le plus courant désigne notre planète, la Terre, avec ses habitants et son environnement plus ou moins naturel.");
		$('#jumbotron-extra').text('Le sens étendu désigne l\'univers dans son ensemble.');
	} else if(page === '2') {
		$('#jumbotron-title').text('Page 2');
		$('#jumbotron-text').text('Contenu personnalisé pour la page 2.');
		$('#jumbotron-extra').text('');
	} else if(page === '3') {
		$('#jumbotron-title').text('Page 3');
		$('#jumbotron-text').text('Contenu personnalisé pour la page 3.');
		$('#jumbotron-extra').text('');
	}
});

// List-group active
$('#list-group-right .list-group-item').on('click', function(e) {
	if($(this).hasClass('disabled')) return;
	$('#list-group-right .list-group-item').removeClass('active');
	$(this).addClass('active');
});

// Progress bar boutons
$('#btn-progress-left').on('click', function() {
	let val = parseInt($('#main-progress-bar').attr('aria-valuenow'));
	val = Math.max(0, val - 10);
	$('#main-progress-bar').css('width', val + '%').attr('aria-valuenow', val).text(val + '%');
});
$('#btn-progress-right').on('click', function() {
	let val = parseInt($('#main-progress-bar').attr('aria-valuenow'));
	val = Math.min(100, val + 10);
	$('#main-progress-bar').css('width', val + '%').attr('aria-valuenow', val).text(val + '%');
});

// Séquence D, G, C pour modale récap
let keySeq = [];
$(document).on('keydown', function(e) {
	const key = e.key.toUpperCase();
	if(['D','G','C'].includes(key)) {
		keySeq.push(key);
		if(keySeq.length > 3) keySeq.shift();
		if(keySeq.join('') === 'DGC') {
			// Récupérer les champs du formulaire
			const recap = `
				<ul>
					<li>Login : ${$('#inputLogin').val()}</li>
					<li>Mot de passe : ${$('#inputMotDePasse').val()}</li>
					<li>DogeCoin : ${$('#inputDogeCoin').val()}</li>
					<li>URL : ${$('#inputURL').val()}</li>
					<li>Email : ${$('#exampleInputEmail1').val()}</li>
					<li>Password : ${$('#exampleInputPassword1').val()}</li>
					<li>Check me out : ${$('#exampleCheck1').is(':checked') ? 'Oui' : 'Non'}</li>
				</ul>
			`;
			$('#form-recap-content').html(recap);
			var modal = new bootstrap.Modal(document.getElementById('modalFormRecap'));
			modal.show();
			keySeq = [];
		}
	} else {
		keySeq = [];
	}
});

// Validation du formulaire : changer couleur spinner si email et password non vides
$('#main-form').on('submit', function(e) {
	e.preventDefault();
	const email = $('#exampleInputEmail1').val();
	const pwd = $('#exampleInputPassword1').val();
	if(email && pwd) {
		const colors = ['primary','secondary','success','danger','warning','info','dark'];
		const color = colors[Math.floor(Math.random()*colors.length)];
		$('#main-spinner').removeClass('text-primary text-secondary text-success text-danger text-warning text-info text-dark')
			.addClass('text-' + color);
	}
});
