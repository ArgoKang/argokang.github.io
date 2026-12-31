/*
	V-High site localization.

	- Short UI strings: elements with data-i18n="key" get their innerHTML from STRINGS.
	  data-i18n-placeholder / data-i18n-alt / data-i18n-content set that attribute instead.
	- Long documents (legal pages): each language lives in its own
	  <div data-lang-block lang="xx"> and only the current one is shown.
	- Language priority: ?lang= in the URL > saved choice > browser language > English.

	To add a language: add it to LANGS, add a STRINGS entry, and add
	data-lang-block sections to the pages under pages/.
*/

(function() {

	var LANGS = [
		{ code: 'en',    label: 'English' },
		{ code: 'ko',    label: '한국어' },
		{ code: 'pt-BR', label: 'Português (BR)' }
	];

	var DEFAULT_LANG = 'en';
	var STORAGE_KEY = 'vhigh-lang';

	var STRINGS = {

		'en': {
			'meta.title.home': 'V-High - Mobile Game Studio',
			'meta.title.tos': 'Terms of Service - V-High',
			'meta.title.privacy': 'Privacy Policy - V-High',
			'meta.title.deletion': 'Account Deletion Request - V-High',
			'meta.description': 'V-High is a mobile game studio. Our first game, Archmage Lugh: beat every boss, absorb it, and lead it in your legion.',

			'lang.label': 'Language',

			'nav.home': 'Home',
			'nav.games': 'Games',
			'nav.about': 'About',
			'nav.contact': 'Contact',
			'nav.tos': 'Terms',
			'nav.privacy': 'Privacy',
			'nav.deletion': 'Account Deletion',

			'games.title': 'Games',
			'games.iconAlt': 'Archmage Lugh app icon',
			'games.comingSoon': 'Coming Soon',
			'games.discord': 'Join our Discord',
			'games.platforms': 'Android &middot; iOS',
			'games.nowBuilding': 'Now building',

			'hero.scroll': 'Scroll',
			'hero.chip': 'Archmage Lugh &mdash; Coming Soon',
			'nav.menu': 'Menu',
			'footer.rights': 'All rights reserved.',
			'games.lugh1.title': 'Archmage Lugh',
			'games.lugh1.text': 'The legendary archmage who absorbs it all.',
			'games.lugh2.title': 'Beat it. Absorb it. Command it.',
			'games.lugh2.text': 'Every boss leaves something behind. Its body becomes a minion. Its weapon becomes your gear. Its power becomes an Archmagic.',
			'games.lugh3.title': 'One choice. Triple the growth.',
			'games.lugh3.text': 'One card adds an ally. One Archmagic transforms a legion all your own!',
			'games.clips.title': 'See it in action.',
			'games.clip.absorb': 'Absorb the dragon',
			'games.clip.sweep': 'Never alone',
			'games.clip.boss': 'Boss after boss',
			'games.clip.play': 'Play video',
			'games.clip.pause': 'Pause video',

			'about.title': 'About',
			'about.text': 'We make games you can start in a second and think about all day. Bright on the outside. Deep on the inside.',
			'about.f1.title': 'Easy to start. Endless to master.',
			'about.f1.text': 'One thumb is all it takes. The deeper you go, the more there is to discover.',
			'about.f2.title': 'Cute. With swagger.',
			'about.f2.text': 'Adorable at first glance. Commanding up close. Every character is styled down to the last detail.',
			'about.f3.title': 'Big moments. Every run.',
			'about.f3.text': 'Thousands of enemies. A legion that fights back. No two runs play out the same.',
			'about.f4.title': 'Your build. Your story.',
			'about.f4.text': 'Choices that matter. Combos you discover yourself. You win because you made it work.',
			'about.f5.title': 'Collect. Grow. Repeat.',
			'about.f5.text': 'A collection that keeps growing. Toys for grown-ups, made to come back to every day.',
			'about.f6.title': 'Made for your phone.',
			'about.f6.text': 'Quick sessions. Light download. Smooth play. All you need is a spare minute.',
			// About cards: monster name and the line it says when absorbed (from the game's string tables).
			'about.f1.monster': 'Knight Commander',
			'about.f1.quote': 'Your path is mine to clear.',
			'about.f2.monster': 'King Slime',
			'about.f2.quote': 'Glorp glorp~!',
			'about.f3.monster': 'Gorilla Bot',
			'about.f3.quote': 'THOOM! THOOM! THOOM!',
			'about.f4.monster': 'Hammer Monarch',
			'about.f4.quote': 'I\'m the god of smiths. What weapon do you need?',
			'about.f5.monster': 'Frost Monarch',
			'about.f5.quote': 'Climb on my back. I\'ll take you anywhere.',
			'about.f6.monster': 'Beat Buster',
			'about.f6.quote': 'Untz, untz, boom-boom!',
			'about.cta': 'Say Hello',

			// Career — section is hidden for now (index.html), strings kept for later.
			'nav.career': 'Career',
			'contact.info.careers': 'Careers',
			'career.title': 'Career',
			'career.text': 'Great games are made by people who can\'t stop playing them. If that\'s you, let\'s talk.',
			'career.f1.title': 'Engineers',
			'career.f1.text': 'Put thousands of units on a phone screen. Then make it feel effortless.',
			'career.f2.title': 'Artists &amp; Designers',
			'career.f2.text': 'Draw characters people fall for at first sight.',
			'career.f3.title': 'Team Players',
			'career.f3.text': 'Small team. Big ownership. Your ideas ship.',
			'career.f4.title': 'Curious Minds',
			'career.f4.text': 'Question everything. Prototype fast. Keep what\'s fun.',
			'career.cta': 'Send Us Your Work',
			'career.stamp': 'Join the legion',


			'contact.title': 'Contact',
			'contact.text': 'Questions or ideas? We’d love to hear from you.',
			'contact.name': 'Name',
			'contact.email': 'Email',
			'contact.message': 'Message',
			'contact.send': 'Send Message',
			'contact.note': 'Clicking the button opens your email app with this message addressed to help@v-high.com.',
			'contact.err.required': 'Please fill in your name, email and message.',
			'contact.err.email': 'Please check your email address.',
			'contact.info.email': 'Email',
			'contact.info.discord': 'Discord',

			'footer.tos': 'Terms of Service',
			'footer.privacy': 'Privacy Policy',
			'footer.probability': 'Archmage Lugh Probability Info',
			'meta.title.probability': 'Archmage Lugh Probability Info - V-High',
			'footer.deletion': 'Account Deletion Request'
		},

		'ko': {
			'meta.title.home': 'V-High - 모바일 게임 스튜디오',
			'meta.title.tos': '이용약관 - V-High',
			'meta.title.privacy': '개인정보처리방침 - V-High',
			'meta.title.deletion': '계정 삭제 요청 - V-High',
			'meta.description': 'V-High는 모바일 게임 스튜디오입니다. 첫 작품 대마법사 루 — 쓰러뜨린 보스를 흡수해 나의 군단으로.',

			'lang.label': '언어',

			'nav.home': '홈',
			'nav.games': '게임',
			'nav.about': '소개',
			'nav.contact': '문의',
			'nav.tos': '이용약관',
			'nav.privacy': '개인정보',
			'nav.deletion': '계정 삭제',

			'games.title': '게임',
			'games.iconAlt': 'Archmage Lugh 앱 아이콘',
			'games.comingSoon': '출시 예정',
			'games.discord': '디스코드 참여하기',
			'games.platforms': 'Android &middot; iOS',
			'games.nowBuilding': '제작 중',

			'hero.scroll': '스크롤',
			'hero.chip': '대마법사 루 &mdash; 출시 예정',
			'nav.menu': '메뉴',
			'footer.rights': 'All rights reserved.',
			'games.lugh1.title': '대마법사 루',
			'games.lugh1.text': '모든 것을 흡수하는 전설의 대마법사.',
			'games.lugh2.title': '쓰러뜨리고. 흡수하고. 거느린다.',
			'games.lugh2.text': '보스는 모든 것을 남긴다. 본체는 하수인으로. 무기는 나의 장비로. 힘은 대마법으로.',
			'games.lugh3.title': '한 번의 선택, 세 배의 성장.',
			'games.lugh3.text': '카드 한 장에 아군이 늘고, 대마법 한 장에 바뀌는 나만의 군단!',
			'games.clips.title': '전투 미리 보기',
			'games.clip.absorb': '빙룡을 흡수하다',
			'games.clip.sweep': '혼자가 아니다',
			'games.clip.boss': '보스, 또 보스',
			'games.clip.play': '영상 재생',
			'games.clip.pause': '영상 일시정지',

			'about.title': '소개',
			'about.text': '1초 만에 시작해서, 하루 종일 생각나는 게임을 만듭니다. 겉은 밝고 경쾌하게. 속은 깊고 단단하게.',
			'about.f1.title': '시작은 쉽게. 깊이는 끝없이.',
			'about.f1.text': '엄지 하나면 충분합니다. 오를수록 새로운 조합이 열립니다.',
			'about.f2.title': '귀엽게. 하지만 멋지게.',
			'about.f2.text': '한눈에 끌리는 귀여움, 눈을 뗄 수 없는 카리스마. 작은 캐릭터 하나에도 맵시를 담았습니다.',
			'about.f3.title': '매 판이 하이라이트.',
			'about.f3.text': '몰려오는 수천의 적, 맞서는 나의 군단. 같은 판은 두 번 오지 않습니다.',
			'about.f4.title': '나만의 빌드. 나만의 이야기.',
			'about.f4.text': '의미 있는 선택, 직접 찾아낸 조합. 운이 좋아서가 아니라, 내가 잘 짜서 이깁니다.',
			'about.f5.title': '모으고. 키우고. 또 모으고.',
			'about.f5.text': '끝없이 늘어나는 컬렉션. 매일 돌아오고 싶은, 어른들을 위한 장난감.',
			'about.f6.title': '손안에서 완성되는 게임.',
			'about.f6.text': '짧은 한 판, 가벼운 용량, 부드러운 플레이. 잠깐의 틈이면 충분합니다.',
			// About cards: monster name and the line it says when absorbed (from the game's string tables).
			'about.f1.monster': '기사단장',
			'about.f1.quote': '앞길은 제가 열겠습니다.',
			'about.f2.monster': '킹 슬라임',
			'about.f2.quote': '꿀렁꿀렁~!',
			'about.f3.monster': '고릴라 봇',
			'about.f3.quote': '쿵! 쿵! 쿵!',
			'about.f4.monster': '망치 군주',
			'about.f4.quote': '나는 대장장이의 신. 어떤 무기가 필요하지?',
			'about.f5.monster': '서리 군주',
			'about.f5.quote': '내 등에 올라라. 어디든 데려다주마.',
			'about.f6.monster': '비트버스터',
			'about.f6.quote': '둠칫, 둠칫, 둥둥!',
			'about.cta': '연락하기',

			// Career — section is hidden for now (index.html), strings kept for later.
			'nav.career': '채용',
			'contact.info.careers': '채용',
			'career.title': '채용',
			'career.text': '좋은 게임은, 그 게임을 멈추지 못하는 사람들이 만듭니다. 당신이 그렇다면, 이야기 나눠요.',
			'career.f1.title': '엔지니어',
			'career.f1.text': '휴대폰 화면 위의 수천 개 유닛. 그리고 그걸 아무렇지 않게 느껴지게.',
			'career.f2.title': '아티스트 &amp; 디자이너',
			'career.f2.text': '첫눈에 반하는 캐릭터를 그려 주세요.',
			'career.f3.title': '팀 플레이어',
			'career.f3.text': '작은 팀, 큰 권한. 당신의 아이디어가 그대로 게임이 됩니다.',
			'career.f4.title': '호기심 많은 사람',
			'career.f4.text': '모든 걸 의심하고, 빠르게 만들어 보고, 재밌는 것만 남깁니다.',
			'career.cta': '포트폴리오 보내기',
			'career.stamp': '군단원 모집 중',


			'contact.title': '문의',
			'contact.text': '궁금한 점이나 제안이 있다면 편하게 보내 주세요.',
			'contact.name': '이름',
			'contact.email': '이메일',
			'contact.message': '메시지',
			'contact.send': '메일 보내기',
			'contact.note': '버튼을 누르면 메일 앱이 열리고, 작성한 내용이 help@v-high.com 앞으로 채워집니다.',
			'contact.err.required': '이름, 이메일, 메시지를 모두 입력해 주세요.',
			'contact.err.email': '이메일 주소를 확인해 주세요.',
			'contact.info.email': '이메일',
			'contact.info.discord': '디스코드',

			'footer.tos': '이용약관',
			'footer.privacy': '개인정보처리방침',
			'footer.probability': '대마법사 루 확률 정보',
			'meta.title.probability': '대마법사 루 확률 정보 - V-High',
			'footer.deletion': '계정 삭제 요청'
		},

		'pt-BR': {
			'meta.title.home': 'V-High - Estúdio de Jogos Mobile',
			'meta.title.tos': 'Termos de Serviço - V-High',
			'meta.title.privacy': 'Política de Privacidade - V-High',
			'meta.title.deletion': 'Solicitação de Exclusão de Conta - V-High',
			'meta.description': 'A V-High é um estúdio de jogos mobile. Nosso primeiro jogo, Archmage Lugh: derrote cada chefe, absorva-o e comande-o na sua legião.',

			'lang.label': 'Idioma',

			'nav.home': 'Início',
			'nav.games': 'Jogos',
			'nav.about': 'Sobre',
			'nav.contact': 'Contato',
			'nav.tos': 'Termos',
			'nav.privacy': 'Privacidade',
			'nav.deletion': 'Exclusão de Conta',

			'games.title': 'Jogos',
			'games.iconAlt': 'Ícone do app Archmage Lugh',
			'games.comingSoon': 'Em breve',
			'games.discord': 'Entre no nosso Discord',
			'games.platforms': 'Android &middot; iOS',
			'games.nowBuilding': 'Em produção',

			'hero.scroll': 'Role',
			'hero.chip': 'Archmage Lugh &mdash; Em breve',
			'nav.menu': 'Menu',
			'footer.rights': 'Todos os direitos reservados.',
			'games.lugh1.title': 'Archmage Lugh',
			'games.lugh1.text': 'O lendário arquimago que absorve tudo.',
			'games.lugh2.title': 'Derrote. Absorva. Comande.',
			'games.lugh2.text': 'Todo chefe deixa algo para trás. O corpo vira lacaio. A arma vira seu equipamento. O poder vira Arquimagia.',
			'games.lugh3.title': 'Uma escolha. Crescimento triplo.',
			'games.lugh3.text': 'Uma carta traz um aliado. Uma Arquimagia transforma uma legião só sua!',
			'games.clips.title': 'Veja em ação.',
			'games.clip.absorb': 'Absorva o dragão',
			'games.clip.sweep': 'Nunca sozinho',
			'games.clip.boss': 'Chefe após chefe',
			'games.clip.play': 'Reproduzir vídeo',
			'games.clip.pause': 'Pausar vídeo',

			'about.title': 'Sobre',
			'about.text': 'Fazemos jogos que você começa em um segundo e não para de pensar o dia todo. Leves por fora. Profundos por dentro.',
			'about.f1.title': 'Fácil de começar. Infinito para dominar.',
			'about.f1.text': 'Um polegar basta. Quanto mais você avança, mais há para descobrir.',
			'about.f2.title': 'Fofo. E cheio de estilo.',
			'about.f2.text': 'Fofo à primeira vista. Carismático de perto. Cada personagem tem estilo até no último detalhe.',
			'about.f3.title': 'Grandes momentos. Toda partida.',
			'about.f3.text': 'Milhares de inimigos. Uma legião à altura. Nenhuma partida é igual.',
			'about.f4.title': 'Sua build. Sua história.',
			'about.f4.text': 'Escolhas que importam. Combos que você mesmo descobre. Você vence porque fez dar certo.',
			'about.f5.title': 'Colecione. Evolua. Repita.',
			'about.f5.text': 'Uma coleção que não para de crescer. Brinquedos para adultos, feitos para voltar todo dia.',
			'about.f6.title': 'Feito para o seu celular.',
			'about.f6.text': 'Partidas rápidas. Download leve. Jogo fluido. Basta um minutinho livre.',
			// About cards: monster name and the line it says when absorbed (from the game's string tables).
			'about.f1.monster': 'Cavaleiro-Comandante',
			'about.f1.quote': 'Seu caminho, eu abro.',
			'about.f2.monster': 'Rei Slime',
			'about.f2.quote': 'Blup blup~!',
			'about.f3.monster': 'Robô Gorila',
			'about.f3.quote': 'BAM! BAM! BAM!',
			'about.f4.monster': 'Monarca do Martelo',
			'about.f4.quote': 'Sou o deus dos ferreiros. De que arma precisa?',
			'about.f5.monster': 'Monarca do Gelo',
			'about.f5.quote': 'Suba no meu dorso. Levo você aonde quiser.',
			'about.f6.monster': 'Beat Buster',
			'about.f6.quote': 'Tum-tá, tum-tá, tum-tum!',
			'about.cta': 'Diga Oi',

			// Career — section is hidden for now (index.html), strings kept for later.
			'nav.career': 'Carreiras',
			'contact.info.careers': 'Carreiras',
			'career.title': 'Carreiras',
			'career.text': 'Grandes jogos são feitos por quem não consegue parar de jogá-los. Se é você, vamos conversar.',
			'career.f1.title': 'Engenharia',
			'career.f1.text': 'Milhares de unidades na tela do celular. E tudo parecendo fácil.',
			'career.f2.title': 'Artistas e Designers',
			'career.f2.text': 'Crie personagens que conquistam à primeira vista.',
			'career.f3.title': 'Espírito de Equipe',
			'career.f3.text': 'Time pequeno. Muita autonomia. Suas ideias viram jogo.',
			'career.f4.title': 'Mentes Curiosas',
			'career.f4.text': 'Questione tudo. Prototipe rápido. Fique com o que é divertido.',
			'career.cta': 'Envie seu Portfólio',
			'career.stamp': 'Junte-se à legião',


			'contact.title': 'Contato',
			'contact.text': 'Tem dúvidas ou sugestões? Fale com a gente.',
			'contact.name': 'Nome',
			'contact.email': 'E-mail',
			'contact.message': 'Mensagem',
			'contact.send': 'Enviar mensagem',
			'contact.note': 'Ao clicar no botão, seu app de e-mail será aberto com a mensagem pronta para help@v-high.com.',
			'contact.err.required': 'Preencha seu nome, e-mail e mensagem.',
			'contact.err.email': 'Verifique seu endereço de e-mail.',
			'contact.info.email': 'E-mail',
			'contact.info.discord': 'Discord',

			'footer.tos': 'Termos de Serviço',
			'footer.privacy': 'Política de Privacidade',
			'footer.probability': 'Probabilidades de Archmage Lugh',
			'meta.title.probability': 'Probabilidades de Archmage Lugh - V-High',
			'footer.deletion': 'Solicitação de Exclusão de Conta'
		}

	};

	function isSupported(code) {
		for (var i = 0; i < LANGS.length; i++)
			if (LANGS[i].code === code)
				return true;
		return false;
	}

	// Maps any browser/URL language tag (e.g. "ko-KR", "pt", "pt-PT") to a supported code.
	function normalize(tag) {
		if (!tag)
			return null;
		tag = String(tag).toLowerCase();
		if (tag.indexOf('ko') === 0) return 'ko';
		if (tag.indexOf('pt') === 0) return 'pt-BR';
		if (tag.indexOf('en') === 0) return 'en';
		return null;
	}

	function readSaved() {
		try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
	}

	function save(code) {
		try { localStorage.setItem(STORAGE_KEY, code); } catch (e) {}
	}

	function detect() {
		var match = /[?&]lang=([^&#]+)/.exec(window.location.search);
		var fromUrl = match && normalize(decodeURIComponent(match[1]));
		if (fromUrl)
			return fromUrl;

		var saved = readSaved();
		if (saved && isSupported(saved))
			return saved;

		var browserLangs = navigator.languages || [navigator.language];
		for (var i = 0; i < browserLangs.length; i++) {
			var code = normalize(browserLangs[i]);
			if (code)
				return code;
		}

		return DEFAULT_LANG;
	}

	var current = DEFAULT_LANG;

	function t(key) {
		var table = STRINGS[current] || STRINGS[DEFAULT_LANG];
		if (key in table)
			return table[key];
		return STRINGS[DEFAULT_LANG][key] || key;
	}

	function applyAttr(attr) {
		var nodes = document.querySelectorAll('[data-i18n-' + attr + ']');
		for (var i = 0; i < nodes.length; i++)
			nodes[i].setAttribute(attr, t(nodes[i].getAttribute('data-i18n-' + attr)));
	}

	function apply(code) {
		current = isSupported(code) ? code : DEFAULT_LANG;
		document.documentElement.setAttribute('lang', current);

		var nodes = document.querySelectorAll('[data-i18n]');
		for (var i = 0; i < nodes.length; i++)
			nodes[i].innerHTML = t(nodes[i].getAttribute('data-i18n'));

		applyAttr('placeholder');
		applyAttr('alt');
		applyAttr('content');
		applyAttr('aria-label');

		var blocks = document.querySelectorAll('[data-lang-block]');
		for (var j = 0; j < blocks.length; j++)
			blocks[j].hidden = (blocks[j].getAttribute('lang') !== current);

		var select = document.getElementById('lang-select');
		if (select)
			select.value = current;

		document.dispatchEvent(new CustomEvent('i18n:change'));
	}

	function buildSelector() {
		var slot = document.getElementById('lang-slot');
		if (!slot)
			return;

		var wrap = document.createElement('label');
		wrap.className = 'lang-switch';
		wrap.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9s1.3-6.4 3.8-9z"/></svg>';

		var select = document.createElement('select');
		select.id = 'lang-select';
		select.setAttribute('data-i18n-aria-label', 'lang.label');

		for (var i = 0; i < LANGS.length; i++) {
			var option = document.createElement('option');
			option.value = LANGS[i].code;
			option.textContent = LANGS[i].label;
			select.appendChild(option);
		}

		select.addEventListener('change', function() {
			save(select.value);
			apply(select.value);
		});

		wrap.appendChild(select);
		slot.appendChild(wrap);
	}

	window.I18N = {
		t: t,
		current: function() { return current; }
	};

	buildSelector();
	apply(detect());

})();
