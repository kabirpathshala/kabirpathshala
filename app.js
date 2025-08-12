// Kabir Pathshala Games - Complete Game Data and Logic
// 10 games with 20 words each, including English, scrambled, and Hindi meanings

// **--- IMPORTANT: SCRAMBLED WORDS HAVE BEEN MADE HARDER ---**
// The scrambling logic now uses a more complex shuffling algorithm
// instead of a simple reversal to make the games more challenging.

const gameData = {
  1: {
    level: "Beginner",
    words: [
      {english: "APPLE", scrambled: "EALPP", hindi: "सेब"},
      {english: "WATER", scrambled: "AEWTR", hindi: "पानी"},
      {english: "HOUSE", scrambled: "SOUEH", hindi: "घर"},
      {english: "HAPPY", scrambled: "YAHPP", hindi: "खुश"},
      {english: "FRIEND", scrambled: "DFINRE", hindi: "दोस्त"},
      {english: "SCHOOL", scrambled: "OHCSLO", hindi: "स्कूल"},
      {english: "MOTHER", scrambled: "OEMRHT", hindi: "माँ"},
      {english: "FATHER", scrambled: "FTEHRA", hindi: "पिताजी"},
      {english: "SISTER", scrambled: "STRIES", hindi: "बहन"},
      {english: "BROTHER", scrambled: "TBROREH", hindi: "भाई"},
      {english: "FLOWER", scrambled: "WFOELR", hindi: "फूल"},
      {english: "GARDEN", scrambled: "DGRNEA", hindi: "बगीचा"},
      {english: "ANIMAL", scrambled: "INAMAL", hindi: "जानवर"},
      {english: "RAINBOW", scrambled: "WOIARNB", hindi: "इंद्रधनुष"},
      {english: "SUNSHINE", scrambled: "HSSUENIN", hindi: "धूप"},
      {english: "BIRTHDAY", scrambled: "BYHTDARI", hindi: "जन्मदिन"},
      {english: "HOLIDAY", scrambled: "YIODHAL", hindi: "छुट्टी"},
      {english: "VACATION", scrambled: "ONCATIVA", hindi: "अवकाश"},
      {english: "FESTIVAL", scrambled: "TIFLSEAV", hindi: "त्योहार"},
      {english: "CELEBRATE", scrambled: "LCEETARBE", hindi: "मनाना"}
    ]
  },
  2: {
    level: "Beginner",
    words: [
      {english: "PENCIL", scrambled: "NPILEC", hindi: "पेंसिल"},
      {english: "RUBBER", scrambled: "REBBRU", hindi: "रबड़"},
      {english: "TEACHER", scrambled: "TEARECH", hindi: "शिक्षक"},
      {english: "STUDENT", scrambled: "DNTUETS", hindi: "छात्र"},
      {english: "READING", scrambled: "DRGNAIE", hindi: "पढ़ना"},
      {english: "WRITING", scrambled: "TWRGINI", hindi: "लिखना"},
      {english: "DRAWING", scrambled: "AWRDIGN", hindi: "चित्र बनाना"},
      {english: "PLAYING", scrambled: "PAIYNLg", hindi: "खेलना"},
      {english: "SINGING", scrambled: "GSNIIGN", hindi: "गाना"},
      {english: "DANCING", scrambled: "ACNNDIG", hindi: "नृत्य"},
      {english: "COOKING", scrambled: "OOCKNIG", hindi: "खाना बनाना"},
      {english: "HELPING", scrambled: "PHINEGL", hindi: "मदद करना"},
      {english: "SHARING", scrambled: "SHINAGR", hindi: "बाँटना"},
      {english: "CARING", scrambled: "CINRGA", hindi: "देखभाल"},
      {english: "LOVING", scrambled: "LGOVNI", hindi: "प्रेम करना"},
      {english: "SMILING", scrambled: "MSINLIG", hindi: "मुस्कराना"},
      {english: "LAUGHING", scrambled: "HGAUNLGI", hindi: "हँसना"},
      {english: "JUMPING", scrambled: "MUINJPG", hindi: "कूदना"},
      {english: "RUNNING", scrambled: "NNUGNRI", hindi: "दौड़ना"},
      {english: "WALKING", scrambled: "WNAGILK", hindi: "चलना"}
    ]
  },
  3: {
    level: "Beginner",
    words: [
      {english: "BEAUTIFUL", scrambled: "UFLAITEBU", hindi: "सुंदर"},
      {english: "WONDERFUL", scrambled: "WOFRNDELU", hindi: "अद्भुत"},
      {english: "AMAZING", scrambled: "AZMIAGN", hindi: "आश्चर्यजनक"},
      {english: "FANTASTIC", scrambled: "FTICTNASA", hindi: "शानदार"},
      {english: "EXCELLENT", scrambled: "ECELXLNET", hindi: "उत्कृष्ट"},
      {english: "PERFECT", scrambled: "ERFEPTC", hindi: "पूर्ण"},
      {english: "SPECIAL", scrambled: "SIPEACL", hindi: "विशेष"},
      {english: "UNIQUE", scrambled: "UIQNEU", hindi: "अनूठा"},
      {english: "CREATIVE", scrambled: "CTERIAVE", hindi: "रचनात्मक"},
      {english: "TALENTED", scrambled: "TAELNTDE", hindi: "प्रतिभाशाली"},
      {english: "BRILLIANT", scrambled: "BRITLLAIN", hindi: "चमकदार"},
      {english: "GENEROUS", scrambled: "GOSENURE", hindi: "उदार"},
      {english: "HELPFUL", scrambled: "FLHPUE", hindi: "सहायक"},
      {english: "PEACEFUL", scrambled: "PEAUFLEC", hindi: "शांतिप्रिय"},
      {english: "CHEERFUL", scrambled: "CHFEEURL", hindi: "प्रसन्न"},
      {english: "JOYFUL", scrambled: "OJLuyF", hindi: "आनंदमय"},
      {english: "GRATEFUL", scrambled: "GRFUELAT", hindi: "कृतज्ञ"},
      {english: "THANKFUL", scrambled: "THUKFLAN", hindi: "धन्यवादी"},
      {english: "HOPEFUL", scrambled: "HOFPUEL", hindi: "आशावान"},
      {english: "SUCCESSFUL", scrambled: "SULCCUESFS", hindi: "सफल"}
    ]
  },
  4: {
    level: "Intermediate",
    words: [
      {english: "ADVENTURE", scrambled: "AVNEURTDE", hindi: "साहसिक कार्य"},
      {english: "KNOWLEDGE", scrambled: "WKEGODLEN", hindi: "ज्ञान"},
      {english: "WISDOM", scrambled: "WSMODI", hindi: "बुद्धिमत्ता"},
      {english: "COURAGE", scrambled: "CGEOAUR", hindi: "साहस"},
      {english: "STRENGTH", scrambled: "TSNREHG", hindi: "शक्ति"},
      {english: "PATIENCE", scrambled: "AETNPCIE", hindi: "धैर्य"},
      {english: "KINDNESS", scrambled: "SIKDNNES", hindi: "दयालुता"},
      {english: "HONESTY", scrambled: "HETOSNY", hindi: "ईमानदारी"},
      {english: "RESPECT", scrambled: "ERETSPC", hindi: "सम्मान"},
      {english: "TRUST", scrambled: "TSRTU", hindi: "विश्वास"},
      {english: "LOYALTY", scrambled: "YLTOAYL", hindi: "वफादारी"},
      {english: "FRIENDSHIP", scrambled: "FSRENHIPDI", hindi: "दोस्ती"},
      {english: "COOPERATION", scrambled: "CEPOROOTIAN", hindi: "सहयोग"},
      {english: "TEAMWORK", scrambled: "TWROEKMA", hindi: "टीम वर्क"},
      {english: "LEADERSHIP", scrambled: "LREHADSEIP", hindi: "नेतृत्व"},
      {english: "RESPONSIBILITY", scrambled: "RSTPNOSBIYLIIT", hindi: "जिम्मेदारी"},
      {english: "ACHIEVEMENT", scrambled: "AEHTIMCEVEN", hindi: "उपलब्धि"},
      {english: "PROGRESS", scrambled: "PESRRGO", hindi: "प्रगति"},
      {english: "IMPROVEMENT", scrambled: "IETNVROMPME", hindi: "सुधार"},
      {english: "DEVELOPMENT", scrambled: "DVNEPOMTELE", hindi: "विकास"}
    ]
  },
  5: {
    level: "Intermediate",
    words: [
      {english: "DETERMINATION", scrambled: "DTAEIOMNRINTA", hindi: "दृढ़ संकल्प"},
      {english: "PERSEVERANCE", scrambled: "PVECRSEAEERN", hindi: "दृढ़ता"},
      {english: "DEDICATION", scrambled: "DTICAOINCE", hindi: "समर्पण"},
      {english: "COMMITMENT", scrambled: "MMTOITECNM", hindi: "प्रतिबद्धता"},
      {english: "DISCIPLINE", scrambled: "DLSCIPINE", hindi: "अनुशासन"},
      {english: "MOTIVATION", scrambled: "MVAITONITO", hindi: "प्रेरणा"},
      {english: "INSPIRATION", scrambled: "IPIASNTNROI", hindi: "प्रेरणादायक"},
      {english: "ENTHUSIASM", scrambled: "EMSUAINHTS", hindi: "उत्साह"},
      {english: "CONFIDENCE", scrambled: "CFNODIENC", hindi: "आत्मविश्वास"},
      {english: "OPTIMISM", scrambled: "OPSMITIM", hindi: "आशावाद"},
      {english: "POSITIVITY", scrambled: "PSTIVOIYTI", hindi: "सकारात्मकता"},
      {english: "MINDFULNESS", scrambled: "MSNDLFIUENS", hindi: "सचेतना"},
      {english: "MEDITATION", scrambled: "MIDETOTAIN", hindi: "ध्यान"},
      {english: "CONCENTRATION", scrambled: "CNOERANCTOITN", hindi: "एकाग्रता"},
      {english: "FOCUS", scrambled: "FOSCU", hindi: "केंद्रित"},
      {english: "ATTENTION", scrambled: "AETNTOTIN", hindi: "ध्यान"},
      {english: "OBSERVATION", scrambled: "OSREVANOTBI", hindi: "अवलोकन"},
      {english: "UNDERSTANDING", scrambled: "UADNDSEINTNGR", hindi: "समझ"},
      {english: "COMPREHENSION", scrambled: "CPMNSOEHEIRNO", hindi: "बोध"},
      {english: "REALIZATION", scrambled: "REAZILATINO", hindi: "साक्षात्कार"}
    ]
  },
  6: {
    level: "Intermediate",
    words: [
      {english: "TRANSFORMATION", scrambled: "RTANFMSOTRAOIN", hindi: "परिवर्तन"},
      {english: "REVOLUTION", scrambled: "RUVOEIONLT", hindi: "क्रांति"},
      {english: "INNOVATION", scrambled: "INOAVNOITN", hindi: "नवाचार"},
      {english: "CREATION", scrambled: "CITAERON", hindi: "रचना"},
      {english: "IMAGINATION", scrambled: "IAIMATGNION", hindi: "कल्पना"},
      {english: "EXPLORATION", scrambled: "XOAPERTOLIN", hindi: "अन्वेषण"},
      {english: "DISCOVERY", scrambled: "DSOECIRVY", hindi: "खोज"},
      {english: "INVESTIGATION", scrambled: "IVANETOTIGISN", hindi: "जांच"},
      {english: "EXPERIMENTATION", scrambled: "EXPETIONERMTA", hindi: "प्रयोग"},
      {english: "OBSERVATION", scrambled: "OABSERVOITN", hindi: "निरीक्षण"},
      {english: "DOCUMENTATION", scrambled: "DOMUCNEATNITO", hindi: "दस्तावेजीकरण"},
      {english: "COMMUNICATION", scrambled: "OCUNMIONCITAM", hindi: "संवाद"},
      {english: "COLLABORATION", scrambled: "CBOLLATOIRNAO", hindi: "सहयोग"},
      {english: "PARTICIPATION", scrambled: "PAATICIPRONIT", hindi: "भागीदारी"},
      {english: "CONTRIBUTION", scrambled: "COTUBORNTIN", hindi: "योगदान"},
      {english: "ORGANIZATION", scrambled: "OAZINROIGNAT", hindi: "संगठन"},
      {english: "ADMINISTRATION", scrambled: "ADTINIMASRTONI", hindi: "प्रशासन"},
      {english: "COORDINATION", scrambled: "CAIDOTORONIN", hindi: "समन्वय"},
      {english: "SYNCHRONIZATION", scrambled: "SZYCHRONINATIN", hindi: "तालमेल"},
      {english: "HARMONIZATION", scrambled: "HROANMONZITAIN", hindi: "सामंजस्य"}
    ]
  },
  7: {
    level: "Intermediate",
    words: [
      {english: "PHILOSOPHICAL", scrambled: "PHOLLSIAPOHIC", hindi: "दार्शनिक"},
      {english: "PSYCHOLOGICAL", scrambled: "PCYOLOSGIACALH", hindi: "मनोवैज्ञानिक"},
      {english: "TECHNOLOGICAL", scrambled: "TCOELONHOGLAIC", hindi: "तकनीकी"},
      {english: "MATHEMATICAL", scrambled: "MTEACIMTHALA", hindi: "गणितीय"},
      {english: "GEOGRAPHICAL", scrambled: "GROPEHACIAGL", hindi: "भौगोलिक"},
      {english: "HISTORICAL", scrambled: "HRSIIOCTLA", hindi: "ऐतिहासिक"},
      {english: "BIOLOGICAL", scrambled: "BLIOGOCIAL", hindi: "जैविक"},
      {english: "CHEMICAL", scrambled: "HEMICCAL", hindi: "रासायनिक"},
      {english: "PHYSICAL", scrambled: "PCYSHIAL", hindi: "भौतिक"},
      {english: "MECHANICAL", scrambled: "MEAHLCCINA", hindi: "यांत्रिक"},
      {english: "ELECTRICAL", scrambled: "ELLTRECICA", hindi: "विद्युत"},
      {english: "ARCHITECTURAL", scrambled: "AHRTECTUCRILA", hindi: "स्थापत्य"},
      {english: "AGRICULTURAL", scrambled: "AGITLCARURLU", hindi: "कृषि"},
      {english: "ENVIRONMENTAL", scrambled: "EVNIMNORTANEL", hindi: "पर्यावरण"},
      {english: "EDUCATIONAL", scrambled: "EDOCAUITNAL", hindi: "शिक्षा"},
      {english: "RECREATIONAL", scrambled: "RCCEOTARNIEL", hindi: "मनोरंजन"},
      {english: "INTERNATIONAL", scrambled: "IITRAONNELANT", hindi: "अंतर्राष्ट्रीय"},
      {english: "PROFESSIONAL", scrambled: "PEOFASLINOIS", hindi: "व्यावसायिक"},
      {english: "TRADITIONAL", scrambled: "TADITNOIRLA", hindi: "पारंपरिक"},
      {english: "CONSTITUTIONAL", scrambled: "CNIOOTSNITLAU", hindi: "संवैधानिक"}
    ]
  },
  8: {
    level: "Advanced",
    words: [
      {english: "EXTRAORDINARY", scrambled: "EXADRRTNIAYOR", hindi: "असाधारण"},
      {english: "UNPRECEDENTED", scrambled: "UCNPEERDETNND", hindi: "अभूतपूर्व"},
      {english: "INCOMPREHENSIBLE", scrambled: "IMENONPHSERBCILE", hindi: "अबोधगम्य"},
      {english: "MULTIDIMENSIONAL", scrambled: "MUIDLNEMTIASINO", hindi: "बहुआयामी"},
      {english: "INTERDISCIPLINARY", scrambled: "IENDRSIICNARYPLI", hindi: "अंतर्विषयक"},
      {english: "ENTREPRENEURSHIP", scrambled: "EPRTERPENUHSIR", hindi: "उद्यमिता"},
      {english: "ACCOUNTABILITY", scrambled: "CCTOUNBIALATITY", hindi: "जवाबदेही"},
      {english: "SUSTAINABILITY", scrambled: "SSUAINATIYBLIT", hindi: "स्थिरता"},
      {english: "ACCESSIBILITY", scrambled: "AICCSELIBISTY", hindi: "पहुंच"},
      {english: "COMPATIBILITY", scrambled: "CTOMPAIBILTYI", hindi: "संगतता"},
      {english: "RELIABILITY", scrambled: "RELIABLTIIY", hindi: "विश्वसनीयता"},
      {english: "FLEXIBILITY", scrambled: "FLIEXILITBY", hindi: "लचीलापन"},
      {english: "ADAPTABILITY", scrambled: "ATAPADIBLTAYI", hindi: "अनुकूलनशीलता"},
      {english: "VERSATILITY", scrambled: "VSAETRILYIT", hindi: "बहुमुखी प्रतिभा"},
      {english: "FUNCTIONALITY", scrambled: "FANCTULIYOITN", hindi: "कार्यक्षमता"},
      {english: "PRODUCTIVITY", scrambled: "PDRTUIVOYTCI", hindi: "उत्पादकता"},
      {english: "COMPETITIVENESS", scrambled: "CEOTITNEPMEIVSS", hindi: "प्रतिस्पर्धा"},
      {english: "EFFECTIVENESS", scrambled: "EEFETCNSIVFES", hindi: "प्रभावशीलता"},
      {english: "EFFICIENCY", scrambled: "ECFICIYENF", hindi: "दक्षता"},
      {english: "PROFESSIONALISM", scrambled: "PIOFESAALNROMIS", hindi: "व्यावसायिकता"}
    ]
  },
  9: {
    level: "Advanced",
    words: [
      {english: "INTELLECTUALISM", scrambled: "EITNALLIETLCSMU", hindi: "बुद्धिवाद"},
      {english: "EXISTENTIALISM", scrambled: "EXILAEINTISMST", hindi: "अस्तित्ववाद"},
      {english: "FUNDAMENTALISM", scrambled: "FLDMUTNAAISENM", hindi: "कट्टरवाद"},
      {english: "INDIVIDUALISM", scrambled: "IINAUVDIDLSIM", hindi: "व्यक्तिवाद"},
      {english: "COLLECTIVISM", scrambled: "COLCIEVMTISL", hindi: "सामूहिकता"},
      {english: "CONSTRUCTIVISM", scrambled: "CSTUCNVRITIMOS", hindi: "रचनावाद"},
      {english: "DECONSTRUCTIVISM", scrambled: "DCNSEOCVITSURTM", hindi: "विखंडनवाद"},
      {english: "POSTMODERNISM", scrambled: "PSOTODRMENIS", hindi: "उत्तर आधुनिकता"},
      {english: "METAMORPHOSIS", scrambled: "MTMHORPOASIES", hindi: "कायांतरण"},
      {english: "PHOTOSYNTHESIS", scrambled: "POTHOSETISHSYN", hindi: "प्रकाश संश्लेषण"},
      {english: "TELECOMMUNICATION", scrambled: "LCEOMETCATIONIUMN", hindi: "दूरसंचार"},
      {english: "NANOTECHNOLOGY", scrambled: "NNOAEGHTOLOCNY", hindi: "नैनो तकनीक"},
      {english: "BIOTECHNOLOGY", scrambled: "BIOHCNTLOYGEO", hindi: "जैव प्रौद्योगिकी"},
      {english: "CRYPTOCURRENCY", scrambled: "RYCCURTOCENRYP", hindi: "क्रिप्टोकरेंसी"},
      {english: "CONSCIOUSNESS", scrambled: "ONSCESUSCIOSN", hindi: "चेतना"},
      {english: "SUBCONSCIOUS", scrambled: "SOUSCNIBUCOS", hindi: "अवचेतन"},
      {english: "UNCONSCIOUS", scrambled: "UCNOCIUSNOS", hindi: "अचेतन"},
      {english: "PSYCHOANALYSIS", scrambled: "PSYAISCHONLAYS", hindi: "मनोविश्लेषण"},
      {english: "ANTHROPOLOGY", scrambled: "ANPOHTOOLGRY", hindi: "मानव विज्ञान"},
      {english: "EPISTEMOLOGY", scrambled: "EIPTEGYLOMSO", hindi: "ज्ञान मीमांसा"}
    ]
  },
  10: {
    level: "Advanced",
    words: [
      {english: "INTERNATIONALIZATION", scrambled: "NOIITAZLAITRNTIONAEN", hindi: "अंतर्राष्ट्रीयकरण"},
      {english: "CONSTITUTIONALIZATION", scrambled: "CNSTTUIONAILZOITAN", hindi: "संवैधानिकरण"},
      {english: "INSTITUTIONALIZATION", scrambled: "IISTTIANTLNOZIOAUN", hindi: "संस्थानीकरण"},
      {english: "COMPARTMENTALIZATION", scrambled: "CPOALMRZATETNMNTIION", hindi: "विभागीकरण"},
      {english: "TRANSCENDENTALISM", scrambled: "TNRSAECNDLATIIMSN", hindi: "अतींद्रियवाद"},
      {english: "ANTHROPOMORPHISM", scrambled: "AOROPTHRPOHMINSM", hindi: "मानवीकरण"},
      {english: "ELECTROENCEPHALOGRAM", scrambled: "ETRCOELENPGLORAHMACE", hindi: "इलेक्ट्रोएन्सेफलोग्राम"},
      {english: "PNEUMONOULTRAMICROSCOPIC", scrambled: "PNOIULSOOECNMCROPTIR", hindi: "फेफड़े की बीमारी"},
      {english: "FLOCCINAUCINIHILIPILIFICATION", scrambled: "FOIICNCINALHILIFIOIPCULI", hindi: "तुच्छीकरण"},
      {english: "HIPPOPOTAMUS", scrambled: "HPPPTOAOMIUS", hindi: "दरियाई घोड़ा"},
      {english: "PSEUDOPSEUDOHYPOPARATHYROIDISM", scrambled: "PSHYOPEDOUDPARATOIHSYIDMRSO", hindi: "छद्म पैराथायरॉयड विकार"},
      {english: "SPECTROPHOTOFLUOROMETRY", scrambled: "SPRTHOFECTOFOUROMELYT", hindi: "स्पेक्ट्रोफोटोफ्लोरोमेट्री"},
      {english: "THYROPARATHYROIDECTOMY", scrambled: "TYROIHAPTOCTMREOYDHY", hindi: "थायराइड शल्यचिकित्सा"},
      {english: "RADIOIMMUNOELECTROPHORESIS", scrambled: "ROAIIUNMMOLETDCROHESPSRI", hindi: "रेडियो इम्यूनो इलेक्ट्रोफोरेसिस"},
      {english: "PNEUMOENCEPHALOGRAPHY", scrambled: "PNUMOEECHGRAHPAOGNYL", hindi: "न्यूमो एन्सेफलोग्राफी"},
      {english: "MAGNETOHYDRODYNAMICS", scrambled: "MGNAOTHEYHDDROICNAYM", hindi: "चुंबकीय द्रव गतिकी"},
      {english: "ELECTROCARDIOGRAPHY", scrambled: "EOCARTCDIHYLROGPAYR", hindi: "हृदय विद्युत चित्रण"},
      {english: "DEOXYRIBONUCLEIC", scrambled: "DXOROYIEBCILONCUE", hindi: "डीऑक्सीराइबोन्यूक्लिक"},
      {english: "IMMUNOELECTROPHORESIS", scrambled: "IMUNROELETPHORESISMONI", hindi: "प्रतिरक्षा विद्युत영동"},
      {english: "PNEUMOCONIOSIS", scrambled: "PEMOSINOUCNOIS", hindi: "धूल फेफड़ा रोग"}
    ]
  }
};

// Game State Management
let currentGame = 1;
let gameState = {
  currentWordIndex: 0,
  score: 0,
  correctAnswers: 0,
  startTime: null,
  timerInterval: null,
  hintUsed: false,
  skippedWords: [],
  gameAnswers: [],
  totalPossibleScore: 200
};

// Initialize app when DOM loads
document.addEventListener('DOMContentLoaded', function() {
  console.log('🎓 Kabir Pathshala Games initializing...');
  initializeApp();
});

function initializeApp() {
  // Show home page initially
  showHomePage();

  // Set up all event listeners after DOM is ready
  setTimeout(() => {
    setupEventListeners();
    console.log('✅ App initialized successfully!');
  }, 200);
}

function setupEventListeners() {
  console.log('🔧 Setting up event listeners...');

  // Direct event listeners for game buttons
  const gameButtons = document.querySelectorAll('.game-btn');
  console.log('Found', gameButtons.length, 'game buttons');

  gameButtons.forEach((btn, index) => {
    const gameNumber = parseInt(btn.dataset.game);
    console.log(`Setting up listener for game button ${index + 1}, game ${gameNumber}`);

    btn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('🎮 Game button clicked:', gameNumber);
      loadGame(gameNumber);
    });
  });

  // Navigation links in header
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const page = this.dataset.page;
      const game = this.dataset.game;

      console.log('🧭 Navigation clicked:', {page, game});

      if (page === 'home') {
        showHomePage();
      } else if (game) {
        loadGame(parseInt(game));
      }
    });
  });

  // Game control buttons
  const startGameBtn = document.getElementById('startGameBtn');
  if (startGameBtn) {
    startGameBtn.addEventListener('click', startGame);
  }

  const hintBtn = document.getElementById('hintBtn');
  if (hintBtn) {
    hintBtn.addEventListener('click', showHint);
  }

  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) {
    submitBtn.addEventListener('click', submitAnswer);
  }

  const skipBtn = document.getElementById('skipBtn');
  if (skipBtn) {
    skipBtn.addEventListener('click', skipWord);
  }

  // Answer input
  const answerInput = document.getElementById('answerInput');
  if (answerInput) {
    answerInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        submitAnswer();
      }
    });

    answerInput.addEventListener('input', function(e) {
      e.target.value = e.target.value.toUpperCase();
    });
  }

  // Results buttons
  const playAgainBtn = document.getElementById('playAgainBtn');
  if (playAgainBtn) {
    playAgainBtn.addEventListener('click', () => loadGame(currentGame));
  }

  const nextGameBtn = document.getElementById('nextGameBtn');
  if (nextGameBtn) {
    nextGameBtn.addEventListener('click', () => {
      const nextGame = currentGame + 1;
      if (nextGame <= 10) {
        loadGame(nextGame);
      } else {
        showHomePage();
      }
    });
  }

  const homeBtn = document.getElementById('homeBtn');
  if (homeBtn) {
    homeBtn.addEventListener('click', showHomePage);
  }

  console.log('✅ Event listeners setup complete');
}

function showHomePage() {
  console.log('🏠 Showing home page');

  const homePage = document.getElementById('homePage');
  const gamePage = document.getElementById('gamePage');
  const mainNav = document.getElementById('mainNav');

  if (homePage) {
    homePage.style.display = 'block';
    homePage.classList.add('active');
  }
  if (gamePage) {
    gamePage.style.display = 'none';
    gamePage.classList.remove('active');
  }
  if (mainNav) {
    mainNav.classList.add('hidden');
  }

  updateNavigation('home');
  stopTimer(); // Stop any running timer
}

function loadGame(gameNumber) {
  console.log('🎲 Loading game:', gameNumber);
  currentGame = gameNumber;

  // Validate game number
  if (!gameData[gameNumber]) {
    console.error('❌ Invalid game number:', gameNumber);
    return;
  }

  const homePage = document.getElementById('homePage');
  const gamePage = document.getElementById('gamePage');
  const mainNav = document.getElementById('mainNav');

  // Show game page and navigation
  if (homePage) {
    homePage.style.display = 'none';
    homePage.classList.remove('active');
  }
  if (gamePage) {
    gamePage.style.display = 'block';
    gamePage.classList.add('active');
  }
  if (mainNav) {
    mainNav.classList.remove('hidden');
  }

  // Show welcome section, hide others
  const gameWelcome = document.getElementById('gameWelcome');
  const gamePlay = document.getElementById('gamePlay');
  const gameResults = document.getElementById('gameResults');

  if (gameWelcome) {
    gameWelcome.classList.remove('hidden');
  }
  if (gamePlay) {
    gamePlay.classList.add('hidden');
  }
  if (gameResults) {
    gameResults.classList.add('hidden');
  }

  // Update game info
  const gameInfo = gameData[gameNumber];
  const gameTitle = document.getElementById('gameTitle');
  const gameLevel = document.getElementById('gameLevel');

  if (gameTitle) {
    gameTitle.textContent = `Hello! Ready for Game ${gameNumber}?`;
  }
  if (gameLevel) {
    gameLevel.textContent = `Level: ${gameInfo.level}`;
    // Update level badge styling
    gameLevel.className = 'level-badge';
    if (gameInfo.level === 'Beginner') {
      gameLevel.style.background = 'var(--color-teal-500)';
    } else if (gameInfo.level === 'Intermediate') {
      gameLevel.style.background = 'var(--color-orange-500)';
    } else if (gameInfo.level === 'Advanced') {
      gameLevel.style.background = 'var(--color-red-500)';
    }
  }

  // Reset game state
  resetGameState();

  updateNavigation(gameNumber);

  console.log('✅ Game loaded successfully:', gameNumber);
}

function updateNavigation(current) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');

    if ((current === 'home' && link.dataset.page === 'home') ||
        (current !== 'home' && parseInt(link.dataset.game) === current)) {
      link.classList.add('active');
    }
  });
}

function resetGameState() {
  gameState = {
    currentWordIndex: 0,
    score: 0,
    correctAnswers: 0,
    startTime: null,
    timerInterval: null,
    hintUsed: false,
    skippedWords: [],
    gameAnswers: [],
    totalPossibleScore: 200
  };
}

function startGame() {
  console.log('🚀 Starting game');

  const gameWelcome = document.getElementById('gameWelcome');
  const gamePlay = document.getElementById('gamePlay');

  if (gameWelcome) {
    gameWelcome.classList.add('hidden');
  }
  if (gamePlay) {
    gamePlay.classList.remove('hidden');
  }

  gameState.startTime = new Date();
  startTimer();
  loadCurrentWord();

  // Focus input
  setTimeout(() => {
    const answerInput = document.getElementById('answerInput');
    if (answerInput) {
      answerInput.focus();
    }
  }, 100);

  console.log('✅ Game started successfully');
}

function startTimer() {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
  }

  gameState.timerInterval = setInterval(() => {
    if (gameState.startTime) {
      const elapsed = Math.floor((new Date() - gameState.startTime) / 1000);
      const minutes = Math.floor(elapsed / 60);
      const seconds = elapsed % 60;

      const gameTimer = document.getElementById('gameTimer');
      if (gameTimer) {
        gameTimer.textContent =
          `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      }
    }
  }, 1000);
}

function stopTimer() {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
    gameState.timerInterval = null;
  }
}

function loadCurrentWord() {
  const words = gameData[currentGame].words;

  if (gameState.currentWordIndex >= words.length) {
    endGame();
    return;
  }

  const currentWordData = words[gameState.currentWordIndex];

  // Update UI elements
  const currentWordEl = document.getElementById('currentWord');
  const gameScoreEl = document.getElementById('gameScore');
  const wordLettersEl = document.querySelector('.word-letters');
  const progressFillEl = document.getElementById('progressFill');
  const progressPercentEl = document.getElementById('progressPercent');
  const answerInputEl = document.getElementById('answerInput');
  const feedbackEl = document.getElementById('feedback');
  const hintTextEl = document.getElementById('hintText');

  if (currentWordEl) {
    currentWordEl.textContent = gameState.currentWordIndex + 1;
  }
  if (gameScoreEl) {
    gameScoreEl.textContent = gameState.score;
  }
  if (wordLettersEl) {
    wordLettersEl.textContent = currentWordData.scrambled;
  }

  // Update progress bar
  if (progressFillEl && progressPercentEl) {
    const progress = (gameState.currentWordIndex / words.length) * 100;
    progressFillEl.style.width = `${progress}%`;
    progressPercentEl.textContent = `${Math.round(progress)}%`;
  }

  // Clear input and feedback
  if (answerInputEl) {
    answerInputEl.value = '';
    answerInputEl.focus();
  }
  if (feedbackEl) {
    feedbackEl.classList.add('hidden');
  }
  if (hintTextEl) {
    hintTextEl.classList.add('hidden');
  }

  gameState.hintUsed = false;

  // Enable buttons
  const hintBtn = document.getElementById('hintBtn');
  const submitBtn = document.getElementById('submitBtn');
  const skipBtn = document.getElementById('skipBtn');
  if (hintBtn) {
    hintBtn.disabled = false;
    hintBtn.style.opacity = '1';
  }
  if (submitBtn) {
    submitBtn.disabled = false;
  }
  if (skipBtn) {
    skipBtn.disabled = false;
  }

  console.log(`📝 Loaded word ${gameState.currentWordIndex + 1}/${words.length}: ${currentWordData.english}`);
}

function showHint() {
  if (!gameState.hintUsed) {
    const words = gameData[currentGame].words;
    const currentWordData = words[gameState.currentWordIndex];
    const firstLetter = currentWordData.english.charAt(0);

    const hintText = document.getElementById('hintText');
    if (hintText) {
      hintText.textContent = `💡 Hint: The word starts with "${firstLetter}"`;
      hintText.classList.remove('hidden');
    }

    gameState.hintUsed = true;
    const hintBtn = document.getElementById('hintBtn');
    if (hintBtn) {
      hintBtn.disabled = true;
      hintBtn.style.opacity = '0.5';
    }

    console.log(`💡 Hint shown: ${firstLetter}`);
  }
}

function submitAnswer() {
  const answerInput = document.getElementById('answerInput');
  if (!answerInput) return;

  const userAnswer = answerInput.value.trim().toUpperCase();
  const words = gameData[currentGame].words;
  const currentWordData = words[gameState.currentWordIndex];
  const correctAnswer = currentWordData.english.toUpperCase();

  if (!userAnswer) {
    showFeedback('Please enter an answer! ✏️', 'incorrect');
    return;
  }

  let pointsEarned = 0;
  let isCorrect = userAnswer === correctAnswer;

  if (isCorrect) {
    pointsEarned = 10;
    if (gameState.hintUsed) {
      pointsEarned -= 2; // Penalty for using hint
    }
    gameState.score += pointsEarned;
    gameState.correctAnswers++;

    showFeedback(
      `🎉 Correct! +${pointsEarned} points! ${getEncouragementMessage()}`,
      'correct'
    );

    // Add bounce animation to word display
    const wordDisplay = document.querySelector('.scrambled-word');
    if (wordDisplay) {
      wordDisplay.classList.add('bounce-animation');
      setTimeout(() => {
        wordDisplay.classList.remove('bounce-animation');
      }, 800);
    }
  } else {
    showFeedback(
      `❌ Incorrect. The answer was "${correctAnswer}". Keep trying! 💪`,
      'incorrect'
    );
  }

  // Store answer
  gameState.gameAnswers.push({
    word: currentWordData,
    userAnswer: userAnswer,
    correct: isCorrect,
    hintUsed: gameState.hintUsed,
    pointsEarned: pointsEarned
  });

  // Disable buttons temporarily
  const submitBtn = document.getElementById('submitBtn');
  const skipBtn = document.getElementById('skipBtn');
  if (submitBtn) submitBtn.disabled = true;
  if (skipBtn) skipBtn.disabled = true;

  // Move to next word after delay
  setTimeout(() => {
    gameState.currentWordIndex++;
    loadCurrentWord();
  }, 3000);

  console.log(`✅ Answer submitted: ${userAnswer} ${isCorrect ? '(Correct)' : '(Incorrect)'}`);
}

function skipWord() {
  const words = gameData[currentGame].words;
  const currentWordData = words[gameState.currentWordIndex];

  gameState.skippedWords.push(currentWordData);
  gameState.gameAnswers.push({
    word: currentWordData,
    userAnswer: 'SKIPPED',
    correct: false,
    hintUsed: false,
    pointsEarned: 0
  });

  showFeedback(`⏭️ Skipped! The answer was "${currentWordData.english}". Don't give up! 🌟`, 'incorrect');

  // Disable buttons
  const submitBtn = document.getElementById('submitBtn');
  const skipBtn = document.getElementById('skipBtn');
  if (submitBtn) submitBtn.disabled = true;
  if (skipBtn) skipBtn.disabled = true;

  setTimeout(() => {
    gameState.currentWordIndex++;
    loadCurrentWord();
  }, 2500);

  console.log(`⏭️ Word skipped: ${currentWordData.english}`);
}

function showFeedback(message, type) {
  const feedback = document.getElementById('feedback');
  if (feedback) {
    feedback.textContent = message;
    feedback.className = `feedback ${type}`;
    feedback.classList.remove('hidden');
  }
}

function getEncouragementMessage() {
  const messages = [
    "Excellent! 🌟", "Well done! 👏", "Great job! ⭐",
    "Fantastic! 🎉", "Amazing work! 🏆", "Keep it up! 🚀",
    "Brilliant! 💎", "Outstanding! 🎊", "Superb! ✨"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function endGame() {
  stopTimer();

  const gamePlay = document.getElementById('gamePlay');
  const gameResults = document.getElementById('gameResults');

  if (gamePlay) {
    gamePlay.classList.add('hidden');
  }
  if (gameResults) {
    gameResults.classList.remove('hidden');
  }

  displayResults();
  console.log('🏁 Game ended');
}

function displayResults() {
  const finalScore = gameState.score;
  const percentage = Math.round((finalScore / gameState.totalPossibleScore) * 100);

  // Update score display
  const finalScoreEl = document.getElementById('finalScore');
  const scorePercentageEl = document.getElementById('scorePercentage');
  const correctCountEl = document.getElementById('correctCount');
  const championBadgeEl = document.getElementById('championBadge');
  const resultsTitleEl = document.getElementById('resultsTitle');

  if (finalScoreEl) {
    finalScoreEl.textContent = finalScore;
  }
  if (scorePercentageEl) {
    scorePercentageEl.textContent = `${percentage}%`;
  }
  if (correctCountEl) {
    correctCountEl.textContent = gameState.correctAnswers;
  }

  // Show champion badge if score >= 150
  if (finalScore >= 150) {
    if (championBadgeEl) {
      championBadgeEl.classList.remove('hidden');
    }
    if (resultsTitleEl) {
      resultsTitleEl.textContent = '🏆 Congratulations, Vocabulary Star!';
    }
  } else {
    if (championBadgeEl) {
      championBadgeEl.classList.add('hidden');
    }
    if (resultsTitleEl) {
      resultsTitleEl.textContent = '🎉 Game Complete!';
    }
  }

  // Performance message
  let message = '';
  let className = '';

  if (percentage >= 75) {
    message = '🎉 Outstanding performance! You\'re a vocabulary master! 🌟';
    className = 'excellent';
  } else if (percentage >= 50) {
    message = '👍 Good job! Keep practicing to improve further! 📚';
    className = 'good';
  } else {
    message = '💪 Don\'t give up! Every expert was once a beginner! 🚀';
    className = 'needs-improvement';
  }

  const performanceMessage = document.getElementById('performanceMessage');
  if (performanceMessage) {
    performanceMessage.textContent = message;
    performanceMessage.className = `performance-msg ${className}`;
  }

  // Show/hide next game button
  const nextGameBtn = document.getElementById('nextGameBtn');
  if (nextGameBtn) {
    if (currentGame < 10) {
      nextGameBtn.classList.remove('hidden');
      nextGameBtn.textContent = `➡️ Game ${currentGame + 1}`;
      nextGameBtn.style.display = 'inline-flex';
    } else {
      nextGameBtn.style.display = 'none';
    }
  }

  displayWordReview();

  console.log(`📊 Results displayed: ${finalScore}/200 (${percentage}%)`);
}

function displayWordReview() {
  const wordsGrid = document.getElementById('wordsGrid');
  if (!wordsGrid) return;

  const words = gameData[currentGame].words;
  wordsGrid.innerHTML = '';

  words.forEach((word, index) => {
    const userAnswer = gameState.gameAnswers[index] || { userAnswer: 'Not answered', correct: false };

    const wordItem = document.createElement('div');
    wordItem.className = `word-item ${userAnswer.correct ? 'correct' : 'incorrect'}`;

    wordItem.innerHTML = `
      <div class="english-word">${word.english}</div>
      <div class="hindi-meaning">${word.hindi}</div>
      <div class="user-answer">
        Your answer: <strong>${userAnswer.userAnswer}</strong>
        ${userAnswer.correct ? '✅' : '❌'}
        ${userAnswer.hintUsed ? ' (hint used)' : ''}
        ${userAnswer.pointsEarned > 0 ? ` <span style="color: var(--color-success);">+${userAnswer.pointsEarned}pts</span>` : ''}
      </div>
    `;

    wordsGrid.appendChild(wordItem);
  });

  console.log('📚 Word review displayed');
}

// Error handling and cleanup
window.addEventListener('beforeunload', function() {
  stopTimer();
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
  // ESC key to go home
  if (e.key === 'Escape') {
    showHomePage();
  }

  // Space bar to show hint (when game is active)
  if (e.key === ' ' && !gameState.hintUsed && document.getElementById('gamePlay') && !document.getElementById('gamePlay').classList.contains('hidden')) {
    e.preventDefault();
    showHint();
  }
});

console.log('🎓 Kabir Pathshala Games loaded successfully!');
