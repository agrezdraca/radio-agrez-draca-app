
const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const SESSION_COOKIE = "agrez_panel";
const SESSION_TTL_SECONDS = 8 * 60 * 60;
const LOGIN_MAX_ATTEMPTS = 5;
const LOGIN_WINDOW_SECONDS = 15 * 60;

const SEED_TRACKS = [
  ["ZeSfMcegfqE","Antarabhūt Prakṛiti ESPAÑOL VOCAL COVER BY AGREZ DRACA INF4NT ANNIHILATOR",388,1,1,1,1,0],
  ["gS7_LCQfVmk","The Tale of the Spice Begins – Infant Annihilator | Vocal cover deathcore de Agrez Draca",542,2,1,1,1,0],
  ["3LJRMTViTFo","PARANATELLON EN ESPAÑOL INFANT ANNIHILATOR COVER BY AGREZ DRACA",579,3,1,1,1,0],
  ["NRPKVb8DmwM","INFANT ANNIHILATOR PARANATELLON ESPAÑOL VERSION",588,4,1,1,1,0],
  ["CJ61mEwloUs","CRUCIFILTH INFANT ANNIHILATOR EN ESPAÑOL COVER BY AGREZ DRACA",299,5,1,1,1,0],
  ["iqVZDArHiBk","KUMARI KANDAMNED #metal #INFANTANNIHILATOR @Agrez_draca @InfantAnnihilator",153,6,1,1,1,0],
  ["dSS7qJp8n0M","INFANT ANNIHILATOR -CHILDCHEWER- (DEVORA NIÑOS) BY AGREZ DRACA",167,7,1,1,1,0],
  ["UOzwM63dYh8","INFANT ANNIHILATOR CHILDCHEWER EN ESPAÑOL BY AGREZ DRACA",170,8,1,1,1,1],
  ["BoK2N2bYmZw","Childchewer En Español Infant Annihilator Vocal Cover by Agrez Draca #deathcore #infantannihilator",123,9,1,1,1,0],
  ["iDCdRDiDaVk","INFANT ANNIHILATOR NILIS VISAPIN COVER  BY AGREZ DRACA",489,10,1,1,1,0],
  ["c6WWnocVklM","INFANT ANNIHILATOR - A RAPE OF SIREN ESPAÑOL EL ULTRAJE DE LA SIRENA BY AGREZ DRACA",276,11,1,1,1,0],
  ["QWo011uyIak","INFANT ANNIHILATOR - A RAPE OF SIRENS - VOCAL COVER BY AGREZ DRACA",280,12,1,1,1,0],
  ["OUbwvGdhOM4","A Rape Of Sirens - Infant annihilator -  Agrez Draca - Cover",280,13,1,1,1,0],
  ["iHGl3cCp0FE","INFANT ANNIHILATOR - PELT OF INOCENT FLESH - ESPAÑOL  COVER PIEL DE CARNE INOCENTE  BY AGREZ DRACA",426,14,1,1,1,0],
  ["Y9anAN-6d9Q","BLASPHEMIAN  INFANT ANNIHILATOR ESPAÑOL COVER VERSION BY AGREZ DRACA",437,15,1,1,1,0],
  ["oZxGlOwXajE","Eeshvarah and the Path to Dhat BadanINFANT ANNIHILATOR COVER by AGREZ DRACA",413,16,1,1,1,0],
  ["FtEWRM0xaUg","THE KINGDOM SITTETH LONELY  BENEATH THINE HOLLOWED HEAVENS INFANT ANNIHILATOR ESPAÑOL BY AGREZ DRACA",430,17,1,1,1,0],
  ["QJNTSDfOmfs","The Kingdom Sitteth Lonely Beneath Thine Hollowed Heavens - Infant Annihilator Cover by Agrez Draca",419,18,1,1,1,0],
  ["3lRGHPRRVEo","INFANT ANNIHILATOR CUNTCRUSHER EN ESPAÑOL VOCAL COVER BY AGREZ DRACA",312,19,1,1,1,0],
  ["UvAx3bUbHpg","CIRCUNSACIADO (INFANT ANNIHILATOR CUNTCRUSHER INTRUMENTAL ) ADAPTED SPANISH SONG BY AGREZ DRACA",304,20,1,1,1,0],
  ["-innmvprnnA","Cuntcrusher - infant annihilator - Vocal Cover Playtrough - By Agrez Draca LYRICS ON VIDEO",299,21,1,1,1,0],
  ["2kdrI3IMHmQ","SOIL THE STILLBORN INFANT ANNIHILATOR ESPAÑOL VOCAL COVER",242,22,1,1,1,0],
  ["TeX4ygcGFHg","SOIL THE STILLBORN - INFANT ANNIHILATOR VOCAL COVER",240,23,1,1,1,0],
  ["WzFe6ITHOBM","DECAPITATION FORNICATION  by Agrez Draca Vocal Playtrough",216,24,1,1,1,1],
  ["NbU_dshcL5g","DECAPITATION FORNICATION ESPAÑOL COVER AGREZ DRACA",210,25,1,1,1,0],
  ["jlG-rcunHQM","Plaguebearer - Infant Annihilator Vocal Cover By Agrez Draca",306,26,1,1,1,0],
  ["o_7HXmdWZ2Y","Neutered in Utero - Infant Annihilator Vocal Cover by Agrez Draca",285,27,1,1,1,0],
  ["KeyphAbWOLc","OV SACRAMENT -  INFANT ANNIHILATOR VOCAL COVER BY AGREZ DRACA",201,28,1,1,1,0],
  ["gTWeM4486fc","UNHOLY GRAVEBIRH//INFANT ANNIHILATOR by Agrez Draca",288,29,1,1,1,0],
  ["6ognNOYa0iw","SWINAECOLOGIST - Infant Annihilator by Agrez Draca",217,30,1,1,1,1],
  ["MAF9zWZY42g","THY FAITH THY OBLIVION INFANT ANNIHILATOR EN ESPAÑOL   BY AGREZ DRACA",213,31,1,1,1,0],
  ["V8v05WIdeFI","INFANT ANNIHILATOR ESPAÑOL LA BATALLA DE YALDABAOTH   COVER BY AGREZ  DRACA",366,32,1,1,1,0],
  ["pRpckkwJlSU","TRES BASTARDOS  INFANT ANNIHILATOR  ESPAÑOL VERSION BY AGREZ DRACA",261,33,1,1,1,0],
  ["ruGpF7SYcqE","MOTHERLESS MISCARRIAGE INFANT ANNIHILATOR ESPAÑOL COVER BY AGREZ DRACA",122,34,1,1,1,0],
  ["f8o88J3EVRg","INFANT ANNIHILATOR  THE TALE O THE SPICE BEGINS  BY AGREZ DRACA",543,35,1,1,1,0],
  ["oL7Mo_uYkSA","INFANT ANNIHILATOR VERSIÓN ESPAÑOL",293,36,1,1,1,1],
  ["eoX29pA3ZuA","ANTICONCEPTUAL (INFANT ANNIHILATOR INTRUMENTAL) BY AGREZ DRACA",167,37,1,1,1,0],
  ["wp9AKBAaOaM","ANIQUILACION EN FRENESI (INFANT ANNIHILATOR INTRUMENTAL) BY AGREZ DRACA",184,38,1,1,1,0],
  ["XM1S2FFnsD4","DEMIURGO  BY AGREZ DRACA (TORN FROM THE WOMB INSTRUMENTAL INFANT ANNIHILATOR)",249,39,1,1,1,0],
  ["AM9TCZifsv8","I. INFANT ANNIHILATOR COVER by Agrez Draca #vocals #metalcore #metal #infantannihilator #gutural#mex",176,40,1,1,1,0],
  ["oBydA4PP62Q","INFANT ANNIHILATOR - I .INFANT ANNIHILATOR ESPAÑOL VOCAL COVER BY AGREZ DRACA",175,41,1,1,1,0],
  ["1vnfEVteJXs","Delapitation Pornication Cover ( Infant Annihilator ) Agrez Draca.",210,42,1,1,1,1],
  ["g-LHxM-hi48","20 COVERS DE INFANT ANNIHILATOR (ADAPTADOS/TRADUCIDOS) by Agrez Draca",6327,43,1,1,1,0],
  ["hffEGkMRTds","COMO HACER TUNEL THROAT CANTA COMO DICKIE ALLEN DE INFANT ANNIHILATOR",361,44,0,0,1,0],
  ["R56JBwLbgwg","VOCALS ONLY GUTURAL SESSION-Infant Annihilator - Eeshvarah and the Path to Dhat",402,45,1,1,1,0],
  ["vAbdGpwcgWc","ALA SALVAME  SALVAMENTO VOCAL AGREZ DRACA",183,46,1,1,1,0],
  ["3Ej4Vc0_Stc","LECTER SALVAMENTO COVER BY AGREZ DRACA",183,47,1,1,1,1],
  ["YRJ0LYSoZrQ","A MI ME VALE V   // SALVAMENTO BY AGREZ  DRACA",144,48,1,1,1,0],
  ["cqByugjZyQs","PICK UP /// SALVAMENTO  BY AGREZ  DRACA",142,49,1,1,1,0],
  ["T0Dap_kaN_E","ME ANDO YENDO POR LA BANQUETA // SALVAMENTO BY AGREZ  DRACA",121,50,1,1,1,0],
  ["hfGzCCqLiWQ","DESDE EL BARRIO  SALVAMENTO BY AGREZ  DRACA",151,51,1,1,1,0],
  ["HfnPP7AOjJ0","VICENTE FOX  // SALVAMENTO COVER BY AGREZ  DRACA",183,52,1,1,1,0],
  ["2on8B8T3HOQ","INDEPENDIENTE  // SALVAMENTO COVER BY AGREZ  DRACA",142,53,1,1,1,0],
  ["rl7WyrHcX5Q","CARLOS TREJO//SALVAMENTO COVER AGREZ  DRACA",133,54,1,1,1,0],
  ["Jrmhn-aLvVE","ORIGAMI // SALVAMENTO COVER AGREZ  DRACA",174,55,1,1,1,0],
  ["f_hD5Fta8pA","SOBREDOSIS // SALVAMENTO AGREZ  DRACA",176,56,1,1,1,1],
  ["89Fkzi8AAEY","EL PATRON // SALVAMENTO COVER BY AGREZ  DRACA",156,57,1,1,1,0],
  ["Y6fOl9w7XMg","VERGOLINI // SALVAMENTO AGREZ  DRACA",114,58,1,1,1,0],
  ["ouCxeL1QHS8","EL MAS MERO MERO // SALVAMENTO COVER AGREZ  DRACA",145,59,1,1,1,0],
  ["OuutL_nJu_I","SOFT  MOTIONLESS IN WHITE Agrez Draca",212,60,1,1,1,1],
  ["LU9GZzo_5JE","KNIVES AND PENS  BLACK VEIL BRIDES Agrez Draca",238,61,1,1,1,0],
  ["UXSuPg0PSs4","IMMACULATE MISCONCEPTION  MOTIONLESS IN WHITE BY Agrez Draca",229,62,1,1,1,1],
  ["LOd1-g8UAWw","ABIGAIL MOTIONLESS IN WHITE BY Agrez Draca",173,63,1,1,1,1],
  ["n_5V3lCNnD8","CIRCLE // SLIPKNOT VOCAL COVER by Agrez Draca",265,64,1,1,1,0],
  ["09QxwWSfrAA","Smells like teen spirit // Nirvana Vocal Cover by Agrez Draca",276,65,1,1,1,1],
  ["ZpyX-raN41c","BOHEMIAN RAPSOBREE QUEEN VOCAL MEME COVER by Agrez Draca",357,66,1,1,1,1],
  ["nXtpnQEJ01E","BEFORE I FORGET SLIPKNOT  by Agrez Draca",228,67,1,1,1,1],
  ["cbEHCOn4S5Y","Reincarnate // Motionless In White //  by Agrez Draca",222,68,1,1,1,1],
  ["mA5hZyFZ6c8","Salvamento - Sacate el fon  Cover by Agrez Draca",194,69,1,1,1,1],
  ["E4k3pUDztsk","HOOLIGAN - SALVAMENTO by Agrez Draca",126,70,1,1,1,1],
  ["SFzwa5tT7WA","XIX DE SLIPKNOT  by Agrez Draca",191,71,1,1,1,1],
  ["i2LOqS-Wnh0","DUALITY DE SLIPKNOT  by Agrez Draca",217,72,1,1,1,1],
  ["TnjWGGnTSTg","VERMILLION DE SLIPKNOT  by Agrez Draca",257,73,1,1,1,1],
  ["3tgbCgOtoUE","AMERICA - MOTIONLESS IN WHITE COVER by Agrez Draca",301,74,1,1,1,0],
  ["LFxBL5mIKRY","The devil in i slipknot cover by Agrez Draca",315,75,1,1,1,0],
  ["xRHFDQJr7zA","SIC SLIPKNOT  by Agrez Draca",201,76,1,1,1,1],
  ["acVuIgQ3hjc","TO THE HELLFIRE LORNA SHORE ONE TAKE VOCAL COVER",366,77,1,1,1,1],
  ["qQYdXLIfONE","AOV Slipknot Cover by Agrez Draca",333,78,1,1,1,1],
  ["AGW6xUAY_8Q","GEHENNA SLIPKNOT  by Agrez Draca",387,79,1,1,1,1],
  ["WbINwYvIES4","PSYCHOSOCIAL SLIPKNOT  by Agrez Draca",298,80,1,1,1,1],
  ["nHotXGRBWhA","slipknot The Burden by Agrez Draca #metal#metalcore #slipknot #slipknotcover #burden #cover#vocals",325,81,1,1,1,0],
  ["0wWllRv-CzM","Holy War - Thy Art Is Murder - Vocal Cover by Agrez Draca",239,82,1,1,1,1],
  ["9jaat5ZK3EQ","Reign Of Darkness - Thy Art Is Murder vocal Cover by Agrez Draca",205,83,1,1,1,0],
  ["KAob__PqEow","Snuff- Slipknot - Agrez Draca",276,84,1,1,1,1],
  ["5E85pEMdSOc","KILLPOP - SLIPKNOT - Agrez Draca",226,85,1,1,1,0],
  ["TMsROJkWbSA","THE BURDEN - SLIPKNOT [COVER DEATH METAL]",318,86,1,1,1,0],
  ["A_dHxi8zcvU","Slipknot -  Gehenna [VOCAL COVER]",351,87,1,1,1,0],
  ["LDrn6n-kt0I","COMO HACER GUTURALES EN ESPAÑOL TUTORIAL MEXICANO BY AGREZ DRACA",267,88,0,0,1,0],
  ["cZEZ_Ua13iA","COMO HACER GUTURALES SIN MORIR EN EL INTENTO BY AGREZ DRACA",367,89,0,0,1,0],
  ["ZKf7dYKicuc","LA FALSA MEDIDA DEL ARTE COVER BY AGREZ DRACA",646,90,1,1,1,0],
  ["6tRUq0vxi6U","ASUNTO PENDIENTE  COVER BY AGREZ DRACA",125,91,1,1,1,0],
  ["kqBgzw6AodM","LOS HOMBRES NO LLORAN CAPELINE VICARIO  COVER BY AGREZ DRACA",139,92,1,1,1,0],
  ["S3nnFTHAyoM","JEFF THE KILLER  COVER BY AGREZ DRACA",145,93,1,1,1,0],
  ["6VfST5DV0yw","VITILIGO  DANI FLOW  COVER BY AGREZ DRACA",332,94,1,1,1,0],
  ["G2jrgjYk4cA","ABRE LAS PATOTAS DANI FLOW  COVER BY AGREZ DRACA",168,95,1,1,1,0],
  ["zvHtjduJBHM","ONDEADOOCAPELINE VICARIO AGREZ DRACA COVER BY AGREZ DRACA",133,96,1,1,1,0],
  ["siMPKmMHz5w","ESTOY CANSADO CAPELINE VICARIO VOCAL COVER BY AGREZ DRACA",150,97,1,1,1,0],
  ["W8o5_G5gQ9M","MARTILLAZO CHAMPAGNE DANI FLOW COVER AGREZ DRACA",159,98,1,1,1,0],
  ["8yM5mSGVoUE","RAGGETON CHAMPAGNE DE DANI FLOW VOCAL COVER BY AGREZ DRACA",160,99,1,1,1,0],
  ["gN_HxeQX3z0","BURBUJA SUCIA CAPELINE VICARIO VOCAL COVER BY AGREZ DRACA",154,100,1,1,1,0],
  ["N--iSVEXrjw","dr doctor  DANI FLOW VOCAL COVER #VIRAL AGREZ  DRACA",164,101,1,1,1,0],
  ["ZY2LJaq3K2Q","LAS QUE  NO TIENEN PAPA DANI FLOW COVER BY AGREZ DRACA",201,102,1,1,1,0],
  ["exh2DhHT7vM","CHICA GAMER CAPELINE COVER BY AGREZ  DRACA",129,103,1,1,1,0],
  ["0LGXcLIGTv4","MENTAL KCHU COVER BY AGREZ  DRACA",143,104,1,1,1,0],
  ["DixKr3FQxz4","CREEPER VS ZOMBIE // ZARCOT RAP COVER BY AGREZ  DRACA",226,105,1,1,1,1],
  ["Vg8yHhphMAE","FUFCK THAT SHIT // KECHU & NICHE VOCAL COVER BY  AGREZ  DRACA",153,106,1,0,1,1],
  ["ghb4iWZvhBY","AERIALS // SYSTEM OF A DOWN VOCAL COVER by Agrez Draca",245,107,1,1,1,1],
  ["qy36rxhbB3Q","THE FINAL EPISODE // Asking Alexandria // Vocal Cover by Agrez Draca",270,108,1,1,1,1],
  ["_dDhBopVtFc","TOXICITY // SYSTEM OF A DOWN  VOCAL COVER by Agrez Draca",224,109,1,1,1,1],
  ["kMV5mOsBKpI","AYAHUASCA KECHU & NICHE COVER by Agrez Draca",167,110,1,1,1,1],
  ["O_pX2jj7Nvk","Overpass Enterprise Earth Vocal Cover by Agrez Draca",468,111,1,1,1,1],
  ["XpbrAKCPgWc","Lake Shore Drive Ghostemane Cover by Agrez Draca",187,112,1,1,1,1],
  ["8Jm7VGTQjeA","Fothcrah - Hungry Lights Español Cover by Agrez Draca",301,113,1,1,1,1],
  ["-SXnc2U726I","to the hellfire  by Agrez Draca",368,114,1,1,1,1],
  ["t5V0BnfbU_c","Ghostemane - Plagues Vocal Cover Agrez Draca",201,115,1,1,1,1],
  ["v7GWKUyhzvk","Infernal Suffering Enterprise Earth Vocal Cover by Agrez Draca",244,116,1,1,1,1],
  ["ZrnYhyRma5k","Infernal Suffering Enterprise Earth Vocal Cover by Agrez Draca",244,117,1,1,1,1],
  ["H_4f9Z3r1vc","We Are Inmortal de Enterprise Earth Vocal Cover by Agrez Draca #reels #metal #deathcore #gutural",300,118,1,1,1,1],
  ["oPHr2LKZEMs","LUCIFEROUS ENTERPRISE EARTH ESPAÑOL VOCAL COVER BY AGREZ DRACA",282,119,1,1,1,0],
  ["zNCu6o4vgqM","HE EXIST by Agrez Draca COVER ESPAÑOL",199,120,1,1,1,1],
  ["J0Y-gZAgyhM","PRAY FOR PLAGUES BRING ME THE HORIZON COVER",257,121,1,1,1,0],
  ["YPIdLB3Uf7g","Ashamed to be human - Enterprise earth vocal cover by Agrez draca",170,122,1,1,1,0],
  ["jh0rdATx6m4","There Is No Tomorrow - Enterprise Earth Vocal Cover by Agrez Draca",232,123,1,1,1,0],
  ["ivx8wBjFpQA","The End Is Near - Mire Lore -  Vocal Cover",161,124,1,1,1,0],
  ["lkHuwqBC_lg","REANIMATE // DESINTEGRATE - VOCAL COVER (ENTERPRISE EARTH) BY AGREZ DRACA",365,125,1,1,1,0],
  ["sp7_PoWIOH0","Sleep Is for the Dead - (Enterprise Earth) - vocal cover by Agrez Draca",214,126,1,1,1,0],
  ["DsSaDW_hsa0","ARCADIA LIBRE ILUMINACIÓN  VOCAL COVER BY AGREZ DRACA (PLAYTROUGHT)",202,127,1,1,1,0],
  ["0AXpikP9GNo","BIOS HD - Arcadia libre VOCAL COVER PLAYTROUGHT By Agrez Draca",167,128,1,1,1,1],
  ["IUMTVGh8B8k","Rag'nBone Man - Human Vocal Cover by Agrez Draca (Alex terrible versión)",188,129,1,1,1,0],
  ["S6G2xJ0vA5M","BEHOLD MALEVOLENCE - ENTERPRISE EARTH - VOCAL COVER BY AGREZ DRACA",247,130,1,1,1,0],
  ["D3Z_OlG_yEg","THE FAILSAFE FALLACY - ENTERPRISE EARTH COVER BY AGREZ DRACA",286,131,1,1,1,0],
  ["K_5EK4LwQbA","SCARS OF MY PAST- ENTERPRISE EARTH COVER",352,132,1,1,1,0],
  ["1YZv8kt0RfE","SHUSH  dollar signs lies - Cover Demo Agrez Draca",41,133,1,1,1,0],
  ["G3neoL3GF60","SHUSH   DEMON WALKING IN DISGUISE COVER BY AGREZ DRACA",59,134,1,1,1,0],
  ["1SJtOOuWI3Q","SHUSH - EXTERMINATED THE LIBERATED (Vocal Cover By Agrez Draca)",171,135,1,1,1,0],
  ["ptZH6l5Knh8","the singularity ghostemane    Agrez Draca   Cover",137,136,1,1,1,0],
  ["SFVUE1DmV1w","Necropocalypse   Infant anihilator -  Agrez Draca - (Demo) Cover",260,137,1,1,1,0],
  ["8UoId_2-Yus","Dirty Stitches - Shush - Agrez Draca Cover",154,138,1,1,1,0],
  ["PRu-_BituLQ","Pain - Boy Harsher - Agrez Draca - Metal Vocal Cover",443,139,1,1,1,1],
  ["W9VhyM-5e2Q","SHUSH - DIRTY STITCHES - Agrez Draca Cover (Demo)",73,140,1,1,1,0],
  ["o_nC_bLrzvM","THE RUMBLING   SHINGEKI NO KYOJIN - THE FINAL SEASON - DEATHCORE COVER- AGREZ DRACA.",90,141,1,1,1,0],
  ["2lJs1hZkhU4","JEFF THE KILLER - DEATHCORE RAP (Cover #ZarcotGame)",174,142,1,1,1,1],
  ["OReahj-lizA","Dame mas Gasolina - Daddy Yankee AMV -  DeathCore Cover - Agrez Draca",71,143,1,1,1,0],
  ["6DtciCcy_fg","To The Hellfire  - Vocal Cover - Agrez Draca #LornaShore #ToTheHellfire #Deathcore #Metal #BlessYou",369,144,1,1,1,0],
  ["7AGciET7Y18","Las Personas - Quiero mi galleta - Cover - Agrez Draca.",166,145,1,1,1,0],
  ["bUlxOq5doMY","ORO NEGRO- Arcadia Libre - Agrez Draca Vocal Cover",171,146,1,1,1,1],
  ["TzjNrU__Ns0","Fothcrah - Hungry Lights - Cover Español Agrez & Ly jiji",310,147,1,1,1,1],
  ["J8J8uvqcSak","Arraigo -  Zamba Para Los Huerfanos Vocal cagado cover",184,148,1,1,1,1],
  ["HFnLggPpS14","Poppy - Fill the crown - Vocal Cover - Soundash & Agrez",223,149,1,1,1,0],
  ["Zy0dXI0VQjw","ARCADIA LIBRE - EL CREDO DE DARWIN (COVER)",268,150,1,1,1,1],
  ["GgrVM8r3Zhg","Arcadia Libre - Malicia Dub Remix - Vocal Cover - Agrez & Salvador",174,151,1,1,1,0],
  ["sG4tpevjX58","Andromeda Ghostemane Cover",115,152,1,1,1,0],
  ["zTqyoPR0ZFY","HE EXIS- ENTERPRISE EARTH Cover Metal Español ESPECIAL 100 suscriptores",199,153,1,1,1,1],
  ["XvYIPOUppAQ","SCYTHE GANG 666 - AK47 COVER",140,154,1,1,1,0],
  ["gQZHiPBdJPM","EE - 'He Exists' (One Take Vocal Metal Play Through) + Lyrics In Description",199,155,1,1,1,0],
  ["d0SrouJwsz4","SAVE MY SOUL - Big Bad Voodoo Daddy - Vocal Cover",265,156,1,1,1,1],
  ["qEbs-c-HSsY","ANDROMEDA- Ghostemane  (Vocal Cover)",126,157,1,1,1,0],
  ["w63rxeomXX8","Mercury - Ghostemane Metal Cover [[Español]]",126,158,1,1,1,1],
  ["sFBczPzKmxg","Tu nombre y el mío - Arraigo (cover)",164,159,1,1,1,0],
  ["DZq3ESwgWp4","GHOSTEMANE  DROWN   METAL VOCAL COVER",109,160,1,1,1,1],
  ["cW_2C7QahZs","#metal #deathcore #metalhead #trap #vocal #vocal #rap #gutural #rock #parati #deathmetal #blackmetal",165,161,1,1,1,1],
  ["1j08vOnIQy0","el final de tu secta #metal #deathcore #deathmetal #vocals",104,162,1,1,1,1],
  ["gFckiyQHsD0","condena asco46661 cover #metal #vocals #trap",112,163,1,1,1,1],
  ["ZHR7WO0YdbA","Asco46661 - XBLANCOXNEGROX cover #metal #vocals",176,164,1,1,1,1],
  ["eYArYQMWt9M","John dee ghostemane #metal #vocals #gutural #blackmetal #trap #ghostemane",166,165,1,1,1,1],
  ["Z3DLTTl56wY","TO THE HELLFIRE BREAKDOWN #metal #vocals #deathcore #lornashore #metalhead #deathmetal #gutural",57,166,1,1,1,1],
  ["wjF1TTt1Rss","Tempestad by Agrez Draca #metal #deathcore #vocals #blackmetal",160,167,1,1,1,1],
  ["Fw-achJ5fUw","Infernal Suffering Enterprise Earth Vocal Cover by Agrez Draca #metal #vocals #deathcore #metalcore",180,168,1,1,1,1],
  ["ogbfhToetkk","Impío by Agrez Draca #metal #deathcore #deathmetal #vocals #blackmetal #metalhead #vocal#music #rock",112,169,1,1,1,1],
  ["Zg2sz-ryEiw","Inhumano - Agrez Draca #metal #deathcore #vocals #metalhead #metalcore",136,170,1,1,1,1],
  ["Gk8qDx1uzxI","gutural demonstration #metal #deathcore #deathmetal #metalhead",50,171,1,1,1,0],
  ["RRIh1j7mMJU","NECROMANTE BY AGREZ DRACA #metal #deathcore #vocals #blackmetal #deathmetal #metalhead #metalcore",165,172,1,1,1,1],
  ["hajmWf_UXK4","We Are Inmortal Enterprise Earth Vocal Cover by Agrez Draca #metal #deathcore #vocals #deathmetal",61,173,1,1,1,1],
  ["H4NlDwYoUDc","EXPIACIÓN BY Agrez Draca #metal #vocals #deathcore #deathmetal",169,174,1,1,1,0],
  ["cWRFVWQHPpw","GUARDIAN BY AGREZ DRACA #metal #deathcore #vocals",180,175,1,1,1,1],
  ["JoJwE_Q0GzY","HE EXIST ESPAÑOL VOCAL COVER BY AGREZ DRACA #metal #deathcore #deathmetal #vocals #blackmetal #metaL",180,176,1,1,1,0],
  ["5LM6JuCDU7M","DEMIURGO DIOS FALSO BY AGREZ DRACA #musica #metal #rock #seguimi",164,177,1,1,1,1],
  ["mn_0XuLYBLo","PUTREFACTO BY AGREZ DRACA #metal #deathcore #deathmetal",172,178,1,1,1,0],
  ["AUmhLV2zfq8","Ashamed To Be Human - Enterprise Earth Vocal Cover by Agrez Draca",170,179,1,1,1,0],
  ["33T1Z9vvTAo","Inquisidor - ASCO46661 - Vocal Cover by Agrez Draca",90,180,1,1,1,0],
  ["JZI7OuM5GlA","Cover Gutural De La Canción; (The End Is Near - Mire Lore ) #metal #music #cover #rock #metalcore",60,181,1,1,1,0],
  ["6jcM2XFYN7s","Tarde de práctica vocal!! #metal #cover #music #song",19,182,1,1,1,0],
  ["oWIOkTtTChc","BISUTERIA ANSESTRAL  BY AGREZ DRACA",183,183,1,1,1,0],
  ["atCVkfmvGRg","PRISION DE HUESOS  BY AGREZ DRACA CANCION ORIGINAL",156,184,1,1,1,0],
  ["56wd9xSvZA8","MI PIEL PUTREFACTA ESPAÑOL  BY AGREZ DRACA (CANCION PROPIA ORIGINAL)",165,185,1,1,1,0],
  ["bBKOn8mynXc","FETUS ABERNUS BY AGREZ DRACA",249,186,1,1,1,0],
  ["y86kyxW8SHI","VOLUNTAD  BY AGREZ DRACA",360,187,1,1,1,0],
  ["GFIXQUL7v9k","IM HAPPY FARAON LOVE SHAYDI VOCAL COVR BY AGREZ DRACA",143,188,1,1,1,0],
  ["ArYjk0Hxh7I","SUGAR MOMMY  CAPELINE BY AGREZ  DRACA",120,189,1,1,1,0],
  ["ttOam0OFMWo","CABEZA DE PUERCO  BY AGREZ  DRACA",157,190,1,1,1,0],
  ["KhUaY_1UMBE","EMO BELLAKEO CAPELINE  BY AGREZ  DRACA",135,191,1,1,1,0],
  ["Sn7TvtSf3Ts","AURON LEONARDO DICAPRIO BY AGREZ  DRACA",206,192,1,1,1,0],
  ["ubN0_BZT1Fs","KECHU GUERRA ESPIRITUAL AGREZ  DRACA",155,193,1,1,1,0],
  ["UQHp808UpCc","SOLITARIO ENTREVISTA AGREZ  DRACA",586,194,1,1,1,0],
  ["zvtRSNvGFbQ","PERFECT WEAPON AGREZ  DRACA",261,195,1,1,1,0],
  ["lfAZisiYoro","THE LEGACY AGREZ  DRACA",301,196,1,1,1,0],
  ["lf2YLHCH_dk","MY NAME IS MURDERED AGREZ  DRACA",198,197,1,1,1,1],
  ["r8lnU0VWwDM","CRUDO AGREZ  DRACA",197,198,1,1,1,0],
  ["uuiT5cxrouU","STEVE VS HEROBRINE AGREZ  DRACA",146,199,1,1,1,1],
  ["CtjhVdp3GA4","BASADO AGREZ  DRACA",159,200,1,1,1,1],
  ["G3xBwW4ylws","GANGNAM STYLE AGREZ  DRACA",246,201,1,1,1,1],
  ["3cD4gcfUsNU","GHOSTEMANE VENOM  BY  AGREZ  DRACA",123,202,1,1,1,1],
  ["DMSL_gt_YJk","BROKEN BONES BY  AGREZ  DRACA",198,203,1,1,1,1],
  ["mEm-ePpaz1o","A LITTLE PIECE OF HEAVEN Agrez Draca",467,204,1,1,1,1],
  ["v-KvnHxpb4Q","MURMAIDER DETHLOCK Agrez Draca",204,205,1,1,1,1],
  ["HqFlMMvUkMY","Atroz Agrez Draca",155,206,1,1,1,1],
  ["M82gNUSjrvw","EXPIACIÓN  Agrez Draca",169,207,1,1,1,1],
  ["53jXUQtqtA8","OVERPASS // Enterprise Earth Agrez Draca",464,208,1,1,1,1],
  ["19l4Gp_bg2Y","NOW YOUVE GOT SOMETHING TO DIE FOR //  BY Agrez Draca",226,209,1,1,1,1],
  ["u1HKyEbzObc","YOUR BETRAYAL // BULLET FOR MY VALENTINE // BY Agrez Draca",293,210,1,1,1,1],
  ["GHS8bf6Mxv4","POLARIS // GHOSTEMANE // BY Agrez Draca",136,211,1,1,1,1],
  ["yC4Fsegay24","KING FOR A DAY // PIERCE THE EVIL // BY Agrez Draca",236,212,1,1,1,1],
  ["vURiNlmaZV4","CUSTODIOS MALDITOS  by Agrez Draca",180,213,1,1,1,0],
  ["GK7KxV0uRsc","CAUSA Y EFECTO by Agrez Draca",282,214,1,1,1,1],
  ["ljoR2JCtU4M","WAKING THE DEMON // BULLET FOR MY VALENTINE by Agrez Draca",248,215,1,1,1,1],
  ["OY79Bxwl8xs","NECROMANTE  by Agrez Draca",168,216,1,1,1,0],
  ["nYfbNoKxhqs","Daddy Yankee Dame más gasolina  by Agrez Draca",124,217,1,1,1,0],
  ["Q61Tbc3GFZ4","Ghostemane Squeeze by Agrez Draca",103,218,1,1,1,1],
  ["V4ny6uPJsqA","Toxic  - A static lullaby by Agrez Draca",202,219,1,1,1,1],
  ["KzbcaSMpv1w","Eyeless by Agrez Draca",239,220,1,1,1,1],
  ["MdQzfwUBdY8","wait and bleed by Agrez Draca",153,221,1,1,1,1],
  ["K_riSZU0caQ","AOV by Agrez Draca",337,222,1,1,1,1],
  ["uUfIPVu48Xg","carniceria  by Agrez Draca",220,223,1,1,1,1],
  ["GRqBuWEP_I0","luciferous nterprise Earth by Agrez Draca",335,224,1,1,1,1],
  ["vzWzGNfjsFU","Scars of my past  nterprise Earth by Agrez Draca",340,225,1,1,1,1],
  ["Xjg98lx7JPM","Nightffallen Enterprise Earth by Agrez Draca",171,226,1,1,1,1],
  ["Zx1yYXc8HQo","We are inmortal  by Agrez Draca",286,227,1,1,1,1],
  ["QF_6T5WGILk","We Are inmortal by Agrez Draca",291,228,1,1,1,0],
  ["yYhW3O4aWNI","Carnicería BY Agrez Draca",220,229,1,1,1,1],
  ["_pAt-bZ8ac0","Guardián - Agrez Draca",185,230,1,1,1,1],
  ["Si2J5TCuxng","demiurgo falso dios by Agrez Draca",215,231,1,1,1,1],
  ["woLbqsKKaZE","DECADENCIA by Agrez Draca",199,232,1,1,1,1],
  ["I1XK4FAzjoo","CARNICERÍA - Agrez Draca",220,233,1,1,1,1],
  ["AOzkq4d4ozQ","There is no Tomorrow Enterprise Earth acoustic versión by Agrez Draca",244,234,1,1,1,0],
  ["Fv7z9vj1IYw","Agrez Draca - Biceral Spatiotemporal Fluctuation.",156,235,1,1,1,0],
  ["XYRHC9U_niY","[Agrez Draca] \"Es Raro Soportar\" (trap type beat FREE)",135,236,1,1,1,0],
  ["Zg_uOt8dLVA","Agrez Draca  -  INSOMNIO - Dark Hard Trap Beat (Prod . Davisbeats)",154,237,1,1,1,0],
  ["MgqqhJtsEiE","Devastation  - Dark Hard Trap Beats 2021 -  Agrez Draca - Original",163,238,1,1,1,0],
  ["35qBbUVkGqc","Divinidad Mortal  -  Agrez Draca  - BEAT By (Prod. Blunt Christ).",172,239,1,1,1,0],
  ["8IOQH9zWVtw","CajetaRap  -  Agrez Draca  - Flow Dark (Pista de uso libre) #celaya",198,240,1,1,1,0],
  ["Pyuuh-_kZnQ","Destripando La Historia - Odín -  Hermanos Agrez",192,241,1,1,1,0],
  ["BLYzuTRQ4ow","En el rio - Arcadia Libre - Agrez Draca",286,242,1,1,1,1],
  ["pfjfTQ6racg","Hungry Lights - Fothcrah",274,243,1,1,1,1],  ["4uFWUpag9oI", "Mujer Poesia - VOCALES INFINITAS [CANCION OFICIAL] [Prod. Agrez Draca]", 210, 244, 1, 1, 1, 0, "youtube"],
];

let dbReadyPromise = null;
async function ensureDatabase(env) {
  if (!env.DB) return;
  if (!dbReadyPromise) {
    dbReadyPromise = (async () => {
      await env.DB.batch([
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS tracks (
          video_id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          duration_seconds INTEGER NOT NULL CHECK (duration_seconds BETWEEN 1 AND 86400),
          position INTEGER NOT NULL,
          visible INTEGER NOT NULL DEFAULT 1,
          in_rotation INTEGER NOT NULL DEFAULT 1,
          active INTEGER NOT NULL DEFAULT 1,
          vertical INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL DEFAULT (datetime('now')),
          updated_at TEXT NOT NULL DEFAULT (datetime('now'))
        )`),
        env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_tracks_position ON tracks(position)"),
        env.DB.prepare("CREATE TABLE IF NOT EXISTS login_attempts (ip TEXT NOT NULL, ts INTEGER NOT NULL)"),
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS skull_balances (
          ip_hash TEXT PRIMARY KEY,
          balance INTEGER NOT NULL DEFAULT 0 CHECK (balance >= 0),
          last_earn_at INTEGER NOT NULL DEFAULT 0,
          updated_at TEXT NOT NULL DEFAULT (datetime('now'))
        )`),
      ]);
      try { await env.DB.prepare("ALTER TABLE tracks ADD COLUMN source TEXT NOT NULL DEFAULT 'youtube'").run(); } catch (e) {}
      const insert = "INSERT OR IGNORE INTO tracks (video_id,title,duration_seconds,position,visible,in_rotation,active,vertical,source) VALUES (?,?,?,?,?,?,?,?,?)";
      await env.DB.prepare("UPDATE tracks SET title=? WHERE video_id=?").bind("The Tale of the Spice Begins – Infant Annihilator | Vocal cover deathcore de Agrez Draca","gS7_LCQfVmk").run().catch(()=>{}); for (let i = 0; i < SEED_TRACKS.length; i += 40) {
        await env.DB.batch(SEED_TRACKS.slice(i, i + 40).map((t) =>
          env.DB.prepare(insert).bind(t[0], t[1], t[2], t[3], t[4], t[5], t[6], t[7], t[8] || "youtube")));
      }
      await env.DB.prepare("DELETE FROM tracks WHERE COALESCE(source,'youtube')='tiktok'").run();
    })().catch((e) => { dbReadyPromise = null; throw e; });
  }
  return dbReadyPromise;
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extraHeaders },
  });
}
function error(message, status = 400) { return json({ ok: false, error: message }, status); }

function b64encode(bytes) {
  let s = ""; const arr = new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) s += String.fromCharCode(arr[i]);
  return btoa(s);
}
function b64decode(str) {
  const bin = atob(str); const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return arr;
}
async function hmacHex(secret, message) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0; for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function verifyPassword(password, stored) {
  const parts = String(stored || "").split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2") return false;
  const iterations = parseInt(parts[1], 10);
  if (!Number.isInteger(iterations) || iterations < 10000 || iterations > 2000000) return false;
  let salt, expected;
  try { salt = b64decode(parts[2]); expected = b64decode(parts[3]); } catch { return false; }
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, expected.length * 8);
  const got = new Uint8Array(bits);
  if (got.length !== expected.length) return false;
  let diff = 0; for (let i = 0; i < got.length; i++) diff |= got[i] ^ expected[i];
  return diff === 0;
}
async function makeSessionCookie(env) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const sig = await hmacHex(env.SESSION_SECRET, `panel:${exp}`);
  return `${SESSION_COOKIE}=${exp}.${sig}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}`;
}
async function isAuthenticated(request, env) {
  if (!env.SESSION_SECRET) return false;
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${SESSION_COOKIE}=([^;]+)`));
  if (!match) return false;
  const [expStr, sig] = decodeURIComponent(match[1]).split(".");
  const exp = parseInt(expStr, 10);
  if (!Number.isInteger(exp) || exp < Math.floor(Date.now() / 1000) || !sig) return false;
  const expected = await hmacHex(env.SESSION_SECRET, `panel:${exp}`);
  return timingSafeEqual(sig, expected);
}

function parseVideoId(input) {
  let raw = String(input || "").trim();
  if (VIDEO_ID_RE.test(raw)) return raw;
  const found = raw.match(/https?:\/\/[^\s"'<>]+|(?:www\.|m\.|music\.)?(?:youtube(?:-nocookie)?\.com|youtu\.be)\/[^\s"'<>]*/i);
  if (found) raw = found[0].replace(/[).,;!?]+$/, "");
  if (!/^https?:\/\//i.test(raw)) raw = "https://" + raw;
  try {
    const url = new URL(raw);
    const host = url.hostname.toLowerCase().replace(/^(www|m|music|gaming)\./, "");
    if (host === "youtu.be") { const id = url.pathname.split("/").filter(Boolean)[0]; if (VIDEO_ID_RE.test(id || "")) return id; }
    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const v = url.searchParams.get("v"); if (VIDEO_ID_RE.test(v || "")) return v;
      const seg = url.pathname.split("/").filter(Boolean);
      if (["shorts", "embed", "live", "v"].includes(seg[0]) && VIDEO_ID_RE.test(seg[1] || "")) return seg[1];
      if (seg.length === 1 && VIDEO_ID_RE.test(seg[0])) return seg[0];
    }
  } catch {  }
  return null;
}
function cleanTitle(t) { return String(t || "").replace(/\s+/g, " ").trim().slice(0, 300); }
function validDuration(d) { const n = Number(d); return Number.isInteger(n) && n >= 1 && n <= 86400 ? n : null; }
function flag(v, fallback) { if (v === undefined || v === null) return fallback; return v === true || v === 1 || v === "1" ? 1 : 0; }

function rowToTrack(r) {
  return {
    id: r.video_id, title: r.title, duration: r.duration_seconds,
    position: r.position, visible: !!r.visible, inRotation: !!r.in_rotation,
    active: !!r.active, vertical: !!r.vertical, source: r.source || "youtube",
    ratingCount: r.rating_count || 0,
    ratingAvg: r.rating_count ? Math.round((r.rating_avg || 0) * 10) / 10 : 0,
    supportTotal: r.support_total || 0,
  };
}

async function handlePublicTracks(env) {
  if (!env.DB) return error("Base de datos no enlazada todavía.", 503);
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS song_ratings (
      track_id TEXT NOT NULL, ip_hash TEXT NOT NULL,
      stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (track_id, ip_hash))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS song_supports (
      track_id TEXT PRIMARY KEY, total INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')))`),
  ]);
  const { results } = await env.DB.prepare(
    "SELECT t.video_id,t.title,t.duration_seconds,t.position,t.visible,t.in_rotation,t.active,t.vertical,COALESCE(t.source,'youtube') AS source," +
    "COALESCE(r.n,0) AS rating_count,COALESCE(r.avg,0) AS rating_avg,COALESCE(s.total,0) AS support_total " +
    "FROM tracks t " +
    "LEFT JOIN (SELECT track_id,COUNT(*) AS n,AVG(stars) AS avg FROM song_ratings GROUP BY track_id) r ON r.track_id=t.video_id " +
    "LEFT JOIN song_supports s ON s.track_id=t.video_id " +
    "WHERE t.active=1 AND t.visible=1 AND COALESCE(t.source,'youtube')<>'tiktok' ORDER BY t.position ASC, t.video_id ASC"
  ).all();
  const tracks = results.map(rowToTrack);
  if (!tracks.some((t) => t.inRotation)) return error("Sin canciones en rotación.", 503);
  return json({ ok: true, source: "d1", count: tracks.length, rotationCount: tracks.filter((t) => t.inRotation).length, tracks },
    200, { "cache-control": "no-store" });
}



const SOFT_WEIGHT_FROM_DAY=20811; // 2026-12-24 America/Merida; today stays frozen
// RECENT100_V1 (2026-12-23): los 100 YouTube mas recientes segun el orden
// real del catalogo (position ASC; sin fechas inventadas) pesan mas en la
// rotacion y los viejos menos, sin borrar ninguno. Solo YouTube. El factor
// multiplica el peso existente (Infant/ratings/calaveras/tope suave).
const RECENT100_V1={n:100,recentFactor:1.75,oldFactor:0.62,extrasCap:12};
function recent100Factor(v,rank){
 if(!v||(v.source&&v.source!=="youtube"))return 1;
 return rank<RECENT100_V1.n?RECENT100_V1.recentFactor:RECENT100_V1.oldFactor;
}
function liveWeight(v,cycle,rank){
 const rc=Math.max(0,+v.ratingCount||0),ra=Math.max(0,Math.min(5,+v.ratingAvg||0)),sup=Math.max(0,+v.supportTotal||0);
 if(cycle<SOFT_WEIGHT_FROM_DAY){
  let w=1;const t=String(v.title||"").toUpperCase();
  if(t.includes("INFANT ANNIHILATOR")||t.includes("INF4NT"))w+=0.3;
  if(rc>0&&ra>0)w+=((ra-3)/2)*0.9*Math.min(1,rc/8);
  if(sup>0)w+=Math.min(0.8,Math.log10(1+sup)*0.35);
  return Math.max(0.35,Math.min(3.2,w))*recent100Factor(v,rank);
 }
 // Soft bonus: each rating/support adds a shrinking decimal. The combined
 // bonus is logarithmic and hard-capped at +5% (weight 1.00 to 1.05), so
 // even 100+ ratings can never make a song dominate or repeat by weight.
 const ratingSignal=rc*(0.5+0.5*(ra/5));
 const supportSignal=Math.log2(1+sup);
 const signal=ratingSignal+supportSignal;
 const bonus=Math.min(0.05,0.05*Math.log1p(signal)/Math.log1p(100));
 return (1+bonus)*recent100Factor(v,rank);
}
function liveSeedHash(str){let h1=1779033703,h2=3144134277,h3=1013904242,h4=2773480762;for(let i=0;i<str.length;i++){const k=str.charCodeAt(i);h1=h2^Math.imul(h1^k,597399067);h2=h3^Math.imul(h2^k,2869860233);h3=h4^Math.imul(h3^k,951274213);h4=h1^Math.imul(h4^k,2716044179)}h1=Math.imul(h3^(h1>>>18),597399067);h2=Math.imul(h4^(h2>>>22),2869860233);h3=Math.imul(h1^(h3>>>17),951274213);h4=Math.imul(h2^(h4>>>19),2716044179);return(h1^h2^h3^h4)>>>0}
function liveRng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function computeLiveSequence(base,cycle,depth=0){
 const n=base.length,weights=base.map((v,i)=>liveWeight(v,cycle,i));
 const rng=liveRng(liveSeedHash("agrez4r|"+cycle+"|"+n+"|"+(base[0]?.id||"")+"|"+(base[n-1]?.id||"")));
 const order=base.map((v,i)=>({i,k:Math.pow(Math.max(rng(),1e-9),1/weights[i])})).sort((a,b)=>b.k-a.k).map(o=>o.i);
 const seq=order.map(i=>base[i]),seqW=order.map(i=>weights[i]),posOf=new Map(order.map((bi,p)=>[bi,p]));
 const extras=base.map((v,i)=>i).filter(i=>i<RECENT100_V1.n&&(!base[i].source||base[i].source==="youtube")).sort((a,b)=>liveSeedHash(base[b].id+"|recent100x|"+cycle)-liveSeedHash(base[a].id+"|recent100x|"+cycle));
 const victimPos=seq.map((v,p)=>p).filter(p=>p>=Math.floor(n*0.45)&&order[p]>=RECENT100_V1.n&&(!seq[p].source||seq[p].source==="youtube")).sort((a,b)=>seqW[a]-seqW[b]);
 const used=new Set();let added=0;
 for(const bi of extras){if(added>=RECENT100_V1.extrasCap)break;const cand=base[bi],candPos=posOf.get(bi);
  for(const p of victimPos){if(used.has(p))continue;if(Math.max(1,+seq[p].duration||0)!==Math.max(1,+cand.duration||0))continue;if(Math.abs(p-candPos)<24)continue;if(seq[p-1]?.id===cand.id||seq[p+1]?.id===cand.id)continue;seq[p]=cand;seqW[p]=weights[bi];used.add(p);added++;break}}
 if(!depth&&n>8){const prev=computeLiveSequence(base,cycle-1,1),last=prev[prev.length-1];if(last&&seq[0].id===last.id&&seq[7].id!==last.id){const tmp=seq[0];seq[0]=seq[7];seq[7]=tmp}}
 return seq;
}
async function frozenLiveCycle(env,base,cycle,total){
 await env.DB.prepare("CREATE TABLE IF NOT EXISTS live_cycles (cycle INTEGER PRIMARY KEY,total INTEGER NOT NULL,sequence_json TEXT NOT NULL,created_at INTEGER NOT NULL)").run();
 const row=await env.DB.prepare("SELECT total,sequence_json FROM live_cycles WHERE cycle=?").bind(cycle).first();
 if(row){try{const rawSeq=JSON.parse(row.sequence_json);const seq=rawSeq.filter(v=>v&&v.source!=="tiktok"&&+v.duration>0&&+v.duration<=900);if(Array.isArray(seq)&&seq.length&&seq.length===rawSeq.length)return seq}catch{}}
 const seq=computeLiveSequence(base.filter(v=>v.source!=="tiktok"),cycle).map(v=>({id:v.id,title:v.title,duration:Math.max(1,+v.duration||0),vertical:!!v.vertical,source:"youtube"}));
 const seqTotal=seq.reduce((a,v)=>a+Math.max(1,+v.duration||0),0);
 await env.DB.prepare("INSERT INTO live_cycles (cycle,total,sequence_json,created_at) VALUES (?,?,?,?) ON CONFLICT(cycle) DO UPDATE SET total=excluded.total,sequence_json=excluded.sequence_json,created_at=excluded.created_at").bind(cycle,seqTotal,JSON.stringify(seq),Date.now()).run();
 const saved=await env.DB.prepare("SELECT sequence_json FROM live_cycles WHERE cycle=?").bind(cycle).first();
 return saved?JSON.parse(saved.sequence_json):seq;
}
const MASTER_TZ="America/Merida",MASTER_UTC_OFFSET_SEC=-21600;
/* oleada5ct ancla epoch inamovible: punto de partida fisico fijo del
   cronometro mundial. 21600000 ms = 1970-01-01T06:00:00.000Z, la
   medianoche America/Merida de la rejilla diaria vigente: formalizarla
   no mueve ni un segundo la cola, el titulo ni el offset actuales.
   Nunca cambiar este valor: todos los dispositivos enlazan el mismo
   metronomo (tick de 1 s desde el ancla) y solo estiman su desfase. */
const MASTER_ANCHOR_EPOCH_MS=21600000,MASTER_TICK_MS=1000;
function masterDayStartSec(sec){return Math.floor((sec+MASTER_UTC_OFFSET_SEC)/86400)*86400-MASTER_UTC_OFFSET_SEC}
function masterDayIndex(sec){return Math.floor((sec+MASTER_UTC_OFFSET_SEC)/86400)}
function masterClock(nowMs){
 const elapsedMs=nowMs-MASTER_ANCHOR_EPOCH_MS;
 const tickIndex=Math.floor(elapsedMs/MASTER_TICK_MS);
 const dayIndex=masterDayIndex(nowMs/1000),dayStartSec=masterDayStartSec(nowMs/1000);
 return {anchorEpochMs:MASTER_ANCHOR_EPOCH_MS,anchorIso:new Date(MASTER_ANCHOR_EPOCH_MS).toISOString(),
  anchor:"immutable-epoch",timezone:MASTER_TZ,elapsedMs,
  dayIndex,dayStartSec,dayStartMs:dayStartSec*1000,
  daySecond:Math.floor(nowMs/1000-dayStartSec)+1,dayOffsetSec:nowMs/1000-dayStartSec,
  metronome:{tickMs:MASTER_TICK_MS,tickIndex,phaseMs:elapsedMs-tickIndex*MASTER_TICK_MS,
   tickStartMs:MASTER_ANCHOR_EPOCH_MS+tickIndex*MASTER_TICK_MS,
   nextTickMs:MASTER_ANCHOR_EPOCH_MS+(tickIndex+1)*MASTER_TICK_MS}};
}
async function rotationBase(env){
 const {results}=await env.DB.prepare("SELECT t.video_id,t.title,t.duration_seconds,t.position,t.visible,t.in_rotation,t.active,t.vertical,COALESCE(t.source,'youtube') AS source,COALESCE(r.n,0) AS rating_count,COALESCE(r.avg,0) AS rating_avg,COALESCE(s.total,0) AS support_total FROM tracks t LEFT JOIN (SELECT track_id,COUNT(*) AS n,AVG(stars) AS avg FROM song_ratings GROUP BY track_id) r ON r.track_id=t.video_id LEFT JOIN song_supports s ON s.track_id=t.video_id WHERE t.active=1 AND t.visible=1 AND t.in_rotation=1 AND COALESCE(t.source,'youtube')<>'tiktok' AND t.duration_seconds<=900 ORDER BY t.position ASC,t.video_id ASC").all();
 return results.map(rowToTrack);
}
async function masterDaySequence(env,base,dayIndex){
 const baseTotal=base.reduce((a,v)=>a+Math.max(1,+v.duration||0),0);
 const seq=await frozenLiveCycle(env,base,dayIndex,baseTotal);
 const starts=[];let acc=0;for(const v of seq){starts.push(acc);acc+=Math.max(1,+v.duration||0)}
 return{seq,starts,total:acc};
}
let masterRequestsReadyPromise = null;
async function ensureMasterRequests(env) { // [cola-v2] memoizado por isolate
  if (!masterRequestsReadyPromise) {
    masterRequestsReadyPromise = (async () => {
      // Tabla legada intacta: es la fuente de migracion y el respaldo.
      await env.DB.prepare(`CREATE TABLE IF NOT EXISTS master_requests (
        slot_start INTEGER PRIMARY KEY,seq INTEGER NOT NULL UNIQUE,
        video_key TEXT NOT NULL,video_id TEXT NOT NULL,video_source TEXT NOT NULL DEFAULT 'youtube',
        title TEXT NOT NULL DEFAULT '',author TEXT NOT NULL DEFAULT '',thumb TEXT NOT NULL DEFAULT '',
        duration INTEGER NOT NULL DEFAULT 180,slot_duration INTEGER NOT NULL DEFAULT 180,
        requester_id TEXT NOT NULL DEFAULT '',surface TEXT NOT NULL DEFAULT 'web',
        created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,request_count INTEGER NOT NULL DEFAULT 1)`).run();
      // [cola-v2] La cola real vive en v2: id AUTOINCREMENT = seq FIFO,
      // slot_start anulable (lista de espera), clase de prioridad,
      // sesion solicitante, heartbeat y estado explicito. D1 es SQLite:
      // los indices unicos parciales de abajo estan soportados.
      await env.DB.batch([
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS master_requests_v2 (
          id INTEGER PRIMARY KEY AUTOINCREMENT,seq INTEGER NOT NULL DEFAULT 0,
          video_key TEXT NOT NULL,video_id TEXT NOT NULL,video_source TEXT NOT NULL DEFAULT 'youtube',
          title TEXT NOT NULL DEFAULT '',author TEXT NOT NULL DEFAULT '',thumb TEXT NOT NULL DEFAULT '',
          duration INTEGER NOT NULL DEFAULT 180,
          slot_start INTEGER,slot_duration INTEGER NOT NULL DEFAULT 180,prev_slot_start INTEGER,
          status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN
            ('waiting','playing','waitlist','done','cancelled','superseded','expired')),
          priority_class INTEGER NOT NULL DEFAULT 1 CHECK (priority_class IN (0,1)),
          target_offset INTEGER NOT NULL DEFAULT 0,
          session_id TEXT NOT NULL DEFAULT '',requester_id TEXT NOT NULL DEFAULT '',
          surface TEXT NOT NULL DEFAULT 'web',committed INTEGER NOT NULL DEFAULT 0,
          idem_key TEXT NOT NULL DEFAULT '',entitlement_id TEXT NOT NULL DEFAULT '',
          created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,last_seen_at INTEGER NOT NULL,
          request_count INTEGER NOT NULL DEFAULT 1)`),
        // Un video, una entrada activa (la mas temprana manda).
        env.DB.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS idx_mrq2_active_video
          ON master_requests_v2(video_key)
          WHERE status IN ('waiting','playing','waitlist')`),
        // Un slot, una entrada.
        env.DB.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS idx_mrq2_active_slot
          ON master_requests_v2(slot_start)
          WHERE slot_start IS NOT NULL AND status IN ('waiting','playing')`),
        env.DB.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS idx_mrq2_idem
          ON master_requests_v2(idem_key) WHERE idem_key<>''`),
        env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_mrq2_order
          ON master_requests_v2(status,priority_class,id)`),
        // Reclamos: quien pidio cada entrada. La entrada sobrevive
        // mientras quede un reclamo vivo; una activa por sesion.
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS queue_claims (
          entry_id INTEGER NOT NULL,session_id TEXT NOT NULL,
          active INTEGER NOT NULL DEFAULT 1,
          created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,last_seen_at INTEGER NOT NULL,
          PRIMARY KEY (entry_id,session_id))`),
        env.DB.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS idx_queue_claims_one_active
          ON queue_claims(session_id) WHERE active=1`),
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS queue_sessions (
          session_id TEXT PRIMARY KEY,surface TEXT NOT NULL DEFAULT 'web',
          first_seen_at INTEGER NOT NULL,last_seen_at INTEGER NOT NULL)`),
        // Idempotencia: una intencion del cliente, un resultado.
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS queue_idempotency (
          session_id TEXT NOT NULL,idem_key TEXT NOT NULL,
          video_key TEXT NOT NULL DEFAULT '',entitlement_id TEXT NOT NULL DEFAULT '',
          entry_id INTEGER,created_at INTEGER NOT NULL,
          PRIMARY KEY (session_id,idem_key))`),
        // Derecho a prioridad: SOLO lo emite el servidor tras pago
        // verificado (ver op queue-entitlement). El cliente nunca se
        // declara pagado: preferredOffset/free/paid se ignoran.
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS queue_entitlements (
          id TEXT PRIMARY KEY,session_id TEXT NOT NULL,
          priority_class INTEGER NOT NULL DEFAULT 0,
          cost_paid_skulls INTEGER NOT NULL DEFAULT 0,target_offset INTEGER NOT NULL DEFAULT 1,
          status TEXT NOT NULL DEFAULT 'issued' CHECK (status IN
            ('issued','redeemed','expired','refund_pending','refunded')),
          provider TEXT NOT NULL DEFAULT '',provider_event_id TEXT NOT NULL DEFAULT '',
          created_at INTEGER NOT NULL,expires_at INTEGER NOT NULL,
          redeemed_at INTEGER,redeemed_entry_id INTEGER)`),
        env.DB.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS idx_queue_ent_provider
          ON queue_entitlements(provider,provider_event_id)
          WHERE provider_event_id<>''`),
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS queue_debits (
          id TEXT PRIMARY KEY,session_id TEXT NOT NULL,cost INTEGER NOT NULL,
          paid_part INTEGER NOT NULL DEFAULT 0,skull_key TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'pending',
          created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL)`),
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS queue_meta (
          k TEXT PRIMARY KEY,v INTEGER NOT NULL)`),
        // Migracion unica desde la tabla legada. OR IGNORE + indice
        // parcial de video: si habia duplicados gana el slot mas
        // temprano. Clase gratis (lo legado no es pago verificable),
        // gracia de desconexion desde ahora, sesion legacy:<requester>.
        env.DB.prepare(`INSERT OR IGNORE INTO master_requests_v2
          (id,seq,video_key,video_id,video_source,title,author,thumb,duration,
           slot_start,slot_duration,status,priority_class,session_id,requester_id,
           surface,created_at,updated_at,last_seen_at,request_count)
          SELECT seq,seq,video_key,video_id,video_source,title,author,thumb,duration,
           slot_start,slot_duration,
           CASE WHEN slot_start<=unixepoch() THEN 'playing' ELSE 'waiting' END,
           1,'legacy:'||requester_id,requester_id,surface,
           created_at,updated_at,unixepoch(),request_count
          FROM master_requests
          WHERE slot_start+slot_duration>unixepoch()
            AND NOT EXISTS (SELECT 1 FROM queue_meta WHERE k='migrated_v2')
          ORDER BY slot_start ASC`),
        env.DB.prepare(`INSERT OR IGNORE INTO queue_meta (k,v)
          VALUES ('migrated_v2',unixepoch())`),
      ]);
    })().catch((e) => { masterRequestsReadyPromise = null; throw e; });
  }
  return masterRequestsReadyPromise;
}

async function masterTimeline(env,base,sec,fromK=-2,toK=13){
 const dayStart=masterDayStartSec(sec),dayIndex=masterDayIndex(sec),dayOffset=sec-dayStart;
 let day=await masterDaySequence(env,base,dayIndex);
 let rep=day.total>0?Math.floor(dayOffset/day.total):0;
 let repOffset=dayOffset-rep*day.total;
 let index=0;while(index+1<day.seq.length&&day.starts[index+1]<=repOffset)index++;
 // Build raw slots around current, resetting at each local midnight.
 const raw=[];let curDayIndex=dayIndex,curDayStart=dayStart,curRep=rep,curIndex=index,curDay=day;
 // step back to fromK
 for(let k=0;k>fromK;k--){
   curIndex--;
   if(curIndex<0){curRep--;if(curRep<0){curDayIndex--;curDayStart-=86400;curDay=await masterDaySequence(env,base,curDayIndex);curRep=Math.max(0,Math.ceil(86400/curDay.total)-1)}else curDay=await masterDaySequence(env,base,curDayIndex);curIndex=curDay.seq.length-1}
 }
 for(let k=0;k<fromK;k++){
   curIndex++;
   if(curIndex>=curDay.seq.length){curIndex=0;curRep++;
     if(curRep*curDay.total>=86400){curDayIndex++;curDayStart+=86400;curRep=0;curDay=await masterDaySequence(env,base,curDayIndex)}}
 }
 for(let k=fromK;k<=toK;k++){
   const video=curDay.seq[curIndex];
   const startSec=curDayStart+curRep*curDay.total+curDay.starts[curIndex];
   const dayEnd=curDayStart+86400;
   const duration=Math.max(1,Math.min(Math.max(1,+video.duration||0),dayEnd-startSec));
   raw.push({cycle:curDayIndex,dayIndex:curDayIndex,repetition:curRep,index:curIndex,
     sequence:curDayIndex*100000+curRep*1000+curIndex,slot:curDayIndex*100000+curRep*1000+curIndex,
     startSec,duration,video:{...video,duration}});
   curIndex++;
   if(curIndex>=curDay.seq.length){curIndex=0;curRep++;
     if(curRep*curDay.total>=86400){curDayIndex++;curDayStart+=86400;curRep=0;curDay=await masterDaySequence(env,base,curDayIndex)}}
 }
 // Merge only requests pre-scheduled into future master slots. A request
 // never moves, replaces or retitles the slot already on air.
 await ensureMasterRequests(env);
 const lo=Math.floor(raw[0].startSec),hi=Math.ceil(raw[raw.length-1].startSec+raw[raw.length-1].duration);
 const {results}=await env.DB.prepare("SELECT * FROM master_requests_v2 WHERE status IN ('waiting','playing') AND video_source<>'tiktok' AND slot_start>=? AND slot_start<? ORDER BY slot_start ASC").bind(lo,hi).all();
 const bySlot=new Map((results||[]).map(r=>[Number(r.slot_start),r]));
 for(const slot of raw){
   const r=bySlot.get(Math.round(slot.startSec));
   if(r&&slot.startSec>sec-86400){
     slot.video={id:r.video_id,source:r.video_source,title:r.title,author:r.author,thumb:r.thumb,
       duration:slot.duration,originalDuration:Number(r.duration)||slot.duration,queued:true,shared:true,seq:Number(r.seq)};
     slot.scheduledRequest=true;
   }
 }
 const current=raw.find(x=>sec>=x.startSec&&sec<x.startSec+x.duration)||raw[Math.max(0,-fromK)];
 return{window:raw,current,dayStart,dayIndex,dayOffset,cycleSeconds:day.total};
}
let __liveBaseCache={at:0,base:null},__liveSchemaReady=false;
async function masterQueueVersion(env){
 try{await ensureMasterRequests(env);const r=await env.DB.prepare("SELECT COALESCE(MAX(updated_at),0) AS v,COUNT(*) AS n FROM master_requests_v2").first();return Number(r.v||0)*1000+Number(r.n||0)}catch(e){return 0}
}
async function masterDayHistory(env,base,dayIndex){
 const dayStart=dayIndex*86400-MASTER_UTC_OFFSET_SEC;
 const day=await masterDaySequence(env,base,dayIndex);
 const slots=[];let rep=0;
 while(rep*day.total<86400){
  for(let i=0;i<day.seq.length;i++){
   const startSec=dayStart+rep*day.total+day.starts[i];
   if(startSec>=dayStart+86400)break;
   const duration=Math.max(1,Math.min(Math.max(1,+day.seq[i].duration||0),dayStart+86400-startSec));
   slots.push({sequence:dayIndex*100000+rep*1000+i,index:i,repetition:rep,startSec,endSec:startSec+duration,
     startMs:Math.round(startSec*1000),endMs:Math.round((startSec+duration)*1000),duration,video:{...day.seq[i],duration}});
  }
  rep++;
 }
 await ensureMasterRequests(env);
 const {results}=await env.DB.prepare("SELECT * FROM master_requests_v2 WHERE status IN ('waiting','playing') AND video_source<>'tiktok' AND slot_start>=? AND slot_start<? ORDER BY slot_start ASC").bind(dayStart,dayStart+86400).all();
 const bySlot=new Map((results||[]).map(r=>[Number(r.slot_start),r]));
 for(const slot of slots){const r=bySlot.get(Math.round(slot.startSec));
  if(r){slot.video={id:r.video_id,source:r.video_source,title:r.title,author:r.author,thumb:r.thumb,duration:slot.duration,originalDuration:Number(r.duration)||slot.duration,queued:true,shared:true,seq:Number(r.seq)};slot.scheduledRequest=true}}
 return{dayIndex,dayStartSec:dayStart,dayEndSec:dayStart+86400,timezone:MASTER_TZ,cycleSeconds:day.total,slots};
}
async function handleHistory(env,url){
 if(!env.DB)return error("Base de datos no enlazada todavía.",503);
 let base=__liveBaseCache.base;
 if(!base||Date.now()-__liveBaseCache.at>60000){base=await rotationBase(env);__liveBaseCache={at:Date.now(),base}}
 if(!base.length)return error("Sin canciones en rotación.",503);
 const nowMs=Date.now(),sec=nowMs/1000;
 const want=parseInt(url.searchParams.get("day")||"",10);
 const dayIndex=Number.isFinite(want)?want:masterDayIndex(sec);
 const hist=await masterDayHistory(env,base,dayIndex);
 const queueVersion=await masterQueueVersion(env);
 return json({ok:true,source:"master-history",serverNowMs:nowMs,queueVersion,...hist},200,
  {"cache-control":"public, max-age=0, s-maxage=30, stale-while-revalidate=60",...VISITS_CORS});
}
let __liveCache = { at: 0, tl: null, queueVersion: 0, counter: null };
async function handleLive(env) {
  /* oleada5ci-contador-sync: una sola senal maestra para web/app/widget.
     La ventana/cola se cachea 10 s en el isolate (D1 no se toca por
     cliente), pero serverNowMs/offset/current se recalculan frescos en
     cada respuesta: nadie recibe un segundo viejo de cache de borde. */
  if (!env.DB) return json({ ok: false, code: "live_unavailable", retryAfterSec: 30 },
    503, { ...VISITS_CORS, "retry-after": "30" });
  try {
    if (!__liveSchemaReady) { __liveSchemaReady = true; await env.DB.batch([
      env.DB.prepare("CREATE TABLE IF NOT EXISTS song_ratings (track_id TEXT NOT NULL,ip_hash TEXT NOT NULL,stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),updated_at TEXT NOT NULL DEFAULT (datetime('now')),PRIMARY KEY (track_id,ip_hash))"),
      env.DB.prepare("CREATE TABLE IF NOT EXISTS song_supports (track_id TEXT PRIMARY KEY,total INTEGER NOT NULL DEFAULT 0,updated_at TEXT NOT NULL DEFAULT (datetime('now')))")]); }
    const serverNowMs = Date.now(), sec = serverNowMs / 1000;
    let tl = __liveCache.tl;
    const covers = tl && tl.window && tl.window.length &&
      sec >= tl.window[0].startSec && sec < tl.window[tl.window.length - 1].startSec + tl.window[tl.window.length - 1].duration;
    if (!tl || !covers || serverNowMs - __liveCache.at > 10000) {
      let base = __liveBaseCache.base;
      if (!base || Date.now() - __liveBaseCache.at > 60000) { base = await rotationBase(env); __liveBaseCache = { at: Date.now(), base }; }
      if (!base.length) return error("Sin canciones en rotación.", 503);
      try { await reconcileQueue(env, base, Math.floor(sec), false); } catch (e) {}
      tl = await masterTimeline(env, base, sec, -40, 109); /* oleada5ct: rotacion oculta de 100 */
      const queueVersion = await masterQueueVersion(env);
      __liveCache = { at: serverNowMs, tl, queueVersion, counter: __liveCache.counter };
    }
    try { await ensureCounter(env); __liveCache.counter = await counterSnapshot(env); } catch (e) {}
    const current = tl.window.find(x => sec >= x.startSec && sec < x.startSec + x.duration) || tl.current;
    const queue = tl.window.filter(x => x.sequence >= current.sequence).slice(0, 10).map(x => x.video);
    const slotOut = x => ({ sequence: x.sequence, index: x.index, startSec: x.startSec, endSec: x.startSec + x.duration,
      startMs: Math.round(x.startSec * 1000), endMs: Math.round((x.startSec + x.duration) * 1000), duration: x.duration,
      anchorOffsetMs: Math.round(x.startSec * 1000) - MASTER_ANCHOR_EPOCH_MS,
      tickIndex: Math.floor((Math.round(x.startSec * 1000) - MASTER_ANCHOR_EPOCH_MS) / MASTER_TICK_MS),
      scheduledRequest: !!x.scheduledRequest, video: x.video });
    /* oleada5ct manifiesto de reconocimiento de cola: visible de 10 y
       rotacion oculta de 100 en total. Solo metadatos y miniatura propia
       por posicion para que el dispositivo visitante precargue en
       subcarriles internos. Nunca MP4, nunca guardar video, nunca
       invadir almacenamiento: el contenido lo hace streaming cada
       dispositivo real desde su IP con el reproductor oficial. */
    const prefetchEntry = (x, i, scope) => ({
      position: i + 1, scope, id: x.video.id, title: x.video.title, duration: x.duration,
      startMs: Math.round(x.startSec * 1000), endMs: Math.round((x.startSec + x.duration) * 1000),
      anchorOffsetMs: Math.round(x.startSec * 1000) - MASTER_ANCHOR_EPOCH_MS,
      thumb: x.video.thumb || ("/assets/miniaturas/" + x.video.id + ".webp") });
    const futureSlots = tl.window.filter(x => x.sequence >= current.sequence);
    const prefetch = {
      visible: futureSlots.slice(0, 10).map((x, i) => prefetchEntry(x, i, "visible")),
      hidden: futureSlots.slice(10, 100).map((x, i) => prefetchEntry(x, i + 10, "hidden")),
      rotationTotal: Math.min(100, futureSlots.length),
      policy: { noVideoDownload: true, noMp4: true, noVideoStorage: true,
        lanes: ["metadata", "thumbs", "connections", "official-player"],
        note: "Precarga solo metadatos, miniaturas propias y conexiones; sin MP4 ni video guardado.",
        audit: { officialMetadata: true, consentRequired: true, anonymousAggregate: true,
          noFingerprint: true, noSocialEconomicContext: true, noVideoStorage: true,
          endpoint: "/api/audit/durations" } } };
    return json({ ok: true, source: "master-cloudflare", hosting: "cloudflare-pages-worker-d1",
      serverNowMs, generatedAtMs: serverNowMs, serverRecvMs: serverNowMs, serverSendMs: Date.now(), queueVersion: __liveCache.queueVersion,
      counter: __liveCache.counter,
      master: masterClock(serverNowMs), prefetch,
      delivery: { mode: "direct-client-stream", source: "youtube-official-player",
        note: "Cada dispositivo real hace streaming desde su IP; el servidor solo manda ancla, metronomo, cola y metadatos." },
      cycle: tl.dayIndex, cycleSeconds: tl.cycleSeconds, sequence: current.sequence, index: current.index,
      offset: sec - current.startSec, startSec: current.startSec, nextBoundaryMs: (current.startSec + current.duration) * 1000,
      current: current.video, queue, window: tl.window,
      history: tl.window.filter(x => x.sequence < current.sequence).map(slotOut),
      future: tl.window.filter(x => x.sequence >= current.sequence).map(slotOut),
      historyUrl: "/api/history?day=" + tl.dayIndex }, 200,
      { "cache-control": "no-store", ...VISITS_CORS });
  } catch (e) {
    /* Cuota D1: el cliente sigue con su ultima ventana conocida y
       reintenta con backoff; no se inventa cancion ni segundo. */
    return json({ ok: false, code: "live_unavailable", retryAfterSec: 30 },
      503, { ...VISITS_CORS, "retry-after": "30" });
  }
}

async function handleWidgetData(env) {
  /* oleada5ci-contador-sync: el widget del sistema lee la misma senal
     maestra que web/app (antes: texto estatico). El periodo de
     refresco lo impone el sistema operativo, no esta ruta. */
  try {
    const r = await handleLive(env);
    const d = await r.json();
    if (d && d.ok && d.current) {
      const fmt = s => Math.floor(Math.max(0, s) / 60) + ":" + String(Math.floor(Math.max(0, s)) % 60).padStart(2, "0");
      const next = d.queue && d.queue[1] ? d.queue[1].title : "";
      return json({ title: d.current.title || "Radio Agrez Draca en vivo",
        subtitle: "En vivo · " + fmt(d.offset || 0) + " / " + fmt(d.current.duration || 0) +
          (next ? " · Sigue: " + next : ""),
        action: "Escuchar la radio" }, 200,
        { "cache-control": "public, max-age=0, s-maxage=15, stale-while-revalidate=30", ...VISITS_CORS });
    }
  } catch (e) {}
  return json({ title: "Radio Agrez Draca en vivo",
    subtitle: "Micrófono abierto 24/7 · Tu voz, tu arte, tu momento",
    action: "Escuchar la radio" }, 200,
    { "cache-control": "public, max-age=0, s-maxage=15, stale-while-revalidate=30", ...VISITS_CORS });
}

async function handleLogin(request, env) {
  if (!env.DB) return error("Base de datos no enlazada todavía.", 503);
  if (!env.ADMIN_PASSWORD_HASH || !env.SESSION_SECRET)
    return error("Panel sin configurar: faltan los secretos ADMIN_PASSWORD_HASH y SESSION_SECRET en Cloudflare Pages.", 503);
  let body; try { body = await request.json(); } catch { return error("Datos inválidos."); }
  const password = String(body.password || "");
  if (!password || password.length > 200) return error("Escribe tu contraseña.");
  const ip = request.headers.get("cf-connecting-ip") || "local";
  const now = Math.floor(Date.now() / 1000);
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS login_attempts (ip TEXT NOT NULL, ts INTEGER NOT NULL)").run();
  const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM login_attempts WHERE ip=? AND ts>?")
    .bind(ip, now - LOGIN_WINDOW_SECONDS).first();
  if (recent && recent.n >= LOGIN_MAX_ATTEMPTS)
    return error("Demasiados intentos. Espera 15 minutos y vuelve a intentar.", 429);
  const ok = await verifyPassword(password, env.ADMIN_PASSWORD_HASH);
  if (!ok) {
    await env.DB.prepare("INSERT INTO login_attempts (ip, ts) VALUES (?,?)").bind(ip, now).run();
    return error("Contraseña incorrecta.", 401);
  }
  await env.DB.prepare("DELETE FROM login_attempts WHERE ip=?").bind(ip).run();
  return json({ ok: true }, 200, { "set-cookie": await makeSessionCookie(env) });
}

async function adminList(env) {
  const { results } = await env.DB.prepare(
    "SELECT video_id,title,duration_seconds,position,visible,in_rotation,active,vertical FROM tracks ORDER BY position ASC, video_id ASC"
  ).all();
  return json({ ok: true, tracks: results.map(rowToTrack) });
}

async function adminCreate(request, env) {
  let body; try { body = await request.json(); } catch { return error("Datos inválidos."); }
  const id = parseVideoId(body.url || body.id || body.video_id);
  if (!id) return error("Enlace o ID de YouTube inválido. Pega el enlace completo del video.");
  const title = cleanTitle(body.title);
  if (!title) return error("Escribe el título de la canción.");
  const duration = validDuration(body.duration ?? body.duration_seconds);
  if (duration === null) return error("Duración inválida: escribe los segundos totales, por ejemplo 214.");
  const exists = await env.DB.prepare("SELECT video_id FROM tracks WHERE video_id=?").bind(id).first();
  if (exists) return error("Esa canción ya está en la lista. Búscala y actívala si estaba apagada.", 409);
  let position = Number(body.position);
  if (!Number.isInteger(position) || position < 1) {
    const max = await env.DB.prepare("SELECT COALESCE(MAX(position),0) AS m FROM tracks").first();
    position = (max ? max.m : 0) + 1;
  } else {
    await env.DB.prepare("UPDATE tracks SET position=position+1 WHERE position>=?").bind(position).run();
  }
  const now = new Date().toISOString();
  await env.DB.prepare(
    "INSERT INTO tracks (video_id,title,duration_seconds,position,visible,in_rotation,active,vertical,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?)"
  ).bind(id, title, duration, position, flag(body.visible, 1), flag(body.inRotation ?? body.in_rotation, 1),
    flag(body.active, 1), flag(body.vertical, 0), now, now).run();
  return json({ ok: true, id, position }, 201);
}

async function adminUpdate(request, env, id) {
  if (!VIDEO_ID_RE.test(id)) return error("ID inválido.");
  let body; try { body = await request.json(); } catch { return error("Datos inválidos."); }
  const current = await env.DB.prepare("SELECT * FROM tracks WHERE video_id=?").bind(id).first();
  if (!current) return error("Canción no encontrada.", 404);
  const title = body.title !== undefined ? cleanTitle(body.title) : current.title;
  if (!title) return error("El título no puede quedar vacío.");
  const duration = body.duration !== undefined || body.duration_seconds !== undefined
    ? validDuration(body.duration ?? body.duration_seconds) : current.duration_seconds;
  if (duration === null) return error("Duración inválida: escribe los segundos totales.");
  let position = current.position;
  if (body.position !== undefined) {
    position = Number(body.position);
    if (!Number.isInteger(position) || position < 1 || position > 100000) return error("Posición inválida.");
    if (position !== current.position) {
      if (position < current.position)
        await env.DB.prepare("UPDATE tracks SET position=position+1 WHERE position>=? AND position<?").bind(position, current.position).run();
      else
        await env.DB.prepare("UPDATE tracks SET position=position-1 WHERE position>? AND position<=?").bind(current.position, position).run();
    }
  }
  await env.DB.prepare(
    "UPDATE tracks SET title=?,duration_seconds=?,position=?,visible=?,in_rotation=?,active=?,vertical=?,updated_at=? WHERE video_id=?"
  ).bind(title, duration, position,
    flag(body.visible, current.visible), flag(body.inRotation ?? body.in_rotation, current.in_rotation),
    flag(body.active, current.active), flag(body.vertical, current.vertical),
    new Date().toISOString(), id).run();
  return json({ ok: true, id });
}

async function adminMove(request, env, id) {
  if (!VIDEO_ID_RE.test(id)) return error("ID inválido.");
  let body; try { body = await request.json(); } catch { return error("Datos inválidos."); }
  const direction = body.direction === -1 || body.direction === "-1" ? -1 : body.direction === 1 || body.direction === "1" ? 1 : 0;
  if (!direction) return error("Dirección inválida.");
  const current = await env.DB.prepare("SELECT video_id,position FROM tracks WHERE video_id=?").bind(id).first();
  if (!current) return error("Canción no encontrada.", 404);
  const neighbor = direction < 0
    ? await env.DB.prepare("SELECT video_id,position FROM tracks WHERE position<? ORDER BY position DESC LIMIT 1").bind(current.position).first()
    : await env.DB.prepare("SELECT video_id,position FROM tracks WHERE position>? ORDER BY position ASC LIMIT 1").bind(current.position).first();
  if (!neighbor) return json({ ok: true, moved: false });
  const now = new Date().toISOString();
  await env.DB.batch([
    env.DB.prepare("UPDATE tracks SET position=?,updated_at=? WHERE video_id=?").bind(neighbor.position, now, id),
    env.DB.prepare("UPDATE tracks SET position=?,updated_at=? WHERE video_id=?").bind(current.position, now, neighbor.video_id),
  ]);
  return json({ ok: true, moved: true });
}

async function adminDelete(env, id) {
  if (!VIDEO_ID_RE.test(id)) return error("ID inválido.");
  const current = await env.DB.prepare("SELECT position FROM tracks WHERE video_id=?").bind(id).first();
  if (!current) return error("Canción no encontrada.", 404);
  await env.DB.batch([
    env.DB.prepare("DELETE FROM tracks WHERE video_id=?").bind(id),
    env.DB.prepare("UPDATE tracks SET position=position-1 WHERE position>?").bind(current.position),
  ]);
  return json({ ok: true, deleted: id });
}


const SKULL_EARN_MIN_SECONDS = 165; // 1 cada 3 min, tolerancia de reloj
const SKULL_BALANCE_CAP = 100000;
async function hashKey(salt, value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}:${value}`));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function skullKeys(request, env) {
  const salt = env.SKULL_SALT || env.SESSION_SECRET;
  if (!salt) return { key: null, ipKey: null };
  const ip = request.headers.get("cf-connecting-ip");
  const ipKey = ip ? await hashKey(salt, ip) : null;
  const device = String(request.headers.get("x-agrez-device") || "");
  const key = /^[A-Za-z0-9_-]{16,80}$/.test(device)
    ? await hashKey(salt, `device:${device}`) : ipKey;
  return { key, ipKey };
}
async function skullKey(request, env) {
  return (await skullKeys(request, env)).key;
}

async function recordAccessSession(request, env, key, ipKey) {
  const salt = env.SKULL_SALT || env.SESSION_SECRET;
  if (!salt || !env.DB) return;
  const host = new URL(request.url).hostname;
  const sessionHash = await hashKey(salt, `session:${key}:${ipKey || ""}:${host}`);
  const cf = request.cf || {};
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS access_sessions (
    session_hash TEXT PRIMARY KEY, ip_hash TEXT NOT NULL DEFAULT '',
    country TEXT NOT NULL DEFAULT '', region TEXT NOT NULL DEFAULT '',
    city TEXT NOT NULL DEFAULT '', host TEXT NOT NULL DEFAULT '',
    hits INTEGER NOT NULL DEFAULT 0,
    first_seen TEXT NOT NULL DEFAULT (datetime('now')),
    last_seen TEXT NOT NULL DEFAULT (datetime('now')))`).run();
  await env.DB.prepare(`INSERT INTO access_sessions
    (session_hash,ip_hash,country,region,city,host,hits) VALUES (?,?,?,?,?,?,1)
    ON CONFLICT(session_hash) DO UPDATE SET hits=hits+1,
    country=excluded.country,region=excluded.region,city=excluded.city,
    last_seen=datetime('now')`)
    .bind(sessionHash, ipKey || "", String(cf.country || ""),
      String(cf.region || ""), String(cf.city || ""), host).run();
}
async function handleSkulls(request, env, method) {
  if (!env.DB) return error("Base de datos no enlazada todavía.", 503);
  const { key, ipKey } = await skullKeys(request, env);
  if (!key) return error("Saldo no disponible.", 503);
  try { await recordAccessSession(request, env, key, ipKey); } catch (e) {}
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS skull_balances (
    ip_hash TEXT PRIMARY KEY,
    balance INTEGER NOT NULL DEFAULT 0 CHECK (balance >= 0),
    last_earn_at INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`).run();
  if (ipKey && ipKey !== key) {
    await ensureSkullValue(env);
    const old = await env.DB.prepare("SELECT balance,paid_balance FROM skull_balances WHERE ip_hash=?").bind(ipKey).first();
    if (old && old.balance > 0) {
      const oldPaid = Math.max(0, Math.min(old.paid_balance || 0, old.balance));
      await env.DB.prepare("INSERT OR IGNORE INTO skull_balances (ip_hash,balance,paid_balance) VALUES (?,?,?)")
        .bind(key, old.balance, oldPaid).run();
      await env.DB.prepare("UPDATE skull_balances SET balance=MAX(balance,?),paid_balance=MIN(MAX(paid_balance,?),MAX(balance,?)),updated_at=datetime('now') WHERE ip_hash=?")
        .bind(old.balance, oldPaid, old.balance, key).run();
    }
  }
  const read = async () => {
    const row = await env.DB.prepare("SELECT balance FROM skull_balances WHERE ip_hash=?").bind(key).first();
    return row ? row.balance : 0;
  };
  if (method === "GET") return json({ ok: true, ...(await skullSplit(env, key)) });
  let body; try { body = await request.json(); } catch { return error("Datos inválidos."); }
  const op = String(body.op || "get");
  const now = Math.floor(Date.now() / 1000);
  if (op === "get") return json({ ok: true, ...(await skullSplit(env, key)), sponsor: await sponsorStatus(env) });
  if (op === "redeem") return redeemSkulls(env, key, body);
  if (op === "sponsor-status") return json({ ok: true, sponsor: await sponsorStatus(env) });
  if (op === "search-users") {
    const q = String(body.q || "").trim().slice(0, 60);
    if (q.length < 2) return json({ ok: true, users: [] });
    await ensureUsers(env);
    const like = "%" + q.replace(/[%_]/g, "") + "%";
    const rows = await env.DB.prepare(
      "SELECT id,name,email FROM users WHERE ip_hash<>'' AND (name LIKE ? OR email LIKE ?) ORDER BY name LIMIT 8"
    ).bind(like, like).all();
    const users = ((rows && rows.results) || []).map((u) => {
      const at = String(u.email || "").split("@");
      const masked = at.length === 2
        ? (at[0].slice(0, 2) + "***@" + at[1]) : "***";
      return { id: u.id, name: u.name || "", masked };
    });
    return json({ ok: true, users });
  }
  if (op === "order") return createSkullOrder(request, env, body);
  if (op === "secure-checkout") return createSecureCheckout(request, env, body);
  if (op === "order-status") return skullOrderStatus(request, env, String(body.code||""));
  if (op === "gateway-status") return json({ok:true,gateways:gatewayStatus(env)});
  if (op === "welcome") return handleWelcome(request, env, body, key, read, ipKey);
  if (op === "sync") {
    const local = Math.max(0, Math.min(SKULL_BALANCE_CAP, parseInt(body.local, 10) || 0));
    await env.DB.prepare("INSERT OR IGNORE INTO skull_balances (ip_hash,balance) VALUES (?,?)").bind(key, local).run();
    await env.DB.prepare("UPDATE skull_balances SET balance=MAX(balance,?),updated_at=datetime('now') WHERE ip_hash=?").bind(local, key).run();
    return json({ ok: true, ...(await skullSplit(env, key)) });
  }
  if (op === "earn") {
    await env.DB.prepare("INSERT OR IGNORE INTO skull_balances (ip_hash,balance) VALUES (?,0)").bind(key).run();
    const res = await env.DB.prepare(
      "UPDATE skull_balances SET balance=MIN(balance+1,?),last_earn_at=?,updated_at=datetime('now') WHERE ip_hash=? AND last_earn_at<=?"
    ).bind(SKULL_BALANCE_CAP, now, key, now - SKULL_EARN_MIN_SECONDS).run();
    const throttled = !(res && res.meta && res.meta.changes > 0);
    let sponsored = false;
    if (!throttled) {
      await ensureSkullValue(env);
      const pool = await env.DB.prepare(
        "UPDATE sponsor_pool SET pool=pool-1 WHERE id=1 AND pool>0 AND active_until>datetime('now')").run();
      sponsored = !!(pool && pool.meta && pool.meta.changes > 0);
    }
    return json({ ok: true, ...(await skullSplit(env, key)), throttled, sponsored });
  }
  if (op === "spend") {
    const amount = parseInt(body.amount, 10) || 3;
    if (!SKULL_SPEND_AMOUNTS.includes(amount)) return error("Coste no válido.");
    await env.DB.prepare("INSERT OR IGNORE INTO skull_balances (ip_hash,balance) VALUES (?,0)").bind(key).run();
    await ensureSkullValue(env);
    const res = await env.DB.prepare(
      "UPDATE skull_balances SET paid_balance=MAX(0,paid_balance-MAX(0,?-(balance-paid_balance))),balance=balance-?,updated_at=datetime('now') WHERE ip_hash=? AND balance>=?"
    ).bind(amount, amount, key, amount).run();
    const spent = !!(res && res.meta && res.meta.changes > 0);
    return json({ ok: spent, ...(await skullSplit(env, key)), spent }, spent ? 200 : 409);
  }

  if (op === "disconnect-penalty") {
    const amount = 10;
    await env.DB.prepare("INSERT OR IGNORE INTO skull_balances (ip_hash,balance) VALUES (?,0)").bind(key).run();
    await ensureSkullValue(env);
    const before = await skullSplit(env, key);
    await env.DB.prepare(
      "UPDATE skull_balances SET paid_balance=MAX(0,paid_balance-MAX(0,MIN(balance,?)-(balance-paid_balance))),balance=balance-MIN(balance,?),updated_at=datetime('now') WHERE ip_hash=?"
    ).bind(amount, amount, key).run();
    const after = await skullSplit(env, key);
    return json({ ok: true, ...after, penalized: before.balance - after.balance });
  }

  if (op === "donate") {
    const amount = parseInt(body.amount, 10) || 0;
    const track = String(body.track || "");
    if (![1, 5, 10].includes(amount)) return error("Donación no válida.");
    if (!/^[A-Za-z0-9_-]{6,20}$/.test(track)) return error("Canción no válida.");
    await env.DB.prepare(`CREATE TABLE IF NOT EXISTS song_supports (
      track_id TEXT PRIMARY KEY,
      total INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`).run();
    await ensureSkullValue(env);
    await env.DB.prepare("INSERT OR IGNORE INTO skull_balances (ip_hash,balance) VALUES (?,0)").bind(key).run();
    const before = await skullSplit(env, key);
    const paidUsed = Math.min(amount, before.paidBalance);
    const res = await env.DB.prepare(
      "UPDATE skull_balances SET paid_balance=MAX(0,paid_balance-?),balance=balance-?,updated_at=datetime('now') WHERE ip_hash=? AND balance>=?"
    ).bind(amount, amount, key, amount).run();
    const donated = !!(res && res.meta && res.meta.changes > 0);
    if (!donated) return json({ ok: false, ...(await skullSplit(env, key)), donated: false }, 409);
    await env.DB.prepare(
      "INSERT INTO song_supports (track_id,total) VALUES (?,?) ON CONFLICT(track_id) DO UPDATE SET total=total+excluded.total,updated_at=datetime('now')"
    ).bind(track, amount).run();
    await env.DB.prepare(`CREATE TABLE IF NOT EXISTS skull_donations (
      id INTEGER PRIMARY KEY AUTOINCREMENT, ip_hash TEXT NOT NULL,
      track_id TEXT NOT NULL, amount INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')))`).run();
    try { await env.DB.prepare("ALTER TABLE skull_donations ADD COLUMN paid_amount INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
    await env.DB.prepare("INSERT INTO skull_donations (ip_hash,track_id,amount,paid_amount) VALUES (?,?,?,?)")
      .bind(key, track, amount, paidUsed).run();
    const sup = await env.DB.prepare("SELECT total FROM song_supports WHERE track_id=?").bind(track).first();
    return json({ ok: true, ...(await skullSplit(env, key)), donated: true, paidUsed, supportTotal: sup ? sup.total : amount });
  }
  return error("Operación no válida.");
}


const SKULL_MARKET_PRICES = {
  mx: ["MXN", 50, 120, 300, 750], eur: ["EUR", 4, 9, 20, 49],
  gbp: ["GBP", 4, 8, 18, 45], cad: ["CAD", 6, 13, 29, 69],
  aud: ["AUD", 7, 15, 35, 79], sek: ["SEK", 49, 99, 229, 549],
  nok: ["NOK", 49, 99, 229, 549], pln: ["PLN", 19, 39, 89, 199],
  jpy: ["JPY", 600, 1200, 2900, 6900], brl: ["BRL", 19, 39, 89, 199],
  clp: ["CLP", 2990, 5990, 12990, 29990], cop: ["COP", 9900, 19900, 44900, 99900],
  ars: ["ARS", 4900, 9900, 22900, 49900], usd: ["USD", 5, 12, 30, 79],
  latam: ["USD", 3, 7, 15, 39], asia: ["USD", 7, 18, 45, 119],
  enbase: ["USD", 3, 7, 15, 39],
};
const SKULL_PACKAGES = { p30: { skulls: 30, idx: 1 }, p100: { skulls: 100, idx: 2 },
  p300: { skulls: 300, idx: 3 }, p1000: { skulls: 1000, idx: 4 } };
const SKULL_MAX_PENDING_ORDERS = 5;
const SKULL_SPEND_AMOUNTS = [3, 10, 15];
async function ensureSkullOrders(env) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS skull_orders (
    code TEXT PRIMARY KEY,
    ip_hash TEXT NOT NULL,
    package TEXT NOT NULL,
    skulls INTEGER NOT NULL,
    amount INTEGER NOT NULL,
    currency TEXT NOT NULL,
    zone TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    decided_at TEXT
  )`).run();
  for (const col of ["gateway TEXT NOT NULL DEFAULT ''","gateway_ref TEXT NOT NULL DEFAULT ''","gateway_status TEXT NOT NULL DEFAULT ''","paid_at TEXT","gift_email TEXT NOT NULL DEFAULT ''","gift_key TEXT NOT NULL DEFAULT ''"]) {
    try { await env.DB.prepare(`ALTER TABLE skull_orders ADD COLUMN ${col}`).run(); } catch(e) {}
  }
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS payment_events (
    gateway TEXT NOT NULL, event_id TEXT NOT NULL, order_code TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY(gateway,event_id))`).run();
}
const CLASS_PRICES = {
  mx: ["MXN", 299, 999], eur: ["EUR", 18, 59], gbp: ["GBP", 15, 49],
  cad: ["CAD", 27, 89], aud: ["AUD", 29, 99], sek: ["SEK", 199, 649],
  nok: ["NOK", 189, 619], pln: ["PLN", 79, 259], jpy: ["JPY", 2900, 9500],
  brl: ["BRL", 69, 229], clp: ["CLP", 12990, 42990],
  cop: ["COP", 44900, 149900], ars: ["ARS", 19900, 65900],
  usd: ["USD", 20, 65], latam: ["USD", 15, 49], asia: ["USD", 29, 95],
  enbase: ["USD", 15, 49],
};
async function createSkullOrder(request, env, body) {
  const pkgName = String(body.package || "");
  if (pkgName === "clase" || pkgName === "clases-4") {
    const zoneName = String(body.market || body.zone || "enbase");
    const z = CLASS_PRICES[zoneName] || CLASS_PRICES.enbase;
    const currency = z[0];
    const amount = pkgName === "clases-4" ? z[2] : z[1];
    const label = pkgName === "clases-4"
      ? "Paquete de 4 clases de guturales" : "Clase individual de guturales";
    const key = await skullKey(request, env);
    if (!key) return error("Saldo no disponible.", 503);
    await ensureSkullOrders(env);
    const pending = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM skull_orders WHERE ip_hash=? AND status='pending'"
    ).bind(key).first();
    if (pending && pending.n >= SKULL_MAX_PENDING_ORDERS)
      return error("Ya tienes órdenes pendientes. Manda tu comprobante y espera la verificación.", 429);
    for (let attempt = 0; attempt < 5; attempt++) {
      const code = "CAL-" + [...crypto.getRandomValues(new Uint8Array(6))]
        .map((b) => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[b % 31]).join("");
      try {
        await env.DB.prepare(
          "INSERT INTO skull_orders (code,ip_hash,package,skulls,amount,currency,zone) VALUES (?,?,?,?,?,?,?)"
        ).bind(code, key, pkgName, 0, amount, currency, zoneName).run();
        return json({ ok: true, code, skulls: 0, amount, currency,
                      status: "pending", label, booking: true });
      } catch (e) {  }
    }
    return error("No se pudo crear el apartado. Intenta de nuevo.", 500);
  }
  if (String(body.package || "") === "sponsor") {
    const zoneName = String(body.market || body.zone || "enbase");
    const sponsorName = String(body.sponsorName || "").trim().slice(0, 120);
    if (sponsorName.length < 2) return error("Escribe el nombre del artista.");
    const key = await skullKey(request, env);
    if (!key) return error("Saldo no disponible.", 503);
    await ensureSkullValue(env);
    const pending = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM skull_orders WHERE ip_hash=? AND status='pending'").bind(key).first();
    if (pending && pending.n >= SKULL_MAX_PENDING_ORDERS)
      return error("Ya tienes órdenes pendientes. Manda tu comprobante y espera la verificación.", 429);
    const [currency, amount] = SPONSOR_PRICES[zoneName] || ["USD", 98];
    for (let attempt = 0; attempt < 5; attempt++) {
      const code = "CAL-" + [...crypto.getRandomValues(new Uint8Array(6))]
        .map((b) => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[b % 31]).join("");
      try {
        await env.DB.prepare(
          "INSERT INTO skull_orders (code,ip_hash,package,skulls,amount,currency,zone,sponsor_name) VALUES (?,?,?,?,?,?,?,?)"
        ).bind(code, key, "sponsor", 1000, amount, currency, zoneName, sponsorName).run();
        return json({ ok: true, code, skulls: 1000, amount, currency, status: "pending", sponsor: true });
      } catch (e) {  }
    }
    return error("No se pudo crear la orden. Intenta de nuevo.", 500);
  }
  if (String(body.package || "") === "gift-user") {
    const zoneName = String(body.market || body.zone || "enbase");
    if (!SKULL_MARKET_PRICES[zoneName]) return error("Paquete no válido.");
    const n = Math.floor(Number(body.skulls) || 0);
    if (!Number.isSafeInteger(n) || n < 30)
      return error("Compra mínima: 50 MXN o su equivalente en tu moneda, sin límite.");
    const giftEmail = String(body.giftEmail || "").trim().toLowerCase().slice(0, 120);
    if (!parseInt(body.giftUserId, 10) && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(giftEmail))
      return error("Busca y elige la cuenta del usuario específico.");
    const key = await skullKey(request, env);
    if (!key) return error("Saldo no disponible.", 503);
    await ensureSkullOrders(env);
    await ensureUsers(env);
    const giftUserId = parseInt(body.giftUserId, 10) || 0;
    const recipient = giftUserId
      ? await env.DB.prepare("SELECT id,email,name,ip_hash FROM users WHERE id=?").bind(giftUserId).first()
      : await env.DB.prepare("SELECT id,email,name,ip_hash FROM users WHERE email=?").bind(giftEmail).first();
    if (!recipient || !recipient.ip_hash)
      return error("Ese usuario aún no tiene perfil en la radio. Pídele que se registre primero.");
    const pending = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM skull_orders WHERE ip_hash=? AND status='pending'").bind(key).first();
    if (pending && pending.n >= SKULL_MAX_PENDING_ORDERS)
      return error("Ya tienes órdenes pendientes. Manda tu comprobante y espera la verificación.", 429);
    const mp = SKULL_MARKET_PRICES[zoneName];
    const amount = Math.ceil(n * (n < 100 ? mp[1] / 30 : n < 300 ? mp[2] / 100
      : n < 1000 ? mp[3] / 300 : mp[4] / 1000));
    for (let attempt = 0; attempt < 5; attempt++) {
      const code = "CAL-" + [...crypto.getRandomValues(new Uint8Array(6))]
        .map((b) => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[b % 31]).join("");
      try {
        await env.DB.prepare(
          "INSERT INTO skull_orders (code,ip_hash,package,skulls,amount,currency,zone,gift_email,gift_key) VALUES (?,?,?,?,?,?,?,?,?)"
        ).bind(code, key, "gift-user", n, amount, mp[0], zoneName, giftEmail, recipient.ip_hash).run();
        return json({ ok: true, code, skulls: n, amount, currency: mp[0],
                      status: "pending", gift: true, giftEmail });
      } catch (e) {  }
    }
    return error("No se pudo crear la orden. Intenta de nuevo.", 500);
  }
  const zoneName = String(body.market || body.zone || "enbase");
  if (!SKULL_MARKET_PRICES[zoneName]) return error("Paquete no válido.");
  let pack = SKULL_PACKAGES[String(body.package || "")];
  if (String(body.package || "") === "custom") {
    const n = Math.floor(Number(body.skulls) || 0);
    if (!Number.isSafeInteger(n) || n < 30)
      return error("Compra mínima: 50 MXN o su equivalente en tu moneda, sin límite.");
    pack = { skulls: n, custom: true };
  }
  if (!pack) return error("Paquete no válido.");
  const key = await skullKey(request, env);
  if (!key) return error("Saldo no disponible.", 503);
  await ensureSkullOrders(env);
  const pending = await env.DB.prepare(
    "SELECT COUNT(*) AS n FROM skull_orders WHERE ip_hash=? AND status='pending'"
  ).bind(key).first();
  if (pending && pending.n >= SKULL_MAX_PENDING_ORDERS)
    return error("Ya tienes órdenes pendientes. Manda tu comprobante y espera la verificación.", 429);
  const marketPrices = SKULL_MARKET_PRICES[zoneName];
  const currency = marketPrices[0];
  const amount = pack.custom
    ? Math.ceil(pack.skulls * (pack.skulls < 100 ? marketPrices[1] / 30
        : pack.skulls < 300 ? marketPrices[2] / 100
        : pack.skulls < 1000 ? marketPrices[3] / 300
        : marketPrices[4] / 1000))
    : marketPrices[pack.idx];
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = "CAL-" + [...crypto.getRandomValues(new Uint8Array(6))]
      .map((b) => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[b % 31]).join("");
    try {
      await env.DB.prepare(
        "INSERT INTO skull_orders (code,ip_hash,package,skulls,amount,currency,zone) VALUES (?,?,?,?,?,?,?)"
      ).bind(code, key, pack.custom ? "custom" : String(body.package), pack.skulls, amount, currency, zoneName).run();
      return json({ ok: true, code, skulls: pack.skulls, amount, currency, status: "pending" });
    } catch (e) {  }
  }
  return error("No se pudo crear la orden. Intenta de nuevo.", 500);
}
async function adminSkullOrders(env) {
  await ensureSkullOrders(env);
  const rows = await env.DB.prepare(
    "SELECT code,package,skulls,amount,currency,zone,status,created_at,decided_at FROM skull_orders ORDER BY (status='pending') DESC, created_at DESC LIMIT 50"
  ).all();
  return json({ ok: true, orders: (rows && rows.results) || [] });
}
async function adminDecideSkullOrder(env, code, decision) {
  await ensureSkullOrders(env);
  const order = await env.DB.prepare("SELECT * FROM skull_orders WHERE code=?").bind(code).first();
  if (!order) return error("Orden no encontrada.", 404);
  if (order.status !== "pending")
    return json({ ok: true, code, status: order.status, alreadyDecided: true });
  const next = decision === "approve" ? "paid" : "rejected";
  const res = await env.DB.prepare(
    "UPDATE skull_orders SET status=?,decided_at=datetime('now') WHERE code=? AND status='pending'"
  ).bind(next, code).run();
  const decided = !!(res && res.meta && res.meta.changes > 0);
  if (decided && next === "paid") {
    if (order.package === "sponsor") await activateSponsorPool(env, order);
    else if (order.package === "gift-user" && order.gift_key)
      await creditSkulls(env, order.gift_key, order.skulls, true);
    else if (!String(order.package).startsWith("clase"))
      await creditSkulls(env, order.ip_hash, order.skulls, true);
  }
  return json({ ok: true, code, status: next, credited: decided && next === "paid" ? order.skulls : 0 });
}



function gatewayStatus(env){return {mercadopago:!!(env.MERCADOPAGO_ACCESS_TOKEN&&env.MERCADOPAGO_WEBHOOK_SECRET),stripe:!!(env.STRIPE_SECRET_KEY&&env.STRIPE_WEBHOOK_SECRET)};}
async function creditPaidOrder(env,code,gateway,ref,status){
 await ensureSkullOrders(env);
 const order=await env.DB.prepare("SELECT * FROM skull_orders WHERE code=?").bind(code).first();
 if(!order)return false;
 const res=await env.DB.prepare("UPDATE skull_orders SET status='paid',gateway=?,gateway_ref=?,gateway_status=?,paid_at=datetime('now'),decided_at=datetime('now') WHERE code=? AND status='pending'").bind(gateway,ref,status,code).run();
 if(res&&res.meta&&res.meta.changes>0){if(order.package==='sponsor')await activateSponsorPool(env,order);else if(order.package==='gift-user'&&order.gift_key)await creditSkulls(env,order.gift_key,order.skulls,true);else if(!String(order.package).startsWith('clase'))await creditSkulls(env,order.ip_hash,order.skulls,true);return true;}
 return false;
}
async function createSecureCheckout(request,env,body){
 const created=await createSkullOrder(request,env,body);
 let data; try{data=await created.clone().json();}catch{return created;}
 if(!data.ok)return created;
 if(body.payMethod==="clabe")
  return json({...data,securePayment:false,payMethod:"clabe"});
 const gate=gatewayStatus(env), origin=new URL(request.url).origin;
 const success=`${origin}/radio-agrez-draca.html?pago=${data.code}`;
 if(gate.mercadopago && data.currency==="MXN"){
  const r=await fetch("https://api.mercadopago.com/checkout/preferences",{method:"POST",headers:{authorization:`Bearer ${env.MERCADOPAGO_ACCESS_TOKEN}`,"content-type":"application/json"},body:JSON.stringify({items:[{title:data.label?`${data.label} · Agrez Draca`:`${data.skulls} calaveras Radio Agrez Draca`,quantity:1,currency_id:data.currency,unit_price:data.amount}],external_reference:data.code,notification_url:`${origin}/api/payments/mercadopago/webhook`,back_urls:{success,failure:success,pending:success},auto_return:"approved"})});
  const p=await r.json().catch(()=>({}));
  if(r.ok&&p.init_point){await env.DB.prepare("UPDATE skull_orders SET gateway='mercadopago',gateway_ref=?,gateway_status='checkout_created' WHERE code=?").bind(String(p.id||""),data.code).run();return json({...data,gateway:"mercadopago",checkoutUrl:p.init_point,securePayment:true,paymentSafety:{providerHosted:true,provider:"mercadopago",savedMethodsByProvider:true,deviceVerificationByProvider:true,pageStoresPaymentData:false,adminAccessToPaymentMethods:false,biometricsCollected:false}});}
 }
 if(gate.stripe){
  const zero=["JPY","CLP","COP"].includes(data.currency);
  const form=new URLSearchParams({mode:"payment",success_url:success,cancel_url:success,client_reference_id:data.code,"metadata[order_code]":data.code,"line_items[0][quantity]":"1","line_items[0][price_data][currency]":data.currency.toLowerCase(),"line_items[0][price_data][unit_amount]":String(zero?data.amount:data.amount*100),"line_items[0][price_data][product_data][name]":data.label?`${data.label} · Agrez Draca`:`${data.skulls} calaveras Radio Agrez Draca`});
  const r=await fetch("https://api.stripe.com/v1/checkout/sessions",{method:"POST",headers:{authorization:`Bearer ${env.STRIPE_SECRET_KEY}`,"content-type":"application/x-www-form-urlencoded","idempotency-key":data.code},body:form});
  const p=await r.json().catch(()=>({}));
  if(r.ok&&p.url){await env.DB.prepare("UPDATE skull_orders SET gateway='stripe',gateway_ref=?,gateway_status='checkout_created' WHERE code=?").bind(String(p.id||""),data.code).run();return json({...data,gateway:"stripe",checkoutUrl:p.url,securePayment:true,paymentSafety:{providerHosted:true,provider:"stripe",savedMethodsByProvider:true,deviceVerificationByProvider:true,pageStoresPaymentData:false,adminAccessToPaymentMethods:false,biometricsCollected:false}});}
 }
 return json({...data,securePayment:false,gatewayConfigured:gate,missing:"Falta activar Mercado Pago o Stripe con claves y webhook firmado; orden lista para transferencia con código."});
}
async function skullOrderStatus(request,env,code){
 if(!/^CAL-[A-Z2-9]{6}$/.test(code))return error("Orden no válida.");
 const {key,ipKey}=await skullKeys(request,env); await ensureSkullOrders(env);
 const o=await env.DB.prepare("SELECT code,skulls,amount,currency,status,gateway,gateway_status,paid_at FROM skull_orders WHERE code=? AND ip_hash IN (?,?)").bind(code,key||"",ipKey||key||"").first();
 if(!o)return error("Orden no encontrada.",404);
 return json({ok:true,order:o,...(await skullSplit(env,key)),detected:o.status==="paid"});
}
async function mpWebhook(request,env,url){
 if(!env.MERCADOPAGO_ACCESS_TOKEN||!env.MERCADOPAGO_WEBHOOK_SECRET)return error("Pasarela no configurada.",503);
 const sig=request.headers.get("x-signature")||"", reqId=request.headers.get("x-request-id")||"";
 const dataId=(url.searchParams.get("data.id")||"").toLowerCase();
 const parts=Object.fromEntries(sig.split(",").map(x=>x.split("=").map(y=>y.trim())));
 if(!parts.ts||!parts.v1||!dataId)return error("Firma no válida.",401);
 const manifest=`id:${dataId};request-id:${reqId};ts:${parts.ts};`;
 const expected=await hmacHex(env.MERCADOPAGO_WEBHOOK_SECRET,manifest);
 if(!timingSafeEqual(expected,parts.v1))return error("Firma no válida.",401);
 await ensureSkullOrders(env);
 const seen=await env.DB.prepare("INSERT OR IGNORE INTO payment_events(gateway,event_id,status) VALUES('mercadopago',?,'received')").bind(dataId).run();
 const r=await fetch(`https://api.mercadopago.com/v1/payments/${encodeURIComponent(dataId)}`,{headers:{authorization:`Bearer ${env.MERCADOPAGO_ACCESS_TOKEN}`}});
 const p=await r.json().catch(()=>({}));
 if(r.ok&&p.status==="approved"&&/^CAL-[A-Z2-9]{6}$/.test(String(p.external_reference||""))){
   const o=await env.DB.prepare("SELECT amount,currency FROM skull_orders WHERE code=?").bind(p.external_reference).first();
   if(o&&Number(p.transaction_amount)===Number(o.amount)&&p.currency_id===o.currency)
     await creditPaidOrder(env,p.external_reference,"mercadopago",dataId,p.status);
 }
 return json({ok:true});
}
async function stripeWebhook(request,env){
 if(!env.STRIPE_SECRET_KEY||!env.STRIPE_WEBHOOK_SECRET)return error("Pasarela no configurada.",503);
 const raw=await request.text(), sig=request.headers.get("stripe-signature")||"";
 const parts={}; for(const x of sig.split(",")){const [k,v]=x.split("="); if(k==="v1"){(parts.v1=parts.v1||[]).push(v);}else parts[k]=v;}
 if(!parts.t||!parts.v1||Math.abs(Date.now()/1000-Number(parts.t))>300)return error("Firma no válida.",401);
 const expected=await hmacHex(env.STRIPE_WEBHOOK_SECRET,`${parts.t}.${raw}`);
 if(!parts.v1.some(v=>timingSafeEqual(expected,v)))return error("Firma no válida.",401);
 let event; try{event=JSON.parse(raw);}catch{return error("Datos inválidos.");}
 await ensureSkullOrders(env);
 await env.DB.prepare("INSERT OR IGNORE INTO payment_events(gateway,event_id,status) VALUES('stripe',?,?)").bind(String(event.id||""),String(event.type||"")).run();
 const obj=event.data&&event.data.object||{};
 if(["checkout.session.completed","checkout.session.async_payment_succeeded"].includes(event.type)&&obj.payment_status==="paid"){
   const code=String(obj.client_reference_id||obj.metadata&&obj.metadata.order_code||"");
   const o=await env.DB.prepare("SELECT amount,currency FROM skull_orders WHERE code=?").bind(code).first();
   const zero=o&&["JPY","CLP","COP"].includes(o.currency);
   if(o&&obj.currency&&obj.currency.toUpperCase()===o.currency&&Number(obj.amount_total)===(zero?Number(o.amount):Number(o.amount)*100))
     await creditPaidOrder(env,code,"stripe",String(obj.id||""),obj.payment_status);
 }
 return json({ok:true});
}

const WELCOME_SKULLS = 20, WELCOME_BONUS = 30, REFERRAL_SKULLS = 10, REFERRAL_CAP = 20;
async function ensureGrowth(env) {
  await ensureUsers(env);
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS welcome_rewards (
      ip_hash TEXT PRIMARY KEY,
      welcome_amount INTEGER NOT NULL DEFAULT 0,
      bonus_amount INTEGER NOT NULL DEFAULT 0,
      ref_code TEXT UNIQUE,
      referred_by TEXT,
      referral_credited INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      bonus_at TEXT)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS song_comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      track_id TEXT NOT NULL,
      ip_hash TEXT NOT NULL,
      name TEXT NOT NULL DEFAULT '',
      comment TEXT NOT NULL,
      stars INTEGER NOT NULL DEFAULT 5,
      visible INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_comments_track ON song_comments(track_id,visible,id)"),
  ]);
}
async function creditSkulls(env, key, amount, paid) {
  await ensureSkullValue(env);
  await env.DB.prepare("INSERT OR IGNORE INTO skull_balances (ip_hash,balance) VALUES (?,0)").bind(key).run();
  await env.DB.prepare(
    "UPDATE skull_balances SET balance=MIN(balance+?,?),paid_balance=MIN(paid_balance+?,MIN(balance+?,?)),updated_at=datetime('now') WHERE ip_hash=?"
  ).bind(amount, SKULL_BALANCE_CAP, paid ? amount : 0, amount, SKULL_BALANCE_CAP, key).run();
}

const SKULL_CREDIT_CATALOG = {
  "radio-prueba": { label: "Radio prueba 3 días", price: 100 },
  "radio-semana": { label: "Radio semana", price: 200 },
  "radio-mes": { label: "Radio mes", price: 400 },
  "radio-destacado": { label: "Radio destacado", price: 700 },
  "clase": { label: "Clase individual de guturales", price: 299 },
  "clases-4": { label: "Paquete de 4 clases", price: 999 },
  "libro-gutural": { label: "Arquitectura del Gutural", price: 199 },
  "libro-premoniciones": { label: "Premoniciones de arte y voces fantásticas", price: 500 },
  "distribucion": { label: "Distribución por canción (promoción)", price: 250 },
};
const SPONSOR_PRICES = { mx: ["MXN", 700], eur: ["EUR", 92], gbp: ["GBP", 77] };
async function ensureSkullValue(env) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS skull_balances (
    ip_hash TEXT PRIMARY KEY, balance INTEGER NOT NULL DEFAULT 0 CHECK (balance >= 0),
    last_earn_at INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL DEFAULT (datetime('now')))`).run();
  try { await env.DB.prepare("ALTER TABLE skull_balances ADD COLUMN paid_balance INTEGER NOT NULL DEFAULT 0").run(); } catch (e) {}
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS skull_redemptions (
      code TEXT PRIMARY KEY, ip_hash TEXT NOT NULL, item TEXT NOT NULL,
      kind TEXT NOT NULL, skulls INTEGER NOT NULL, credit_mxn INTEGER NOT NULL,
      price_mxn INTEGER NOT NULL, due_mxn INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      expires_at TEXT NOT NULL DEFAULT (datetime('now','+30 days')),
      used_at TEXT)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS sponsor_pool (
      id INTEGER PRIMARY KEY CHECK (id = 1), name TEXT NOT NULL DEFAULT '',
      pool INTEGER NOT NULL DEFAULT 0, active_until TEXT)`),
    env.DB.prepare("INSERT OR IGNORE INTO sponsor_pool (id) VALUES (1)"),
  ]);
  await ensureSkullOrders(env);
  try { await env.DB.prepare("ALTER TABLE skull_orders ADD COLUMN sponsor_name TEXT NOT NULL DEFAULT ''").run(); } catch (e) {}
}
async function skullSplit(env, key) {
  await ensureSkullValue(env);
  const row = await env.DB.prepare("SELECT balance,paid_balance FROM skull_balances WHERE ip_hash=?").bind(key).first();
  const balance = row ? row.balance : 0;
  const paidBalance = row ? Math.max(0, Math.min(row.paid_balance || 0, balance)) : 0;
  return { balance, paidBalance, freeBalance: balance - paidBalance };
}
async function sponsorStatus(env) {
  await ensureSkullValue(env);
  const row = await env.DB.prepare(
    "SELECT name,pool,active_until FROM sponsor_pool WHERE id=1 AND pool>0 AND active_until>datetime('now')").first();
  return row ? { active: true, name: row.name, pool: row.pool, activeUntil: row.active_until }
             : { active: false, name: "", pool: 0, activeUntil: null };
}
async function activateSponsorPool(env, order) {
  await ensureSkullValue(env);
  await env.DB.prepare(
    "UPDATE sponsor_pool SET name=?,pool=pool+?,active_until=datetime('now','+7 days') WHERE id=1"
  ).bind(String(order.sponsor_name || "Artista").slice(0, 120), order.skulls).run();
}
async function redeemSkulls(env, key, body) {
  const item = SKULL_CREDIT_CATALOG[String(body.item || "")];
  const kind = String(body.kind || "auto");
  const amount = parseInt(body.amount, 10) || 0;
  if (!item || !["paid", "free", "auto"].includes(kind) || amount < 1)
    return error("Canje no válido.");
  await ensureSkullValue(env);
  await env.DB.prepare("INSERT OR IGNORE INTO skull_balances (ip_hash,balance) VALUES (?,0)").bind(key).run();
  const split = await skullSplit(env, key);
  let paidUsed = 0, freeUsed = 0, credit;
  if (kind === "paid") {
    if (amount < 50) return error("Mínimo 50 calaveras pagadas por canje.");
    credit = amount; // 1 pagada = 1 MXN de crédito
    if (credit > Math.floor(item.price * 0.5)) return error("El crédito pagado cubre hasta 50% del precio.");
    paidUsed = amount;
  } else if (kind === "free") {
    if (amount < 200 || amount % 4 !== 0) return error("Mínimo 200 calaveras ganadas, en múltiplos de 4.");
    credit = amount / 4; // 4 ganadas = 1 MXN de crédito de lealtad
    if (credit > 50 || credit > Math.floor(item.price * 0.25))
      return error("El crédito de calaveras ganadas cubre hasta 50 MXN y 25% del precio.");
    freeUsed = amount;
  } else {
    if (amount > split.balance)
      return json({ ok: false, error: "No tienes tantas calaveras.", ...split }, 409);
    const freeCap = Math.min(50, Math.floor(item.price * 0.25));
    const paidCap = Math.floor(item.price * 0.5);
    freeUsed = Math.min(split.freeBalance, amount, freeCap * 4);
    freeUsed -= freeUsed % 4; // ganadas en múltiplos de 4
    paidUsed = amount - freeUsed;
    if (paidUsed > split.paidBalance) {
      return error("Esa cantidad supera tus calaveras pagadas y el tope de ganadas para este servicio. Baja la cantidad.");
    }
    credit = paidUsed + freeUsed / 4;
    if (credit > paidCap)
      return error("El crédito cubre hasta 50% del precio de este servicio. Baja la cantidad.");
    if (credit < 1) return error("Cantidad muy baja para dar crédito. Sube la cantidad.");
  }
  const recordKind = paidUsed && freeUsed ? "mixed" : paidUsed ? "paid" : "free";
  const stmt = env.DB.prepare(
    "UPDATE skull_balances SET balance=balance-?,paid_balance=paid_balance-?,updated_at=datetime('now') WHERE ip_hash=? AND balance>=? AND paid_balance>=? AND (balance-paid_balance)>=?"
  ).bind(amount, paidUsed, key, amount, paidUsed, freeUsed);
  const res = await stmt.run();
  if (!(res && res.meta && res.meta.changes > 0))
    return json({ ok: false, ...(await skullSplit(env, key)) }, 409);
  const due = item.price - credit;
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = "VAL-" + [...crypto.getRandomValues(new Uint8Array(6))]
      .map((b) => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[b % 31]).join("");
    try {
      await env.DB.prepare(
        "INSERT INTO skull_redemptions (code,ip_hash,item,kind,skulls,credit_mxn,price_mxn,due_mxn) VALUES (?,?,?,?,?,?,?,?)"
      ).bind(code, key, String(body.item), recordKind, amount, credit, item.price, due).run();
      return json({ ok: true, code, item: item.label, kind: recordKind, paidUsed, freeUsed, skulls: amount,
        creditMxn: credit, priceMxn: item.price, dueMxn: due,
        note: "Manda tu código con el comprobante del resto y se activa tu servicio. Fuera de México el crédito se aplica equivalente en tu moneda al cerrar.",
        ...(await skullSplit(env, key)) });
    } catch (e) {  }
  }
  return error("No se pudo crear el canje. Intenta de nuevo.", 500);
}
async function adminSkullValue(env) {
  await ensureSkullValue(env);
  const reds = await env.DB.prepare(
    "SELECT code,item,kind,skulls,credit_mxn,price_mxn,due_mxn,status,created_at,expires_at,used_at FROM skull_redemptions ORDER BY (status='pending') DESC, created_at DESC LIMIT 50").all();
  const totals = await env.DB.prepare(
    "SELECT COALESCE(SUM(balance),0) AS total, COALESCE(SUM(paid_balance),0) AS paid FROM skull_balances").first();
  const paidOrders = await env.DB.prepare(
    "SELECT currency,COUNT(*) AS n,COALESCE(SUM(amount),0) AS gross FROM skull_orders WHERE status='paid' GROUP BY currency").all();
  return json({ ok: true, redemptions: (reds && reds.results) || [],
    outstanding: { total: totals ? totals.total : 0, paid: totals ? totals.paid : 0,
      free: totals ? totals.total - totals.paid : 0,
      paidCreditMxn: totals ? totals.paid : 0 },
    paidOrders: (paidOrders && paidOrders.results) || [],
    sponsor: await sponsorStatus(env) });
}
async function adminUseRedemption(env, code) {
  await ensureSkullValue(env);
  const res = await env.DB.prepare(
    "UPDATE skull_redemptions SET status='used',used_at=datetime('now') WHERE code=? AND status='pending' AND expires_at>datetime('now')"
  ).bind(code).run();
  const used = !!(res && res.meta && res.meta.changes > 0);
  return json({ ok: used, code, status: used ? "used" : "not-pending-or-expired" }, used ? 200 : 409);
}
async function maybeGrantWelcomeBonus(env, key) {
  await ensureGrowth(env);
  const row = await env.DB.prepare(
    "SELECT welcome_amount,bonus_amount FROM welcome_rewards WHERE ip_hash=?").bind(key).first();
  if (!row || row.welcome_amount !== WELCOME_SKULLS || row.bonus_amount !== 0) return 0;
  const user = await env.DB.prepare("SELECT id FROM users WHERE ip_hash=? LIMIT 1").bind(key).first();
  if (!user) return 0;
  const rated = await env.DB.prepare("SELECT track_id FROM song_ratings WHERE ip_hash=? LIMIT 1").bind(key).first();
  if (!rated) return 0;
  const res = await env.DB.prepare(
    "UPDATE welcome_rewards SET bonus_amount=?,bonus_at=datetime('now') WHERE ip_hash=? AND bonus_amount=0"
  ).bind(WELCOME_BONUS, key).run();
  if (!(res && res.meta && res.meta.changes > 0)) return 0;
  await creditSkulls(env, key, WELCOME_BONUS);
  return WELCOME_BONUS;
}
async function handleWelcome(request, env, body, key, read, ipKey) {
  await ensureGrowth(env);
  let row = await env.DB.prepare("SELECT * FROM welcome_rewards WHERE ip_hash=?").bind(key).first();
  let grantedNow = 0;
  if (!row && ipKey && ipKey !== key) {
    const old = await env.DB.prepare("SELECT * FROM welcome_rewards WHERE ip_hash=?").bind(ipKey).first();
    if (old) {
      await env.DB.prepare(
        "INSERT OR IGNORE INTO welcome_rewards (ip_hash,welcome_amount,bonus_amount,ref_code,referred_by,referral_credited) VALUES (?,?,?,?,?,?)"
      ).bind(key, old.welcome_amount, old.bonus_amount,
        old.ref_code ? old.ref_code + "-D" : null, old.referred_by, old.referral_credited).run();
      row = await env.DB.prepare("SELECT * FROM welcome_rewards WHERE ip_hash=?").bind(key).first();
    }
  }
  if (row && row.welcome_amount === 0) {
    const res = await env.DB.prepare(
      "UPDATE welcome_rewards SET welcome_amount=? WHERE ip_hash=? AND welcome_amount=0"
    ).bind(WELCOME_SKULLS, key).run();
    if (res && res.meta && res.meta.changes > 0) {
      grantedNow = WELCOME_SKULLS;
      await creditSkulls(env, key, WELCOME_SKULLS);
    }
    row = await env.DB.prepare("SELECT * FROM welcome_rewards WHERE ip_hash=?").bind(key).first();
  }
  if (!row) {
    for (let attempt = 0; attempt < 6 && !row; attempt++) {
      const code = "AG-" + [...crypto.getRandomValues(new Uint8Array(6))]
        .map((b) => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[b % 31]).join("");
      try {
        const res = await env.DB.prepare(
          "INSERT OR IGNORE INTO welcome_rewards (ip_hash,welcome_amount,ref_code) VALUES (?,?,?)"
        ).bind(key, WELCOME_SKULLS, code).run();
        if (res && res.meta && res.meta.changes > 0) {
          grantedNow = WELCOME_SKULLS;
          await creditSkulls(env, key, WELCOME_SKULLS);
          const ref = String(body.ref || "").trim().toUpperCase().slice(0, 12);
          if (ref && ref !== code) {
            const referrer = await env.DB.prepare(
              "SELECT ip_hash FROM welcome_rewards WHERE ref_code=?").bind(ref).first();
            if (referrer && referrer.ip_hash !== key) {
              const credited = await env.DB.prepare(
                "SELECT COUNT(*) AS n FROM welcome_rewards WHERE referred_by=? AND referral_credited=1"
              ).bind(ref).first();
              if (!credited || credited.n < REFERRAL_CAP) {
                await env.DB.prepare(
                  "UPDATE welcome_rewards SET referred_by=?,referral_credited=1 WHERE ip_hash=?"
                ).bind(ref, key).run();
                await creditSkulls(env, referrer.ip_hash, REFERRAL_SKULLS);
              }
            }
          }
        }
      } catch (e) {  }
      row = await env.DB.prepare("SELECT * FROM welcome_rewards WHERE ip_hash=?").bind(key).first();
    }
  }
  let bonusGrantedNow = await maybeGrantWelcomeBonus(env, key);
  if (!bonusGrantedNow && ipKey && ipKey !== key) {
    const u2 = await env.DB.prepare("SELECT id FROM users WHERE ip_hash=? LIMIT 1").bind(ipKey).first();
    const r2 = await env.DB.prepare("SELECT track_id FROM song_ratings WHERE ip_hash=? LIMIT 1").bind(ipKey).first();
    if (u2 && r2) {
      const res2 = await env.DB.prepare("UPDATE welcome_rewards SET bonus_amount=?,bonus_at=datetime('now') WHERE ip_hash=? AND bonus_amount=0 AND welcome_amount=?")
        .bind(WELCOME_BONUS, key, WELCOME_SKULLS).run();
      if (res2 && res2.meta && res2.meta.changes > 0) { await creditSkulls(env, key, WELCOME_BONUS); bonusGrantedNow = WELCOME_BONUS; }
    }
  }
  row = await env.DB.prepare("SELECT * FROM welcome_rewards WHERE ip_hash=?").bind(key).first();
  const user = await env.DB.prepare("SELECT id FROM users WHERE ip_hash IN (?,?) LIMIT 1").bind(key, ipKey || key).first();
  const rated = await env.DB.prepare("SELECT track_id FROM song_ratings WHERE ip_hash IN (?,?) LIMIT 1").bind(key, ipKey || key).first();
  const invited = row && row.ref_code ? await env.DB.prepare(
    "SELECT COUNT(*) AS n FROM welcome_rewards WHERE referred_by=? AND referral_credited=1"
  ).bind(row.ref_code).first() : null;
  return json({ ok: true, balance: await read(), grantedNow, bonusGrantedNow,
    welcomeAmount: row ? row.welcome_amount : 0, bonusAmount: row ? row.bonus_amount : 0,
    totalWelcome: (row ? row.welcome_amount + row.bonus_amount : 0),
    hasUser: !!user, hasRated: !!rated, refCode: row ? row.ref_code : null,
    invitedCount: invited ? invited.n : 0 });
}
async function handleComments(request, env, method, url, ctx) {
  if (!env.DB) return error("Base de datos no enlazada todavía.", 503);
  await ensureGrowth(env);
  if (method === "GET") {
    const track = String(url.searchParams.get("track") || "");
    if (!/^[A-Za-z0-9_-]{6,20}$/.test(track)) return error("Canción no válida.");
    const rows = await env.DB.prepare(
      "SELECT id,name,comment,stars,created_at FROM song_comments " +
      "WHERE track_id=? AND visible=1 ORDER BY id DESC LIMIT 10").bind(track).all();
    return json({ ok: true, track, comments: (rows && rows.results) || [] });
  }
  const key = await skullKey(request, env);
  if (!key) return error("Comentario no disponible.", 503);
  let body; try { body = await request.json(); } catch { return error("Datos inválidos."); }
  const track = String(body.track || "");
  const comment = String(body.comment || "").replace(/\s+/g, " ").trim().slice(0, 500);
  const name = String(body.name || "").replace(/\s+/g, " ").trim().slice(0, 40);
  if (!/^[A-Za-z0-9_-]{6,20}$/.test(track)) return error("Canción no válida.");
  if (comment.length < 2) return error("Escribe tu comentario.");
  if ((comment.match(/https?:\/\//gi) || []).length > 2) return error("Comentario con demasiados enlaces.");
  const mine = await env.DB.prepare(
    "SELECT stars FROM song_ratings WHERE track_id=? AND ip_hash=?").bind(track, key).first();
  if (!mine || mine.stars !== 5)
    return error("Califica con 5 estrellas para comentar esta canción.", 403);
  const recent = await env.DB.prepare(
    "SELECT COUNT(*) AS n FROM song_comments WHERE ip_hash=? AND created_at>datetime('now','-1 hour')"
  ).bind(key).first();
  if (recent && recent.n >= 3) return error("Espera un poco antes de comentar otra vez.", 429);
  const dup = await env.DB.prepare(
    "SELECT id FROM song_comments WHERE ip_hash=? AND track_id=? AND comment=? LIMIT 1"
  ).bind(key, track, comment).first();
  if (dup) return json({ ok: true, duplicate: true, id: dup.id });
  const trackRow = await env.DB.prepare("SELECT title FROM tracks WHERE video_id=?").bind(track).first();
  const res = await env.DB.prepare(
    "INSERT INTO song_comments (track_id,ip_hash,name,comment,stars) VALUES (?,?,?,?,5)"
  ).bind(track, key, name, comment).run();
  const id = res && res.meta ? res.meta.last_row_id : null;
  if (env.COMMENT_WEBHOOK_URL && ctx && ctx.waitUntil) {
    ctx.waitUntil(fetch(env.COMMENT_WEBHOOK_URL, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ type: "song_comment", id, track,
        title: trackRow ? trackRow.title : track, name, comment, stars: 5 }),
    }).catch(() => {}));
  }
  return json({ ok: true, id, track, title: trackRow ? trackRow.title : track });
}
async function adminComments(env) {
  await ensureGrowth(env);
  const rows = await env.DB.prepare(
    "SELECT c.id,c.track_id,c.name,c.comment,c.stars,c.visible,c.created_at,t.title " +
    "FROM song_comments c LEFT JOIN tracks t ON t.video_id=c.track_id ORDER BY c.id DESC LIMIT 100").all();
  return json({ ok: true, comments: (rows && rows.results) || [] });
}
async function adminDecideComment(env, id, action) {
  await ensureGrowth(env);
  if (action === "delete")
    await env.DB.prepare("DELETE FROM song_comments WHERE id=?").bind(id).run();
  else
    await env.DB.prepare("UPDATE song_comments SET visible=? WHERE id=?")
      .bind(action === "show" ? 1 : 0, id).run();
  return json({ ok: true, id, action });
}



async function handleOrigin(request, env) {
  if (!env.DB) return error("Base de datos no enlazada todavía.", 503);
  const key = await skullKey(request, env);
  if (!key) return error("No disponible.", 503);
  let body; try { body = await request.json(); } catch { return error("Datos inválidos."); }
  const place = String(body.place || "").replace(/\s+/g, " ").trim().slice(0, 80);
  if (place.length < 2) return error("Escribe tu ciudad o país.");
  if (/https?:\/\//i.test(place)) return error("Solo ciudad o país, sin enlaces.");
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS origin_responses (
      place_key TEXT PRIMARY KEY, place TEXT NOT NULL,
      total INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS origin_votes (
      ip_hash TEXT NOT NULL, day TEXT NOT NULL,
      PRIMARY KEY (ip_hash, day))`),
  ]);
  const day = new Date().toISOString().slice(0, 10);
  const vote = await env.DB.prepare(
    "INSERT OR IGNORE INTO origin_votes (ip_hash,day) VALUES (?,?)").bind(key, day).run();
  const counted = !!(vote && vote.meta && vote.meta.changes > 0);
  if (counted) {
    await env.DB.prepare(
      "INSERT INTO origin_responses (place_key,place,total) VALUES (?,?,1) " +
      "ON CONFLICT(place_key) DO UPDATE SET total=total+1,updated_at=datetime('now')"
    ).bind(place.toLowerCase(), place).run();
  }
  const row = await env.DB.prepare(
    "SELECT total FROM origin_responses WHERE place_key=?").bind(place.toLowerCase()).first();
  return json({ ok: true, counted, place, total: row ? row.total : 0 });
}
async function adminOrigins(env) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS origin_responses (
    place_key TEXT PRIMARY KEY, place TEXT NOT NULL,
    total INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL DEFAULT (datetime('now')))`).run();
  const rows = await env.DB.prepare(
    "SELECT place,total,updated_at FROM origin_responses ORDER BY total DESC, place ASC LIMIT 100").all();
  const sum = await env.DB.prepare(
    "SELECT COALESCE(SUM(total),0) AS n FROM origin_responses").first();
  return json({ ok: true, totalResponses: sum ? sum.n : 0,
    origins: (rows && rows.results) || [] });
}


async function handleRatings(request, env, method, url) {
  if (!env.DB) return error("Base de datos no enlazada todavía.", 503);
  const key = await skullKey(request, env);
  if (!key) return error("Calificación no disponible.", 503);
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS song_ratings (
    track_id TEXT NOT NULL,
    ip_hash TEXT NOT NULL,
    stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY (track_id, ip_hash)
  )`).run();
  const stats = async (track) => {
    const row = await env.DB.prepare(
      "SELECT COUNT(*) AS n, COALESCE(AVG(stars),0) AS avg FROM song_ratings WHERE track_id=?"
    ).bind(track).first();
    const mine = await env.DB.prepare(
      "SELECT stars FROM song_ratings WHERE track_id=? AND ip_hash=?"
    ).bind(track, key).first();
    return { ok: true, track, count: row ? row.n : 0,
      average: row && row.n ? Math.round(row.avg * 10) / 10 : 0,
      mine: mine ? mine.stars : 0 };
  };
  if (method === "GET") {
    const track = String(url.searchParams.get("track") || "");
    if (!/^[A-Za-z0-9_-]{6,20}$/.test(track)) return error("Canción no válida.");
    return json(await stats(track));
  }
  let body; try { body = await request.json(); } catch { return error("Datos inválidos."); }
  const track = String(body.track || "");
  const stars = parseInt(body.stars, 10) || 0;
  if (!/^[A-Za-z0-9_-]{6,20}$/.test(track)) return error("Canción no válida.");
  if (stars < 1 || stars > 5) return error("Calificación no válida.");
  await env.DB.prepare(
    "INSERT INTO song_ratings (track_id,ip_hash,stars) VALUES (?,?,?) " +
    "ON CONFLICT(track_id,ip_hash) DO UPDATE SET stars=excluded.stars,updated_at=datetime('now')"
  ).bind(track, key, stars).run();
  const bonusGrantedNow = await maybeGrantWelcomeBonus(env, key);
  const out = await stats(track);
  out.bonusGrantedNow = bonusGrantedNow;
  if (bonusGrantedNow > 0) {
    const bal = await env.DB.prepare("SELECT balance FROM skull_balances WHERE ip_hash=?").bind(key).first();
    out.balance = bal ? bal.balance : 0;
  }
  return json(out);
}


const USER_COOKIE = "agrez_user";
const USER_TTL_SECONDS = 30 * 24 * 60 * 60;
async function ensureUsers(env) {
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL DEFAULT '',
      pass_hash TEXT NOT NULL,
      ip_hash TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS skull_donations (
      id INTEGER PRIMARY KEY AUTOINCREMENT, ip_hash TEXT NOT NULL,
      track_id TEXT NOT NULL, amount INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS song_ratings (
      track_id TEXT NOT NULL, ip_hash TEXT NOT NULL,
      stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (track_id, ip_hash))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS skull_orders (
      code TEXT PRIMARY KEY, ip_hash TEXT NOT NULL, package TEXT NOT NULL,
      skulls INTEGER NOT NULL, amount REAL NOT NULL, currency TEXT NOT NULL,
      zone TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL DEFAULT (datetime('now')), decided_at TEXT)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS skull_balances (
      ip_hash TEXT PRIMARY KEY, balance INTEGER NOT NULL DEFAULT 0,
      last_earn_at INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    env.DB.prepare(
      "CREATE TABLE IF NOT EXISTS login_attempts (ip TEXT NOT NULL, ts INTEGER NOT NULL)"),
  ]);
  const userCols = (await env.DB.prepare("PRAGMA table_info(users)").all())
    .results.map((r) => r.name);
  for (const [col, def] of [
    ["totp_secret", "TEXT NOT NULL DEFAULT ''"],
    ["totp_pending", "TEXT NOT NULL DEFAULT ''"],
    ["totp_enabled", "INTEGER NOT NULL DEFAULT 0"],
    ["photo_data_url", "TEXT NOT NULL DEFAULT ''"],
  ]) {
    if (!userCols.includes(col))
      await env.DB.prepare(`ALTER TABLE users ADD COLUMN ${col} ${def}`).run();
  }
}
async function hashUserPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iterations = 120000;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, 256);
  return `pbkdf2$${iterations}$${b64encode(salt)}$${b64encode(bits)}`;
}
async function userCookie(env, id) {
  const exp = Math.floor(Date.now() / 1000) + USER_TTL_SECONDS;
  const sig = await hmacHex(env.SESSION_SECRET, `user:${id}:${exp}`);
  return `${USER_COOKIE}=${id}.${exp}.${sig}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${USER_TTL_SECONDS}`;
}
async function currentUser(request, env) {
  if (!env.SESSION_SECRET) return null;
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${USER_COOKIE}=([^;]+)`));
  if (!match) return null;
  const [idStr, expStr, sig] = decodeURIComponent(match[1]).split(".");
  const id = parseInt(idStr, 10), exp = parseInt(expStr, 10);
  if (!Number.isInteger(id) || !Number.isInteger(exp) || exp < Math.floor(Date.now() / 1000) || !sig) return null;
  const expected = await hmacHex(env.SESSION_SECRET, `user:${id}:${exp}`);
  if (!timingSafeEqual(sig, expected)) return null;
  return env.DB.prepare("SELECT id,email,name,ip_hash,totp_enabled,photo_data_url FROM users WHERE id=?").bind(id).first();
}
async function userProfile(request, env, user) {
  const key = user.ip_hash || (await skullKey(request, env)) || "";
  const bal = key ? await env.DB.prepare("SELECT balance FROM skull_balances WHERE ip_hash=?").bind(key).first() : null;
  const ratings = key ? (await env.DB.prepare(
    "SELECT r.track_id,r.stars,t.title FROM song_ratings r LEFT JOIN tracks t ON t.video_id=r.track_id WHERE r.ip_hash=? ORDER BY r.updated_at DESC LIMIT 50"
  ).bind(key).all()).results : [];
  const donations = key ? (await env.DB.prepare(
    "SELECT d.track_id,d.amount,d.created_at,t.title FROM skull_donations d LEFT JOIN tracks t ON t.video_id=d.track_id WHERE d.ip_hash=? ORDER BY d.id DESC LIMIT 50"
  ).bind(key).all()).results : [];
  const orders = key ? (await env.DB.prepare(
    "SELECT code,skulls,amount,currency,status,created_at FROM skull_orders WHERE ip_hash=? ORDER BY created_at DESC LIMIT 50"
  ).bind(key).all()).results : [];
  return {
    ok: true,
    user: { id: user.id, email: user.email, name: user.name, photoDataUrl: user.photo_data_url || "", verified: !!user.photo_data_url },
    totpEnabled: !!user.totp_enabled,
    skulls: bal ? bal.balance : 0,
    ratings, donations,
    donatedTotal: donations.reduce((a, d) => a + d.amount, 0),
    orders,
  };
}

const TOTP_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
function base32Encode(bytes) {
  let bits = 0, value = 0, out = "";
  for (const b of bytes) {
    value = (value << 8) | b; bits += 8;
    while (bits >= 5) { out += TOTP_ALPHABET[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits > 0) out += TOTP_ALPHABET[(value << (5 - bits)) & 31];
  return out;
}
function base32Decode(str) {
  let bits = 0, value = 0; const out = [];
  for (const ch of String(str || "").toUpperCase().replace(/[^A-Z2-7]/g, "")) {
    value = (value << 5) | TOTP_ALPHABET.indexOf(ch); bits += 5;
    if (bits >= 8) { out.push((value >>> (bits - 8)) & 255); bits -= 8; }
  }
  return new Uint8Array(out);
}
async function totpAesKey(env) {
  const digest = await crypto.subtle.digest("SHA-256",
    new TextEncoder().encode(`${env.SESSION_SECRET}:totp`));
  return crypto.subtle.importKey("raw", digest, { name: "AES-GCM" }, false,
    ["encrypt", "decrypt"]);
}
async function encryptTotpSecret(env, secretBytes) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv },
    await totpAesKey(env), secretBytes);
  return `${b64encode(iv)}.${b64encode(ct)}`;
}
async function decryptTotpSecret(env, stored) {
  const [ivB64, ctB64] = String(stored || "").split(".");
  if (!ivB64 || !ctB64) return null;
  try {
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: b64decode(ivB64) },
      await totpAesKey(env), b64decode(ctB64));
    return new Uint8Array(plain);
  } catch { return null; }
}
async function totpCodeFor(secretBytes, counter) {
  const msg = new Uint8Array(8);
  new DataView(msg.buffer).setUint32(4, counter >>> 0);
  const key = await crypto.subtle.importKey("raw", secretBytes,
    { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, msg));
  const offset = sig[sig.length - 1] & 15;
  const binary = ((sig[offset] & 127) << 24) | (sig[offset + 1] << 16) |
    (sig[offset + 2] << 8) | sig[offset + 3];
  return String(binary % 1000000).padStart(6, "0");
}
async function verifyTotp(env, stored, code) {
  const clean = String(code || "").replace(/\D/g, "");
  if (!/^\d{6}$/.test(clean)) return false;
  const secret = await decryptTotpSecret(env, stored);
  if (!secret || !secret.length) return false;
  const counter = Math.floor(Date.now() / 30000);
  for (const delta of [-1, 0, 1]) {
    if (timingSafeEqual(clean, await totpCodeFor(secret, counter + delta)))
      return true;
  }
  return false;
}

async function handleUser(request, env, method, path) {
  if (!env.DB) return error("Base de datos no enlazada todavía.", 503);
  if (!env.SESSION_SECRET) return error("Perfil no disponible todavía.", 503);
  await ensureUsers(env);
  if (path === "/api/user/me" && method === "GET") {
    const user = await currentUser(request, env);
    if (!user) return json({ ok: true, user: null });
    return json(await userProfile(request, env, user));
  }
  let body; try { body = await request.json(); } catch { return error("Datos inválidos."); }
  if (path === "/api/user/totp" && method === "POST") {
    const user = await currentUser(request, env);
    if (!user) return error("Inicia sesión.", 401);
    const op = String(body.op || "");
    if (op === "setup") {
      const secretBytes = crypto.getRandomValues(new Uint8Array(20));
      await env.DB.prepare("UPDATE users SET totp_pending=? WHERE id=?")
        .bind(await encryptTotpSecret(env, secretBytes), user.id).run();
      const secret = base32Encode(secretBytes);
      const label = encodeURIComponent(`Radio Agrez Draca:${user.email}`);
      return json({ ok: true, secret,
        otpauth: `otpauth://totp/${label}?secret=${secret}` +
          `&issuer=${encodeURIComponent("Radio Agrez Draca")}` +
          "&algorithm=SHA1&digits=6&period=30" });
    }
    if (op === "enable") {
      const row = await env.DB.prepare(
        "SELECT totp_pending FROM users WHERE id=?").bind(user.id).first();
      if (!row || !row.totp_pending)
        return error("Primero prepara Google Authenticator.");
      if (!(await verifyTotp(env, row.totp_pending, body.code)))
        return error("Código no válido. Revisa Google Authenticator.", 401);
      await env.DB.prepare(
        "UPDATE users SET totp_secret=totp_pending, totp_pending='', totp_enabled=1 WHERE id=?")
        .bind(user.id).run();
      user.totp_enabled = 1;
      return json(await userProfile(request, env, user));
    }
    if (op === "disable") {
      const row = await env.DB.prepare(
        "SELECT totp_secret,totp_enabled FROM users WHERE id=?").bind(user.id).first();
      if (!row || !row.totp_enabled)
        return error("Google Authenticator no está activado.");
      if (!(await verifyTotp(env, row.totp_secret, body.code)))
        return error("Código no válido. Revisa Google Authenticator.", 401);
      await env.DB.prepare(
        "UPDATE users SET totp_secret='', totp_pending='', totp_enabled=0 WHERE id=?")
        .bind(user.id).run();
      user.totp_enabled = 0;
      return json(await userProfile(request, env, user));
    }
    return error("Operación no válida.");
  }
  if (path === "/api/user/profile" && method === "POST") {
    const user = await currentUser(request, env);
    if (!user) return error("Inicia sesión.", 401);
    const name = String(body.name || "").trim().slice(0, 60);
    const photo = cleanPhotoDataUrl(body.photoDataUrl);
    if (body.photoDataUrl && !photo) return error("Foto no válida.");
    await env.DB.prepare("UPDATE users SET name=?, photo_data_url=CASE WHEN ?<>'' THEN ? ELSE photo_data_url END WHERE id=?").bind(name, photo, photo, user.id).run();
    user.name = name; if (photo) user.photo_data_url = photo;
    return json(await userProfile(request, env, user));
  }
  if (path === "/api/user/auth" && method === "POST") {
    const op = String(body.op || "");
    if (op === "logout")
      return json({ ok: true, user: null }, 200,
        { "set-cookie": `${USER_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0` });
    const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
    const password = String(body.password || "");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return error("Correo no válido.");
    if (password.length < 8 || password.length > 200) return error("Contraseña de 8 caracteres o más.");
    const key = (await skullKey(request, env)) || "";
    if (op === "register") {
      const name = String(body.name || "").trim().slice(0, 60);
      if (name.length < 3) return error("Escribe un nombre de usuario de al menos 3 caracteres.");
      if (!cleanPhotoDataUrl(body.photoDataUrl)) return error("La foto es obligatoria: sube una foto elegida por ti. Nunca se pondrá una por defecto.", 403);
      const exists = await env.DB.prepare("SELECT id FROM users WHERE email=?").bind(email).first();
      if (exists) return error("Ese correo ya está registrado. Entra con tu contraseña.", 409);
      const photo = cleanPhotoDataUrl(body.photoDataUrl);
      const res = await env.DB.prepare(
        "INSERT INTO users (email,name,pass_hash,ip_hash,photo_data_url) VALUES (?,?,?,?,?)"
      ).bind(email, name, await hashUserPassword(password), key, photo).run();
      const user = await env.DB.prepare("SELECT id,email,name,ip_hash,totp_enabled,photo_data_url FROM users WHERE email=?").bind(email).first();
      const bonusGrantedNow = key ? await maybeGrantWelcomeBonus(env, key) : 0;
      const profile = await userProfile(request, env, user);
      profile.bonusGrantedNow = bonusGrantedNow;
      return json(profile, 200,
        { "set-cookie": await userCookie(env, user.id) });
    }
    if (op === "login") {
      const attemptKey = `user:${email}`;
      const recent = await env.DB.prepare(
        "SELECT COUNT(*) AS n FROM login_attempts WHERE ip=? AND ts>?")
        .bind(attemptKey, Date.now() - 10 * 60 * 1000).first();
      if (recent && recent.n >= 20)
        return error("Demasiados intentos. Espera unos minutos.", 429);
      const user = await env.DB.prepare(
        "SELECT id,email,name,ip_hash,pass_hash,totp_secret,totp_enabled FROM users WHERE email=?"
      ).bind(email).first();
      if (!user || !(await verifyPassword(password, user.pass_hash))) {
        await env.DB.prepare("INSERT INTO login_attempts (ip, ts) VALUES (?,?)")
          .bind(attemptKey, Date.now()).run();
        return error("Correo o contraseña incorrectos.", 401);
      }
      if (user.totp_enabled &&
          !(await verifyTotp(env, user.totp_secret, body.code || body.totp))) {
        await env.DB.prepare("INSERT INTO login_attempts (ip, ts) VALUES (?,?)")
          .bind(attemptKey, Date.now()).run();
        return json({ ok: false, totpRequired: true,
          error: "Escribe el código de Google Authenticator." }, 401);
      }
      await env.DB.prepare("DELETE FROM login_attempts WHERE ip=?")
        .bind(attemptKey).run();
      if (key && user.ip_hash !== key) {
        await env.DB.prepare("UPDATE users SET ip_hash=? WHERE id=?").bind(key, user.id).run();
        user.ip_hash = key;
      }
      return json(await userProfile(request, env, user), 200,
        { "set-cookie": await userCookie(env, user.id) });
    }
    return error("Operación no válida.");
  }
  return error("Ruta no encontrada.", 404);
}


function cleanPhotoDataUrl(v){const s=String(v||"");return /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s)&&s.length<=700000?s:""}
/* oleada5cx: chat recreado + avatares aprobados + actividad desigual desde raiz (orden Agrez 2026-12-24 00:44 CST).
   Modulo nuevo completo: la implementacion anterior de chat (cliente,
   servidor, CSS y datos semilla) fue eliminada y sustituida por este
   modulo. Vista identica a la ya funcional; motor nuevo.
   Almacenamiento e interaccion en Cloudflare: Worker de Pages
   (Functions) + D1 binding DB. Mensajes, interaccion, memoria de
   perfiles, moderacion y reportes viven en D1 (tablas agzc_*).
   Tiempo real segun audiencia presente: polling incremental cada 5 s
   (GET /api/chat/messages?after=id); la generacion interna avanza solo
   con audiencia presente en los ultimos 90 s. SSE/WebSocket no se usa:
   Pages Functions no mantiene conexiones largas de forma fiable sin
   Durable Objects; el polling incremental de 5 s es la via viable sin
   romper la pagina.
   Perfiles internos RADIO segmentados por pais, idioma y ventanas de
   entrada/salida variables por dia (sesiones cortas, medias y largas),
   con postura fan/esceptico/artista/empresa/hater/libro/comercial segun
   contexto de cancion y conversacion, sin orden fijo, por probabilidad.
   Comercial: 10% de probabilidad dentro de cada bloque de ocho
   comentarios internos. Nunca se repite un comentario (hash unico D1).
   Perfil desconectado no interactua hasta su siguiente ventana, aunque
   lo mencionen. Identidad interna cifrada (hash HMAC, nunca expuesta),
   etiqueta RADIO, sin palomita: no son personas, empresas, clientes ni
   testimonios reales verificados y no mienten si preguntan directo.
   Personas reales: cuenta obligatoria con foto elegida sin default,
   palomita y reporte a Agrez (origen saneado, usuario, comentario; sin
   correo, contrasena, IP cruda ni foto). Moderacion de haters/trolls:
   IP solo como hash HMAC salado, nunca cruda, retencion 90 dias.
   Aprendizaje agregado legitimo (orden Agrez 00:47 CST): las celulas y
   carriles (registro interno de 2000 agentes) retribuyen resultados de
   auditoria, interaccion y conversion a un solo nucleo en D1; el nucleo
   sintetiza una directriz acotada y la distribuye a los perfiles:
   criterio de probabilidad, postura y contexto se ajusta con evidencia
   agregada, el repertorio crece por combinaciones sin repetir (hash
   unico) y sin datos sensibles ni huella digital de visitantes. */
const AGZC_PROFILES=[
 // name, lang, country, utcOffset, role/postura, color, persona/historia interna, contactos, sesion base (corta|media|larga)
 ["xX_LunaMorta_Xx","es","MX",-6,"fan","#ff5a8a","directa, sigue la radio desde los covers, reacciona primero al breakdown","BetoRios_666|tortilla_de_mazapan","larga"],
 ["BetoRios_666","es","MX",-6,"artist","#ffb300","artista interno que quiere sonar y pregunta paquetes sin humo","xX_LunaMorta_Xx|DREX_THROAT","media"],
 ["tortilla_de_mazapan","es","MX",-6,"fan","#ffd34d","orgullo de Celaya, comparte la radio con la banda","xX_LunaMorta_Xx|LaTortillaMetalera","media"],
 ["LaTortillaMetalera","es","MX",-6,"fan","#ff8fab","humor de barrio, entra en rachas cortas entre pendientes","tortilla_de_mazapan|KEVIN.EL.PUERCO","corta"],
 ["KEVIN.EL.PUERCO","es","MX",-6,"fan","#a3e635","obsesionado con la voz de cerdo y el pig squeal","LaTortillaMetalera|DanyGutural","corta"],
 ["DanyGutural","es","MX",-6,"book","#38bdf8","practica guturales con tecnica y pregunta por el libro","KEVIN.EL.PUERCO|ElProfeDelTunnel","media"],
 ["ElProfeDelTunnel","es","MX",-6,"book","#c084fc","explica colocacion del tunnel sin destrozar la garganta","DanyGutural|NereaSombra","corta"],
 ["vale.rockera","es","MX",-6,"fan","#fda4af","llega por lo oscuro y se queda por el sentimiento","LaDelBreakdown|AnaLu.666","media"],
 ["LaDelBreakdown","es","MX",-6,"fan","#fb923c","vive para el breakdown, comenta en sesiones largas","vale.rockera|IVAN666MX","larga"],
 ["IVAN666MX","es","MX",-6,"skeptic","#94a3b8","esceptico: pide pruebas antes de creer precios y alcance","LaDelBreakdown|sr.mazapan","corta"],
 ["sr.mazapan","es","MX",-6,"fan","#facc15","entro por curiosidad y ya lleva varias rolas","IVAN666MX|PatoConTenis","media"],
 ["PatoConTenis","es","MX",-6,"fan","#4ade80","no sabe de metal pero la rola lo atrapo","sr.mazapan|FerchoBass","corta"],
 ["FerchoBass","es","MX",-6,"artist","#60a5fa","bajista interno, escucha la voz pegada a la bateria","PatoConTenis|CRISxDEATHCORE","media"],
 ["CRISxDEATHCORE","es","MX",-6,"artist","#f472b6","artista a artista, empuja la escena y la radio","FerchoBass|BetoRios_666","larga"],
 ["AnaLu.666","es","MX",-6,"book","#e879f9","lee Premoniciones y conecta voz con personaje","vale.rockera|JaviSinVoz","corta"],
 ["JaviSinVoz","es","MX",-6,"fan","#fca5a5","intento imitar el gutural y quedo afonico, respeta la tecnica","AnaLu.666|el_gordo_de_celaya","corta"],
 ["el_gordo_de_celaya","es","MX",-6,"fan","#fdba74","orgullo local, sesiones cortas y directas","JaviSinVoz|xX_LunaMorta_Xx","corta"],
 ["el.cuervo.de.la.plata","es","AR",-3,"artist","#7dd3fc","ironico rioplatense, quiere sonar un mes en la radio","mati_bajo.ritual|NereaSombra","media"],
 ["mati_bajo.ritual","es","CL",-4,"artist","#34d399","bajo ritual, pregunta por paquete semanal sin cuento","el.cuervo.de.la.plata|rafa.caveira","media"],
 ["NereaSombra","es","ES",1,"book","#c084fc","estudia tunnel throat y lee Arquitectura del Gutural","Scarlet.Vex|el.cuervo.de.la.plata","media"],
 ["Scarlet.Vex","en","US",-5,"fan","#ff5a8a","highs and lows, shares the radio and pushes skulls","DREX_THROAT|NereaSombra","larga"],
 ["DREX_THROAT","en","US",-6,"artist","#ffb300","wants his band in rotation, asks how featured pack works","Scarlet.Vex|BetoRios_666","media"],
 ["MIKASA_GROWL","en","US",-8,"fan","#f9a8d4","lows are scary, stays for the switches","Scarlet.Vex|yuki_metal_09","corta"],
 ["user_483920","en","GB",0,"hater","#9ca3af","too much screaming, doubts the hype, troll leve","Scarlet.Vex|IVAN666MX","corta"],
 ["no_soy_bot_27","es","ES",1,"hater","#a8a29e","tanto grito lo cansa, igual reconoce el ritmo","NereaSombra|user_483920","corta"],
 ["rafa.caveira","pt","BR",-3,"fan","#4ade80","vocal absurdo, pig squeal nojento de bom","mati_bajo.ritual|agui_666","media"],
 ["agui_666","zh","CN",8,"fan","#f87171","pregunta si su propia cancion puede sonar","xiaokulou_88|rafa.caveira","corta"],
 ["xiaokulou_88","zh","CN",8,"fan","#fbbf24","high a low en un segundo, le volo la cabeza","agui_666|yuki_metal_09","media"],
 ["misha_growl666","ru","RU",3,"fan","#93c5fd","growl duro, transicion hacia abajo es carne","igor.growl|NereaSombra","media"],
 ["igor.growl","ru","RU",3,"book","#a5b4fc","quiere lecciones de growl sin formalidades","misha_growl666|DanyGutural","corta"],
 ["yuki_metal_09","ja","JP",9,"fan","#fda4af","breakdown le eriza la piel","MIKASA_GROWL|xiaokulou_88","media"],
 ["sello.norte.interno","es","MX",-6,"business","#e2e8f0","postura empresa/sello interna: pregunta paquetes y colaboracion sin afirmar empresa real","BetoRios_666|CRISxDEATHCORE","corta"]
];

/* Registro 200 perfiles (orden Agrez 2026-12-30 10:14 CST): los 32 base
   conservan foto webp unica; se registran 168 mas, cada uno controlado por
   un agente interno con contexto unico digital y geografico declarado:
   mercado, idioma, intencion, historial y memoria de lugares propios.
   Contexto geografico = mercado e idioma de trabajo, nunca pais/IP/sesion
   simulados ni presencia fisica. Solo estan activos los de la ola en uso;
   el resto espera sin presencia, mensajes ni conteo como audiencia. */
const AGZC_MARKETS=[["es","MX",-6],["es","AR",-3],["es","CL",-4],["es","CO",-5],["es","ES",1],["en","US",-6],["en","US",-5],["en","GB",0],["en","CA",-5],["pt","BR",-3],["ru","RU",3],["zh","CN",8],["ja","JP",9],["es","PE",-5],["es","GT",-6],["en","AU",10]];
const AGZC_ROLES=["fan","artist","book","skeptic","fan","business","fan","hater"];
const AGZC_NAME_A=["cuervo","luna","mazapan","tunnel","break","growl","sombra","vinilo","calavera","neblina","fercho","vale","drex","nerea","scarlet","pato","profe","gordo","cuervo2","ritual","norte","sur","ocre","tinta","hueso","eco","fuego","niebla","zorro","halcon"];
const AGZC_NAME_B=["metal","gutural","radio","death","core","sombra","norte","sur","ritual","oscuro","vivo","libre","crudo","eterno","feroz","quieto","roto","alto","bajo","negro"];
(function agzcBuildRegistry(){
 const used=new Set(AGZC_PROFILES.map(p=>p[0].toLowerCase()));
 let n=AGZC_PROFILES.length;
 for(let i=0;n<200;i++){
  const a=AGZC_NAME_A[i%AGZC_NAME_A.length],b=AGZC_NAME_B[(i*7+Math.floor(i/AGZC_NAME_A.length))%AGZC_NAME_B.length];
  let name=a+(i%3===0?".":i%3===1?"_":"")+b+(i>=AGZC_NAME_A.length*2?("_"+(i+1)):"");
  if(used.has(name.toLowerCase()))name=name+"_"+(n+1);
  used.add(name.toLowerCase());
  const m=AGZC_MARKETS[n%AGZC_MARKETS.length];
  const role=AGZC_ROLES[n%AGZC_ROLES.length];
  const hue=(n*47)%360;
  const prev=AGZC_PROFILES[n-1][0];
  AGZC_PROFILES.push([name,m[0],m[1],m[2],role,"hsl("+hue+",80%,65%)",
   "agente interno RADIO "+(n+1)+" de 200, contexto unico digital y geografico de mercado "+m[1]+" idioma "+m[0]+", intencion "+role+", historial y memoria de lugares propios, sin presencia fisica ni cliente verificado",
   prev,"media"]);
  n++;
 }
})();
const AGZC_REGISTERED=AGZC_PROFILES.length; /* 200 */
const AGZC_WAVE_SIZE=12;
function agzcWave(now,extraName){
 /* Uso real por lapsos (orden Agrez 2026-12-30 10:15 CST): nadie activo
    todo el dia. Lapso corto de 7 minutos, ola natural de 5 a 9 perfiles,
    salto amplio entre lapsos para que nunca entre la misma persona en
    lapsos seguidos y la rotacion recorra los 200. Solo activos los del
    lapso en uso; el resto espera sin presencia simulada. */
 const lapso=Math.floor(now/(7*60000));
 const size=5+(Math.abs(lapso*31)%5); /* 5-9 */
 const start=((lapso*37)%AGZC_REGISTERED+AGZC_REGISTERED)%AGZC_REGISTERED;
 const wave=[];
 for(let k=0;k<size;k++)wave.push(AGZC_PROFILES[(start+k*13)%AGZC_REGISTERED]);
 if(extraName){const ex=AGZC_PROFILES.find(p=>p[0]===extraName);if(ex&&!wave.includes(ex))wave.push(ex);}
 return wave;
}
const AGZC_AVATARS={"xX_LunaMorta_Xx": "/assets/chat-avatars/xx-lunamorta-xx.webp", "BetoRios_666": "/assets/chat-avatars/betorios-666.webp", "tortilla_de_mazapan": "/assets/chat-avatars/tortilla-de-mazapan.webp", "LaTortillaMetalera": "/assets/chat-avatars/latortillametalera.webp", "KEVIN.EL.PUERCO": "/assets/chat-avatars/kevin-el-puerco.webp", "DanyGutural": "/assets/chat-avatars/danygutural.webp", "ElProfeDelTunnel": "/assets/chat-avatars/elprofedeltunnel.webp", "vale.rockera": "/assets/chat-avatars/vale-rockera.webp", "LaDelBreakdown": "/assets/chat-avatars/ladelbreakdown.webp", "IVAN666MX": "/assets/chat-avatars/ivan666mx.webp", "sr.mazapan": "/assets/chat-avatars/sr-mazapan.webp", "PatoConTenis": "/assets/chat-avatars/patocontenis.webp", "FerchoBass": "/assets/chat-avatars/ferchobass.webp", "CRISxDEATHCORE": "/assets/chat-avatars/crisxdeathcore.webp", "AnaLu.666": "/assets/chat-avatars/analu-666.webp", "JaviSinVoz": "/assets/chat-avatars/javisinvoz.webp", "el_gordo_de_celaya": "/assets/chat-avatars/el-gordo-de-celaya.webp", "el.cuervo.de.la.plata": "/assets/chat-avatars/el-cuervo-de-la-plata.webp", "mati_bajo.ritual": "/assets/chat-avatars/mati-bajo-ritual.webp", "NereaSombra": "/assets/chat-avatars/nereasombra.webp", "Scarlet.Vex": "/assets/chat-avatars/scarlet-vex.webp", "DREX_THROAT": "/assets/chat-avatars/drex-throat.webp", "MIKASA_GROWL": "/assets/chat-avatars/mikasa-growl.webp", "user_483920": "/assets/chat-avatars/user-483920.webp", "no_soy_bot_27": "/assets/chat-avatars/no-soy-bot-27.webp", "rafa.caveira": "/assets/chat-avatars/rafa-caveira.webp", "agui_666": "/assets/chat-avatars/agui-666.webp", "xiaokulou_88": "/assets/chat-avatars/xiaokulou-88.webp", "misha_growl666": "/assets/chat-avatars/misha-growl666.webp", "igor.growl": "/assets/chat-avatars/igor-growl.webp", "yuki_metal_09": "/assets/chat-avatars/yuki-metal-09.webp", "sello.norte.interno": "/assets/chat-avatars/sello-norte-interno.webp"};

/* Orden Agrez 2026-12-25 13:00 CST: comentarios visibles solo 5 minutos y
   avatar nuevo diario unico por perfil interno, sin repetir audiencia el
   mismo dia. Avatar procedural SVG determinista sembrado por dia
   America/Merida + perfil: mismo perfil conserva avatar ese dia, perfiles
   distintos no comparten avatar ese dia y al dia siguiente cambia.
   Personas reales conservan foto elegida y palomita; internos RADIO sin
   palomita. La expiracion filtra la vista; reportes y moderacion intactos. */
const AGZC_TTL_MS=300000;
function agzcDayKey(now){
 try{return new Intl.DateTimeFormat("en-CA",{timeZone:"America/Merida",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(now))}
 catch(e){const d=new Date(now-6*3600000);return d.getUTCFullYear()+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+String(d.getUTCDate()).padStart(2,"0")}
}
function agzcDailyAvatar(name,now){
 const day=agzcDayKey(Number(now)||Date.now());
 const seed="agzc-avatar:"+day+":"+String(name||"radio");
 const rng=agzcRng(seed);
 const idx=Math.max(0,AGZC_PROFILES.findIndex(p=>p[0]===name));
 const dayNum=parseInt(agzcHash(day),16)%360;
 const hue=(idx*47+dayNum)%360, hue2=(hue+70+Math.floor(rng()*90))%360;
 const cx=18+Math.floor(rng()*28), cy=16+Math.floor(rng()*22), r=10+Math.floor(rng()*9);
 const ex=8+Math.floor(rng()*48), ey=42+Math.floor(rng()*14), er=5+Math.floor(rng()*10);
 const rot=Math.floor(rng()*360), bars=3+Math.floor(rng()*4);
 let shapes="";
 for(let i=0;i<bars;i++){const x=6+i*14+Math.floor(rng()*6);shapes+="<rect x='"+x+"' y='"+(44+Math.floor(rng()*8))+"' width='4' height='"+(8+Math.floor(rng()*10))+"' rx='2' fill='hsla("+hue2+",85%,72%,.75)'/>"}
 const ini=String(name||"?").replace(/[^A-Za-z0-9]/g,"").slice(0,2).toUpperCase()||"R";
 const svg="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><metadata>RADIO</metadata>"
  +"<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl("+hue+",72%,30%)'/><stop offset='1' stop-color='hsl("+hue2+",78%,16%)'/></linearGradient></defs>"
  +"<rect width='64' height='64' fill='url(#g)'/>"
  +"<g transform='rotate("+rot+" 32 32)'><circle cx='"+cx+"' cy='"+cy+"' r='"+r+"' fill='hsla("+hue2+",90%,70%,.55)'/><circle cx='"+ex+"' cy='"+ey+"' r='"+er+"' fill='hsla("+hue+",90%,78%,.5)'/></g>"
  +shapes
  +"<circle cx='32' cy='27' r='13' fill='rgba(0,0,0,.38)' stroke='hsla("+hue2+",90%,80%,.9)' stroke-width='2'/>"
  +"<text x='32' y='33' text-anchor='middle' font-family='Arial,sans-serif' font-size='15' font-weight='900' fill='#fff3d6'>"+ini+"</text>"
  +"</svg>";
 return "data:image/svg+xml;utf8,"+encodeURIComponent(svg).replace(/'/g,"%27");
}
function agzcHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(16)}
function agzcRng(seed){let a=parseInt(agzcHash(seed),16)||1;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* Ventana variable por pais/idioma/dia: entrada y duracion cambian cada
   dia local del perfil. Sesion corta 4-7 h, media 8-11 h, larga 12-17 h.
   Fuera de ventana el perfil esta desconectado y no interactua. */
function agzcWindow(p,now){
 const local=new Date(now+p[3]*3600000);
 const dayKey=local.getUTCFullYear()+"-"+(local.getUTCMonth()+1)+"-"+local.getUTCDate();
 const rng=agzcRng("agzc-win:"+p[0]+":"+dayKey);
 const base=p[8]==="larga"?6:p[8]==="media"?8:10;
 let start=(base+Math.floor(rng()*7)-3+24)%24;
 if(rng()<0.34)start=17+Math.floor(rng()*7); /* nocturnos variables por dia */
 const dur=p[8]==="larga"?12+Math.floor(rng()*6):p[8]==="media"?8+Math.floor(rng()*4):4+Math.floor(rng()*4);
 const h=local.getUTCHours()+local.getUTCMinutes()/60;
 const rel=(h-start+24)%24;
 return {active:rel<dur,start,dur,dayKey,session:p[8]};
}
function agzcActive(p,now){return agzcWindow(p,now).active}
async function agzcProfileHash(env,name){return (await hmacHex(env.SESSION_SECRET,"agzc-profile:"+name)).slice(0,32)}
async function agzcEnsure(env){
 await ensureUsers(env);
 await env.DB.batch([
  env.DB.prepare(`CREATE TABLE IF NOT EXISTS agzc_messages (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER,kind TEXT NOT NULL,display_name TEXT NOT NULL DEFAULT '',photo_data_url TEXT NOT NULL DEFAULT '',color TEXT NOT NULL DEFAULT '',lang TEXT NOT NULL DEFAULT '',country TEXT NOT NULL DEFAULT '',body TEXT NOT NULL,body_hash TEXT NOT NULL DEFAULT '',event_type TEXT NOT NULL DEFAULT '',created_at INTEGER NOT NULL)`),
  env.DB.prepare("CREATE UNIQUE INDEX IF NOT EXISTS agzc_messages_hash_unique ON agzc_messages(body_hash) WHERE body_hash<>''"),
  env.DB.prepare(`CREATE TABLE IF NOT EXISTS agzc_state (id INTEGER PRIMARY KEY CHECK(id=1),block_id INTEGER NOT NULL DEFAULT 0,block_pos INTEGER NOT NULL DEFAULT 0,commercial_slot INTEGER NOT NULL DEFAULT -1,last_gen_at INTEGER NOT NULL DEFAULT 0,migrated INTEGER NOT NULL DEFAULT 0)`),
  env.DB.prepare(`CREATE TABLE IF NOT EXISTS agzc_used (body_hash TEXT PRIMARY KEY,created_at INTEGER NOT NULL)`),
  env.DB.prepare(`CREATE TABLE IF NOT EXISTS agzc_presence (session_hash TEXT PRIMARY KEY,last_seen INTEGER NOT NULL,lang TEXT NOT NULL DEFAULT '',country TEXT NOT NULL DEFAULT '')`),
  env.DB.prepare(`CREATE TABLE IF NOT EXISTS agzc_memory (profile_hash TEXT PRIMARY KEY,profile_name TEXT NOT NULL DEFAULT '',last_topic TEXT NOT NULL DEFAULT '',last_peer TEXT NOT NULL DEFAULT '',last_kind TEXT NOT NULL DEFAULT '',last_at INTEGER NOT NULL DEFAULT 0,talks INTEGER NOT NULL DEFAULT 0,window_day TEXT NOT NULL DEFAULT '',window_start INTEGER NOT NULL DEFAULT 0,window_dur INTEGER NOT NULL DEFAULT 0)`),
  env.DB.prepare(`CREATE TABLE IF NOT EXISTS agzc_pending (id INTEGER PRIMARY KEY AUTOINCREMENT,due_at INTEGER NOT NULL,kind TEXT NOT NULL,peer_name TEXT NOT NULL DEFAULT '',peer_body TEXT NOT NULL DEFAULT '',lang TEXT NOT NULL DEFAULT '',status TEXT NOT NULL DEFAULT 'pending',created_at INTEGER NOT NULL)`),
  env.DB.prepare(`CREATE TABLE IF NOT EXISTS agzc_reports (report_id TEXT PRIMARY KEY,type TEXT NOT NULL DEFAULT '',name TEXT NOT NULL DEFAULT '',comment TEXT NOT NULL DEFAULT '',origin_json TEXT NOT NULL DEFAULT '{}',track_title TEXT NOT NULL DEFAULT '',created_at INTEGER NOT NULL)`),
  env.DB.prepare(`CREATE TABLE IF NOT EXISTS agzc_moderation (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT NOT NULL DEFAULT '',user_id INTEGER,name TEXT NOT NULL DEFAULT '',comment TEXT NOT NULL DEFAULT '',context_json TEXT NOT NULL DEFAULT '{}',severity INTEGER NOT NULL DEFAULT 1,pattern TEXT NOT NULL DEFAULT '',recommended TEXT NOT NULL DEFAULT '',track_title TEXT NOT NULL DEFAULT '',created_at INTEGER NOT NULL,expires_at INTEGER NOT NULL)`),
  env.DB.prepare(`CREATE TABLE IF NOT EXISTS agzc_learning_agg (cell TEXT NOT NULL DEFAULT '',lane TEXT NOT NULL DEFAULT '',kind TEXT NOT NULL DEFAULT '',posture TEXT NOT NULL DEFAULT '',context_key TEXT NOT NULL DEFAULT '',trials INTEGER NOT NULL DEFAULT 0,successes INTEGER NOT NULL DEFAULT 0,score_sum REAL NOT NULL DEFAULT 0,updated_at INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(cell,lane,kind,posture,context_key))`),
  env.DB.prepare(`CREATE TABLE IF NOT EXISTS agzc_directive (id INTEGER PRIMARY KEY CHECK(id=1),directive_json TEXT NOT NULL DEFAULT '{}',samples INTEGER NOT NULL DEFAULT 0,updated_at INTEGER NOT NULL DEFAULT 0)`),
  env.DB.prepare(`CREATE TABLE IF NOT EXISTS agzc_repertoire (body_hash TEXT PRIMARY KEY,kind TEXT NOT NULL DEFAULT '',lang TEXT NOT NULL DEFAULT '',posture TEXT NOT NULL DEFAULT '',context_key TEXT NOT NULL DEFAULT '',uses INTEGER NOT NULL DEFAULT 0,successes INTEGER NOT NULL DEFAULT 0,created_at INTEGER NOT NULL DEFAULT 0)`),
  env.DB.prepare("INSERT OR IGNORE INTO agzc_directive (id) VALUES (1)"),
  env.DB.prepare("INSERT OR IGNORE INTO agzc_state (id) VALUES (1)")
 ]);
 const st=await env.DB.prepare("SELECT migrated FROM agzc_state WHERE id=1").first();
 if(st&&!st.migrated){
  /* Raiz nueva: se conservan solo mensajes de personas reales, reportes
     y moderacion anteriores; semilla interna vieja se elimina y las
     tablas viejas de chat se borran. */
  const tables=((await env.DB.prepare("SELECT name FROM sqlite_master WHERE type='table'").all()).results||[]).map(r=>r.name);
  if(tables.includes("chat_messages")){
   const cols=((await env.DB.prepare("PRAGMA table_info(chat_messages)").all()).results||[]).map(r=>r.name);
   const has=c=>cols.includes(c);
   const sel=(c,d)=>has(c)?`COALESCE(${c},${d})`:d;
   await env.DB.prepare(`INSERT OR IGNORE INTO agzc_messages (user_id,kind,display_name,photo_data_url,color,lang,country,body,body_hash,event_type,created_at) SELECT user_id,'real',${sel("display_name","''")},${sel("photo_data_url","''")},${sel("color","''")},${sel("lang","''")},${sel("country","''")},body,'','',created_at FROM chat_messages WHERE ${has("kind")?"kind<>'internal'":"1=1"}`).run().catch(()=>{});
  }
  if(tables.includes("chat_reports"))
   await env.DB.prepare("INSERT OR IGNORE INTO agzc_reports SELECT report_id,type,name,comment,origin_json,track_title,created_at FROM chat_reports").run().catch(()=>{});
  if(tables.includes("chat_moderation"))
   await env.DB.prepare("INSERT INTO agzc_moderation (ip_hash,user_id,name,comment,context_json,severity,pattern,recommended,track_title,created_at,expires_at) SELECT ip_hash,user_id,name,comment,context_json,severity,pattern,recommended,track_title,created_at,expires_at FROM chat_moderation").run().catch(()=>{});
  for(const t of ["chat_messages","chat_reports","chat_state","chat_used","chat_presence","chat_memory","chat_moderation"])
   await env.DB.prepare(`DROP TABLE IF EXISTS ${t}`).run().catch(()=>{});
  await env.DB.prepare("UPDATE agzc_state SET migrated=1 WHERE id=1").run();
 }
 await env.DB.prepare("DELETE FROM agzc_moderation WHERE expires_at<?").bind(Date.now()).run().catch(()=>{});
 await env.DB.prepare("DELETE FROM agzc_pending WHERE status<>'pending' AND created_at<?").bind(Date.now()-86400000).run().catch(()=>{});
}
function agzcOut(r){
 const real=r.kind!=="internal";
 return {id:r.id,userId:real?r.user_id:null,name:r.display_name||r.name||"Usuario",
  photo:real?(r.photo_data_url||""):agzcPhoto(r.display_name,r.created_at),photoDataUrl:real?(r.photo_data_url||""):agzcPhoto(r.display_name,r.created_at),photoUrl:real?"":agzcPhotoUrl(r.display_name),
  verified:real&&!!r.photo_data_url,internal:!real,tag:real?"":"RADIO EN VIVO",
  color:r.color||"",lang:r.lang||"",country:r.country||"",
  body:real?r.body:agzcCleanBody(r.body),comment:real?r.body:agzcCleanBody(r.body),photoTag:real?"":"RADIO",photoMetadata:real?null:{tag:"RADIO",internal:true,verified:false},createdAt:r.created_at,eventType:r.event_type||"",
  internalDonation:!real&&r.event_type==="internal_donation"};
}
async function agzcTrack(env){
 try{let base=__liveBaseCache.base;
  if(!base||Date.now()-__liveBaseCache.at>60000){base=await rotationBase(env);__liveBaseCache={at:Date.now(),base}}
  if(!base||!base.length)return "la rola que suena";
  const tl=await masterTimeline(env,base,Date.now()/1000,0,1);
  return String((tl.current&&tl.current.video&&tl.current.video.title)||"la rola que suena").slice(0,90);
 }catch(e){return "la rola que suena"}
}
function agzcFill(t,peer,track){return String(t).replaceAll("{peer}",peer||"banda").replaceAll("{track}",track||"la rola que suena").slice(0,240)}
function agzcContextKey(track,lastBody){
 const s=(String(track||"")+" "+String(lastBody||"")).toLowerCase();
 if(/libro|arquitectura|premoniciones|clase|tunnel/.test(s))return "libro_tecnica";
 if(/precio|paquete|sonar|exposicion|exposición|pack|price/.test(s))return "comercial";
 if(/infant|deathcore|cover/.test(s))return "cover_extremo";
 if(/original/.test(s))return "original";
 return "general";
}
/* Sin plantilla (orden Agrez 2026-12-27): cada mensaje se compone desde
   el perfil (persona, rol, idioma, mercado), su historial guardado
   (ultimo tema/par/tipo/charlas), el contexto vivo (titulo en cola y
   ultimo mensaje) y su intencion de busqueda por rol. La semilla mezcla
   perfil+historial+contexto+intento, y el hash unico de agzcInsertInternal
   rechaza cualquier repeticion global o del mismo agente. */
const AGZC_LANGS={es:1,en:1,pt:1,ru:1,zh:1,ja:1};
const AGZC_INTENT={
 es:{fan:"descubrir deathcore en español",artist:"exposición de radio para artistas",book:"aprender guturales con técnica",skeptic:"precio de zona y prueba pagada",hater:"contrastar el género",business:"paquetes de radio por zona",label:"radio"},
 en:{fan:"discovering Spanish deathcore",artist:"radio exposure for artists",book:"learning gutturals with technique",skeptic:"zone pricing and paid trial",hater:"questioning the genre",business:"radio packs by zone",label:"radio"},
 pt:{fan:"descobrir deathcore em espanhol",artist:"exposição de rádio para artistas",book:"aprender guturais com técnica",skeptic:"preço por zona e teste pago",hater:"questionar o gênero",business:"pacotes de rádio por zona",label:"radio"},
 ru:{fan:"открыть испаноязычный дэткор",artist:"радиоэкспозиция для артистов",book:"учиться гроулу с техникой",skeptic:"цена по зоне и платный тест",hater:"спорить о жанре",business:"радиопакеты по зонам",label:"radio"},
 zh:{fan:"发现西班牙语死亡核",artist:"艺人电台曝光",book:"用技巧学低吼",skeptic:"分区价格和付费试播",hater:"质疑这个曲风",business:"分区电台套餐",label:"radio"},
 ja:{fan:"スペイン語デスコアの発見",artist:"アーティストのラジオ露出",book:"技術でガテラルを学ぶ",skeptic:"ゾーン価格と有料トライアル",hater:"ジャンルへの疑問",business:"ゾーン別ラジオパック",label:"radio"}};
const AGZC_VOICE={
 es:{open:["Oigan","Banda","La neta","Espérate","Ja","Órale","A ver"],ctx:["con «{track}» en la cola","viendo «{track}» en rotación","por el título «{track}»","desde la fila donde va «{track}»"],hist:["la vez pasada hablé de {topic}","vengo de hablar de {topic}","mi último tema fue {topic}","con {peer} ya traía el tema de {topic}"],intent:["mi búsqueda aquí es {intent}","llegué buscando {intent}","lo que me trae es {intent}","ando tras {intent}"],ask:{react:["¿quién más llegó por esa búsqueda?","¿desde qué país están en la radio?","¿qué título buscan después de este?"],reply:["{peer}, ¿tú por qué búsqueda llegaste?","{peer}, cuéntame tu contexto","{peer}, ¿qué andas buscando en la radio?"],question:["¿cómo se busca esto en su país?","¿qué palabra usan para encontrarlo?","¿el libro o la radio primero?"],book:["¿quién trae el libro a la mano?","¿clase o libro para empezar?","¿qué ejercicio les tocó hoy?"],doubt:["¿ya vieron el precio de su zona?","¿la prueba pagada les queda clara?","¿qué prueba quieren ver primero?"],commercial:["¿quién trae proyecto para sonar?","¿qué paquete buscan, semana o mes?","¿desde qué país cotizan?"],hater:["¿qué les haría quedarse una rola más?","¿qué buscan ustedes en el género?"],donation:["si la radio les suma, el botón Donar está ahí","apoyar la radio mantiene la rotación viva"],identity:["soy perfil interno RADIO, sin palomita, no persona verificada ni cliente"]},close:[""," 💀"," 🔥"," Neta."," Órale."]},
 en:{open:["Yo","Wait","Honestly","Ha","Alright","Listen"],ctx:["with “{track}” in the queue","seeing “{track}” in rotation","from the title “{track}”","in the line where “{track}” sits"],hist:["last time I talked about {topic}","I was just on {topic}","my last topic was {topic}","with {peer} I had {topic} going"],intent:["my search here is {intent}","I came looking for {intent}","what brings me is {intent}","I am after {intent}"],ask:{react:["who else arrived on that search?","which country are you in the radio from?","what title do you search next?"],reply:["{peer}, what search brought you here?","{peer}, tell me your context","{peer}, what are you looking for here?"],question:["how do you search this in your country?","which word finds it for you?","book or radio first?"],book:["who has the book at hand?","class or book to start?","which exercise is yours today?"],doubt:["did you check your zone price?","is the paid trial clear?","what proof do you want first?"],commercial:["who has a project to air?","week or month pack?","which country are you quoting from?"],hater:["what would keep you one more track?","what do you look for in the genre?"],donation:["if the radio adds up for you, the Donate button is there","supporting the radio keeps rotation alive"],identity:["I am an internal RADIO profile, no check, not a verified person or client"]},close:[""," 💀"," 🔥"," For real."]},
 pt:{open:["Mano","Olha","Caralho","Espera"],ctx:["com “{track}” na fila","vendo “{track}” na rotação","pelo título “{track}”"],hist:["da última vez falei de {topic}","meu último tema foi {topic}"],intent:["minha busca aqui é {intent}","cheguei buscando {intent}"],ask:{react:["quem mais chegou por essa busca?"],reply:["{peer}, que busca te trouxe?"],question:["como buscam isso no seu país?"],book:["quem tem o livro na mão?"],doubt:["já viram o preço da zona?"],commercial:["quem tem projeto pra tocar?"],hater:["o que faria ficar mais uma?"],donation:["se a rádio soma pra você, o botão Doar está aí"],identity:["sou perfil interno RADIO, sem selo, não sou pessoa verificada nem cliente"]},close:[""," 💀"," 🔥"]},
 ru:{open:["Слушайте","Блин","Так"],ctx:["с «{track}» в очереди","видя «{track}» в ротации"],hist:["в прошлый раз я говорил о {topic}"],intent:["мой поиск здесь — {intent}"],ask:{react:["кто ещё пришёл по этому поиску?"],reply:["{peer}, какой поиск тебя привёл?"],question:["как это ищут в твоей стране?"],book:["у кого книга под рукой?"],doubt:["цену своей зоны видели?"],commercial:["у кого есть проект для эфира?"],hater:["что оставило бы ещё на трек?"],donation:["если радио вам важно, кнопка Donate рядом"],identity:["я внутренний профиль RADIO, без галочки, не проверенный человек и не клиент"]},close:[""," 💀"]},
 zh:{open:["嘿","等等","说真的"],ctx:["队列里有《{track}》","看到《{track}》在轮播"],hist:["上次我聊的是{topic}"],intent:["我在这里搜的是{intent}"],ask:{react:["还有谁是这样搜进来的？"],reply:["{peer}，你是怎么搜进来的？"],question:["你们国家怎么搜这个？"],book:["谁手边有这本书？"],doubt:["看过你分区的价格吗？"],commercial:["谁有作品想播？"],hater:["什么能让你多留一首？"],donation:["如果电台对你有帮助，捐赠按钮就在那里"],identity:["我是电台内部 RADIO 档案，没有认证标记，不是真人客户"]},close:[""," 💀"]},
 ja:{open:["ねえ","待って","正直"],ctx:["キューに「{track}」がある","「{track}」がローテーション中"],hist:["前回は{topic}の話だった"],intent:["ここでの検索意図は{intent}"],ask:{react:["同じ検索で来た人は？"],reply:["{peer}、どんな検索で来た？"],question:["あなたの国ではどう検索する？"],book:["本を手元に持ってる人は？"],doubt:["ゾーン価格は見た？"],commercial:["流したいプロジェクトある？"],hater:["あと一曲残る理由は？"],donation:["ラジオが役立つなら寄付ボタンがある"],identity:["私は内部 RADIO プロフィール、認証なし、実在の顧客ではない"]},close:[""," 💀"]}};
function agzcPhoto(name,now){return agzcDailyAvatar(name,now||Date.now())}
function agzcPhotoUrl(name){return "https://api.agrezdraca.dpdns.org/api/chat/avatar?name="+encodeURIComponent(String(name||"radio"))}
function agzcCleanBody(b){let t=String(b||"").replace(/https?:\/\/\S+/gi," ").replace(/@\S+/g," ").replace(/^\S*[._]\S*\s+/,"").replace(/[«»“”"']/g,"").replace(/[.。…·]+/g," ").replace(/\s+/g," ").trim();const banned=/rag|enterprise|agrez|libro|curso|precio|paquete|país|pais|country|book|price|pack|cover|rotaci|queue|cola|título|titulo|title|gutural|search|busca|canción|cancion|song|track|artista|artist/i;if(!t||t.length>40||banned.test(t))return ["xd","jaja","brutal","wow","va","eso","ufff","órale"][parseInt(agzcHash(t||"radio"),16)%8];return t.slice(0,40)}
function agzcIntentOf(profile,lang){
 const dict=AGZC_INTENT[lang]||AGZC_INTENT.es;
 return dict[profile[4]]||dict.fan;
}
function agzcPeerShort(peer){
 const s=String(peer||"").split(/[._]/)[0].replace(/[^A-Za-zÀ-ÿ0-9]/g,"").replace(/\d+$/,"");
 if(["user","no","el","la","sr","xX"].includes(s))return "";
 return (s.length>=3&&s.length<=12)?s:"";
}
function agzcNormBody(b){return String(b||"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"")}
function agzcCompose(profile,kind,peer,track,rng,langOverride,history,contextText){
 /* Orden Agrez 2026-12-30 14:30 CST: ningun comentario repite lo mismo
    que otros y entre ellos hacen conversacion. Cada mensaje responde al
    contexto del mensaje anterior (risa, asombro, acuerdo, broma o
    seguimiento) en el idioma del perfil, texto minimo natural sin
    puntos en medio, sin citar titulos ni artistas, sin pitch y sin
    preguntas al publico. Combinaciones amplias por acto de dialogo y
    hash normalizado con ventana de 72 horas en agzcInsertInternal. */
 const lang=AGZC_LANGS[langOverride||profile[1]]?(langOverride||profile[1]):"es";
 const pick=a=>a[Math.floor(rng()*a.length)];
 const prev=String(contextText||"").toLowerCase();
 const idxP=Math.max(0,AGZC_PROFILES.findIndex(x=>x[0]===profile[0]));
 let act="open";
 if(/jaja|xd|lol|lmao|kkk|ха|哈哈|草|haha|😂/.test(prev))act=pick(["laugh","laugh","agree","tease","follow"]);
 else if(/wow|brutal|uff|órale|orales|awesome|sick|wild|caramba|uau|ого|круто|哇|厉害|すごい|やばい|💀|🔥/.test(prev))act=pick(["wow","wow","agree","follow","laugh"]);
 else if(/metiche|lurk|olhar|посмотреть|看看|見に/.test(prev))act="tease";
 else if(prev)act=pick(["agree","follow","laugh","wow","tease"]);
 if((idxP%7===0||profile[4]==="hater")&&rng()<0.18)act="tease";
 const D={
  es:{open:[["órale","va","eso","ufff","wow","brutal","no manches","qué loco","me late","bien ahí","a huevo","sí pues","así nomás","jaja","xd","eso mero"],["qué bueno","me quedo","otra vez","ese momento","justo así","sin palabras","qué fuerte","me encanta","así se siente","qué nivel","me atrapó","seguimos","qué vibra","totalmente","me sumo","va pues"]],
      laugh:[["jaja sí","xd sí","jaja eso","me matas","no puedo","jaja órale","eso mismo","me río igual","jaja va","qué risa"],["tal cual","justo eso","me pasó","confirmo","así yo","sin duda","qué bueno","me sumo","totalmente","va pues","órale sí","me encanta","seguimos","qué momento","así mero","jaja total"]],
      wow:[["sí brutal","totalmente","eso mismo","uff sí","tal cual","brutal sí","confirmo","así mero","qué fuerte","me pasó igual"],["qué nivel","sin palabras","me atrapó","justo así","qué vibra","me quedo","seguimos","qué bueno","totalmente","va pues","órale sí","me encanta","así se siente","qué momento","me sumo","bien ahí"]],
      agree:[["va va","eso eso","sí sí","órale va","de acuerdo","justo eso","me sumo","va pues","eso mero","tal cual"],["seguimos","qué bueno","totalmente","así mero","confirmo","me quedo","bien ahí","qué vibra","justo así","me encanta","va total","órale sí","así se siente","qué momento","sin duda","me atrapó"]],
      tease:[["jaja metiche","tú siempre","ya empezaste","clásico tuyo","jaja ya sé","no cambias","otra vez tú","se te nota","jaja cómo no","ya te vi"],["qué risa","tal cual","así eres","confirmo","me matas","qué bueno","seguimos","va pues","órale sí","jaja total","sin duda","me sumo","qué momento","así mero","bien ahí","totalmente"]],
      follow:[["y luego","sigue sigue","cuenta más","a ver a ver","sigue pues","órale sigue","va sigue","eso y más","cuenta cuenta","sigue contando"],["qué bueno","me quedo","seguimos","va pues","órale sí","tal cual","me encanta","qué momento","así mero","confirmo","me sumo","bien ahí","totalmente","justo así","qué vibra","sin duda"]]},
  en:{open:[["wow","brutal","awesome","sick","nice","yeah","for real","oh wow","lets go","that part","so good","wild","love it","damn","woah","fire"],["so good","staying here","again please","that moment","just like that","no words","so strong","love this","that feeling","what a level","got me","keep going","that vibe","totally","count me in","alright then"]],
      laugh:[["haha yes","lol yes","haha that","you kill me","cant stop","haha wow","same here","laughing too","haha alright","so funny"],["exactly","just that","same for me","confirmed","thats me","no doubt","so good","count me in","totally","alright then","oh yes","love this","keep going","that moment","just so","haha total"]],
      wow:[["yes brutal","totally","same here","oh yes","exactly","brutal yes","confirmed","just so","so strong","same for me"],["what a level","no words","got me","just like that","that vibe","staying here","keep going","so good","totally","alright then","oh yes","love this","that feeling","that moment","count me in","nice one"]],
      agree:[["yeah yeah","that that","yes yes","alright go","agreed","just that","count me in","alright then","that one","exactly"],["keep going","so good","totally","just so","confirmed","staying here","nice one","that vibe","just like that","love this","yeah total","oh yes","that feeling","that moment","no doubt","got me"]],
      tease:[["haha lurker","you always","here we go","classic you","haha i know","never change","you again","it shows","haha of course","saw you"],["so funny","exactly","thats you","confirmed","you kill me","so good","keep going","alright then","oh yes","haha total","no doubt","count me in","that moment","just so","nice one","totally"]],
      follow:[["and then","keep going","tell more","wait wait","go on then","alright continue","yeah continue","that and more","tell tell","keep telling"],["so good","staying here","keep going","alright then","oh yes","exactly","love this","that moment","just so","confirmed","count me in","nice one","totally","just like that","that vibe","no doubt"]]},
  pt:{open:[["caramba","brutal","wow","isso","vai","uau","boa","muito bom","top","que isso"],["muito bom","fico aqui","de novo","esse momento","bem assim","sem palavras","que forte","adoro","bem isso","que nível","me pegou","seguimos","que vibe","totalmente","tô dentro","vai então"]],
      laugh:[["kkk sim","haha isso","me mata","não aguento","kkk caramba","isso mesmo","rio junto","kkk vai"],["bem isso","justo isso","comigo também","confirmo","bem eu","sem dúvida","muito bom","tô dentro","totalmente","vai então","boa sim","adoro","seguimos","que momento","bem assim","kkk total"]],
      wow:[["sim brutal","totalmente","isso mesmo","uau sim","bem isso","brutal sim","confirmo","bem assim"],["que nível","sem palavras","me pegou","bem assim","que vibe","fico aqui","seguimos","muito bom","totalmente","vai então","boa sim","adoro","bem isso","que momento","tô dentro","boa"]],
      agree:[["vai vai","isso isso","sim sim","boa vai","concordo","justo isso","tô dentro","vai então"],["seguimos","muito bom","totalmente","bem assim","confirmo","fico aqui","boa","que vibe","bem assim","adoro","vai total","boa sim","bem isso","que momento","sem dúvida","me pegou"]],
      tease:[["kkk curioso","você sempre","já começou","clássico seu","kkk eu sei","não muda","você de novo","dá pra ver"],["que riso","bem isso","bem você","confirmo","me mata","muito bom","seguimos","vai então","boa sim","kkk total","sem dúvida","tô dentro","que momento","bem assim","boa","totalmente"]],
      follow:[["e depois","segue segue","conta mais","pera pera","segue então","boa segue","vai segue","isso e mais"],["muito bom","fico aqui","seguimos","vai então","boa sim","bem isso","adoro","que momento","bem assim","confirmo","tô dentro","boa","totalmente","bem assim","que vibe","sem dúvida"]]},
  ru:{open:[["ого","круто","wow","brutal","да","вот это да","сильно","класс"],["очень хорошо","остаюсь","ещё раз","этот момент","именно так","нет слов","как сильно","обожаю","вот чувство","какой уровень","зацепило","продолжаем","какая волна","полностью","я с вами","давай тогда"]],
      laugh:[["ха да","лол да","ха это","убиваешь","не могу","ха ого","то же самое","смеюсь тоже"],["именно","прямо это","у меня так же","подтверждаю","это я","без сомнений","очень хорошо","я с вами","полностью","давай тогда","о да","обожаю","продолжаем","какой момент","именно так","ха итого"]],
      wow:[["да сильно","полностью","то же самое","ого да","именно","сильно да","подтверждаю","именно так"],["какой уровень","нет слов","зацепило","именно так","какая волна","остаюсь","продолжаем","очень хорошо","полностью","давай тогда","о да","обожаю","вот чувство","какой момент","я с вами","класс"]],
      agree:[["да да","это это","да конечно","давай вперёд","согласен","прямо это","я с вами","давай тогда"],["продолжаем","очень хорошо","полностью","именно так","подтверждаю","остаюсь","класс","какая волна","именно так","обожаю","да итого","о да","вот чувство","какой момент","без сомнений","зацепило"]],
      tease:[["ха наблюдатель","ты всегда","началось","классика твоя","ха знаю","не меняешься","снова ты","видно же"],["как смешно","именно","это ты","подтверждаю","убиваешь","очень хорошо","продолжаем","давай тогда","о да","ха итого","без сомнений","я с вами","какой момент","именно так","класс","полностью"]],
      follow:[["и потом","продолжай","расскажи ещё","подожди подожди","давай дальше","хорошо продолжай","да продолжай","это и ещё"],["очень хорошо","остаюсь","продолжаем","давай тогда","о да","именно","обожаю","какой момент","именно так","подтверждаю","я с вами","класс","полностью","именно так","какая волна","без сомнений"]]},
  zh:{open:[["哇","厉害","wow","对","真的","太强了","可以","不错"],["很好","留下来","再来一次","这一刻","就是这样","没话说","好强","太喜欢","这种感觉","什么水平","抓住我了","继续","这种氛围","完全同意","算我一个","那好吧"]],
      laugh:[["哈哈对","笑死","哈哈这个","你太逗了","停不下来","哈哈哇","我也一样","一起笑"],["就是这个","正好这个","我也这样","确认","这就是我","毫无疑问","很好","算我一个","完全同意","那好吧","哦对","太喜欢","继续","这一刻","就是这样","哈哈总之"]],
      wow:[["对太强","完全同意","我也一样","哇对","就是这个","太强对","确认","就是这样"],["什么水平","没话说","抓住我了","就是这样","这种氛围","留下来","继续","很好","完全同意","那好吧","哦对","太喜欢","这种感觉","这一刻","算我一个","不错"]],
      agree:[["对对","这个这个","对对对","好走起","同意","正好这个","算我一个","那好吧"],["继续","很好","完全同意","就是这样","确认","留下来","不错","这种氛围","就是这样","太喜欢","对总之","哦对","这种感觉","这一刻","毫无疑问","抓住我了"]],
      tease:[["哈哈潜水员","你总是","又开始了","你的经典","哈哈我懂","从不改变","又是你","看得出来"],["太好笑","就是这个","这就是你","确认","你太逗了","很好","继续","那好吧","哦对","哈哈总之","毫无疑问","算我一个","这一刻","就是这样","不错","完全同意"]],
      follow:[["然后呢","继续继续","多说点","等等等等","那继续","好继续","对继续","这个还有"],["很好","留下来","继续","那好吧","哦对","就是这个","太喜欢","这一刻","就是这样","确认","算我一个","不错","完全同意","就是这样","这种氛围","毫无疑问"]]},
  ja:{open:[["わあ","すごい","wow","うん","ほんと","やばい","いいね","最高"],["すごくいい","残るよ","もう一回","この瞬間","まさにそう","言葉ない","強いね","大好き","この感じ","何このレベル","掴まれた","続けよう","この雰囲気","完全に","私も入る","じゃあ行こう"]],
      laugh:[["草そう","笑った","草これ","殺す気か","止まらない","草わあ","私も同じ","一緒に笑う"],["まさに","ちょうどそれ","私もそう","確認","それ私","疑いなし","すごくいい","私も入る","完全に","じゃあ行こう","おおそう","大好き","続けよう","この瞬間","まさにそう","草まとめ"]],
      wow:[["うん強い","完全に","私も同じ","わあそう","まさに","強いねそう","確認","まさにそう"],["何このレベル","言葉ない","掴まれた","まさにそう","この雰囲気","残るよ","続けよう","すごくいい","完全に","じゃあ行こう","おおそう","大好き","この感じ","この瞬間","私も入る","いいね"]],
      agree:[["うんうん","それそれ","うんそう","よし行こう","同意","ちょうどそれ","私も入る","じゃあ行こう"],["続けよう","すごくいい","完全に","まさにそう","確認","残るよ","いいね","この雰囲気","まさにそう","大好き","うんまとめ","おおそう","この感じ","この瞬間","疑いなし","掴まれた"]],
      tease:[["草見てるだけ","君はいつも","始まった","君の定番","草わかる","変わらない","また君か","バレてる"],["面白すぎ","まさに","それ君","確認","殺す気か","すごくいい","続けよう","じゃあ行こう","おおそう","草まとめ","疑いなし","私も入る","この瞬間","まさにそう","いいね","完全に"]],
      follow:[["それから","続けて続けて","もっと話して","待って待って","じゃあ続けて","よし続けて","うん続けて","それともっと"],["すごくいい","残るよ","続けよう","じゃあ行こう","おおそう","まさに","大好き","この瞬間","まさにそう","確認","私も入る","いいね","完全に","まさにそう","この雰囲気","疑いなし"]]}
 };
 const pair=(D[lang]||D.es)[act]||(D[lang]||D.es).open;
 let body="";
 for(let t=0;t<14;t++){
  body=pick(pair[0])+" "+pick(pair[1]);
  const words=body.toLowerCase().split(/\s+/).filter(w=>w.length>2);
  if(new Set(words).size===words.length)break;
 }
 const short=agzcPeerShort(peer);
 if(short&&prev&&rng()<0.32){
  const addressed=rng()<0.5?(short+" "+body):(body+" "+short);
  if(addressed.length<=40)body=addressed;
 }
 if(rng()<0.25)body+=" "+pick(["🔥","💀","🤘","😂"]);
 return body.trim().slice(0,40);
}
async function agzcHistory(env,name){
 try{return await env.DB.prepare("SELECT last_topic,last_peer,last_kind,talks FROM agzc_memory WHERE profile_name=?").bind(name).first()}catch(e){return null}
}
async function agzcInsertInternal(env,profile,body,now,eventType,kind,peer){
 /* Anti repeticion ventana amplia 72 horas con hash normalizado sin
    emoji ni signos: ningun comentario repite lo mismo que otro, y el
    mismo perfil no habla dos veces entre los ultimos tres turnos. */
 const AGZC_USED_MS=72*3600000;
 await env.DB.prepare("DELETE FROM agzc_used WHERE created_at<?").bind(now-AGZC_USED_MS).run().catch(()=>{});
 await env.DB.prepare("DELETE FROM agzc_messages WHERE kind='internal' AND (created_at<? OR length(body)>40 OR event_type='internal_donation')").bind(now-AGZC_TTL_MS).run().catch(()=>{});
 const recentTurns=((await env.DB.prepare("SELECT display_name,body FROM agzc_messages WHERE kind='internal' ORDER BY id DESC LIMIT 12").all().catch(()=>({results:[]}))).results||[]);
 if(recentTurns.slice(0,3).some(r=>r.display_name===profile[0]))return null;
 if(recentTurns.some(r=>agzcNormBody(r.body)===agzcNormBody(body)))return null;
 const hash=agzcHash("body:"+agzcNormBody(body));
 const used=await env.DB.prepare("INSERT OR IGNORE INTO agzc_used (body_hash,created_at) VALUES (?,?)").bind(hash,now).run();
 if(!(used.meta&&used.meta.changes))return null; /* hash unico global: ningun comentario se repite */
 const agentHash=agzcHash("agent:"+profile[0].toLowerCase()+"|"+agzcNormBody(body));
 const usedAgent=await env.DB.prepare("INSERT OR IGNORE INTO agzc_used (body_hash,created_at) VALUES (?,?)").bind(agentHash,now).run();
 if(!(usedAgent.meta&&usedAgent.meta.changes))return null; /* y menos por el mismo agente */
 const res=await env.DB.prepare("INSERT OR IGNORE INTO agzc_messages (user_id,kind,display_name,photo_data_url,color,lang,country,body,body_hash,event_type,created_at) VALUES (NULL,'internal',?,?,?,?,?,?,?,?,?)")
  .bind(profile[0],agzcPhoto(profile[0],now),profile[5],profile[1],profile[2],body,hash,String(eventType||"").slice(0,40),now).run();
 if(!(res.meta&&res.meta.changes))return null;
 const ph=await agzcProfileHash(env,profile[0]);
 const win=agzcWindow(profile,now);
 await env.DB.prepare("INSERT INTO agzc_memory (profile_hash,profile_name,last_topic,last_peer,last_kind,last_at,talks,window_day,window_start,window_dur) VALUES (?,?,?,?,?,?,1,?,?,?) ON CONFLICT(profile_hash) DO UPDATE SET profile_name=excluded.profile_name,last_topic=excluded.last_topic,last_peer=excluded.last_peer,last_kind=excluded.last_kind,last_at=excluded.last_at,talks=talks+1,window_day=excluded.window_day,window_start=excluded.window_start,window_dur=excluded.window_dur")
  .bind(ph,profile[0],body.slice(0,80),String(peer||"").slice(0,60),String(kind||"").slice(0,30),now,win.dayKey,win.start,win.dur).run();
 await env.DB.prepare("INSERT OR IGNORE INTO agzc_repertoire (body_hash,kind,lang,posture,context_key,uses,successes,created_at) VALUES (?,?,?,?,?,1,0,?)")
  .bind(hash,String(kind||"").slice(0,30),profile[1],profile[4],agzcContextKey(body,peer),now).run().catch(()=>{});
 await agzcLearn(env,"nucleo","chat",kind||"react",profile[4],agzcContextKey(body,peer),false,0).catch(()=>{});
 return res.meta.last_row_id;
}
const AGZC_MOD_RETENTION_MS=90*24*3600000;
function agzcClassify(text){
 const t=String(text||"").toLowerCase();
 const rules=[
  ["amenaza",4,/(te voy a (matar|golpear)|voy a (matar|golpear)|kill you|i will kill|amenaz)/],
  ["spam",3,/(https?:\/\/|www\.|bit\.ly|gana dinero|free money|crypto|casino|apuesta|bet now)/],
  ["insulto",3,/(pendejo|idiota|estupido|estúpido|mierda|puto|puta|fuck you|bitch|asshole|stupid|idiot)/],
  ["burla",2,/(jaja+.*(malo|asco|ridiculo|ridículo)|que asco|das pena|you suck|trash|basura)/],
  ["precio_hostil",2,/(estafa|robo|ladron|ladrón|scam|fraud|carisimo|carísimo|rip ?off)/],
  ["hater",1,/(no me convence|igual que todos|tanto grito|too much screaming|don'?t get the hype|no entiendo el hype|suena mal|odio esto)/]
 ];
 for(const [pattern,severity,re] of rules)if(re.test(t))return {pattern,severity};
 return null;
}
function agzcRecommended(cls,lang){
 const en=lang==="en";
 if(cls.severity>=4)return en?"Do not engage; keep record, escalate to Agrez, protect the chat.":"No enganchar; guardar registro, escalar a Agrez y proteger el chat.";
 if(cls.pattern==="spam")return en?"Ignore link, de-escalate, offer the real radio path.":"Ignorar enlace, desescalar y ofrecer la ruta real de la radio.";
 if(cls.pattern==="precio_hostil")return en?"Answer with clear zone pricing and proof, no arguing.":"Responder con precio por zona y prueba clara, sin pelear.";
 return en?"Humor, acknowledge energy, value of the radio, soft offer by context.":"Humor, reconocer energía, valor de la radio y oferta suave según contexto.";
}
async function agzcRecordModeration(env,request,user,full,body,cls){
 const now=Date.now();
 const ip=request.headers.get("cf-connecting-ip")||"";
 const ipHash=ip?await hmacHex(env.SESSION_SECRET,"agzc-mod-ip:"+ip):"";
 const prev=ipHash?await env.DB.prepare("SELECT COUNT(*) AS n FROM agzc_moderation WHERE ip_hash=? AND created_at>?").bind(ipHash,now-86400000).first():null;
 const repeats=Number(prev&&prev.n)||0;
 const severity=Math.min(4,cls.severity+(repeats>=2?1:0));
 const recent=((await env.DB.prepare("SELECT display_name,kind,body FROM agzc_messages ORDER BY id DESC LIMIT 4").all()).results||[])
  .map(r=>({name:String(r.display_name||"").slice(0,40),kind:r.kind,body:String(r.body||"").slice(0,120)}));
 const lang=/^[a-z]{2}$/.test(String(body.lang||""))?String(body.lang):"es";
 const context={recent,pattern:cls.pattern,repeats24h:repeats,
  origin:agzcSanitizeOrigin(body.origin),note:"IP solo hash HMAC salado; sin correo, contrasena ni foto. Nunca publico."};
 await env.DB.prepare("INSERT INTO agzc_moderation (ip_hash,user_id,name,comment,context_json,severity,pattern,recommended,track_title,created_at,expires_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
  .bind(ipHash,user?user.id:null,String((user&&user.name)||"").slice(0,60),String(full||"").slice(0,240),JSON.stringify(context),severity,cls.pattern,agzcRecommended(cls,lang),String((body&&body.trackTitle)||"").slice(0,200),now,now+AGZC_MOD_RETENTION_MS).run();
 return {severity,pattern:cls.pattern,repeats24h:repeats};
}
function agzcSanitizeOrigin(o){
 o=o&&typeof o==="object"?o:{};
 const clean=(v,n)=>String(v||"").replace(/[^a-zA-Z0-9._\/-]/g,"").slice(0,n||60);
 return {referrerHost:clean(o.referrerHost),utmSource:clean(o.utmSource),
  utmMedium:clean(o.utmMedium),utmCampaign:clean(o.utmCampaign),
  landingPath:clean(o.landingPath||"/",120),lang:clean(o.lang,12)};
}
function agzcDetectLang(text,fallback){
 const t=" "+String(text||"").toLowerCase()+" ";
 if(/[\u3040-\u30ff]/.test(t))return "ja";
 if(/[\u4e00-\u9fff]/.test(t))return "zh";
 if(/[\u0400-\u04ff]/.test(t))return "ru";
 if(/\b(obrigado|musica|música|quero|voce|você|faixa)\b/.test(t))return "pt";
 if(/\b(the|you|your|how|what|price|song|track|please|hello|hi)\b/.test(t))return "en";
 if(/\b(hola|gracias|quiero|cuanto|cuánto|precio|cancion|canción|libro|clase)\b/.test(t))return "es";
 return AGZC_LANGS[fallback]?fallback:"es";
}
function agzcManualKind(text,cls){
 const t=String(text||"").toLowerCase();
 if(cls&&(cls.severity>=2||cls.pattern==="hater"))return "deescalate";
 if(/(eres (un )?(bot|humano|persona|real|ia)|son bots|identidad|programad|are you (a )?(bot|human|real|ai)|who are you|quien eres|quién eres)/.test(t))return "identity";
 if(/(libro|arquitectura del gutural|premoniciones|book)/.test(t))return "book";
 if(/(precio|cuesta|cuanto|cuánto|paquete|sonar|exposicion|exposición|price|pack|rotation)/.test(t))return "commercial";
 if(/(clase|gutural|tunnel|tecnica|técnica|class)/.test(t))return "book";
 return "manual";
}
async function agzcScheduleReply(env,kind,peerName,peerBody,lang){
 const due=Date.now()+7000+Math.floor(Math.random()*9000); /* 7-16 s */
 await env.DB.prepare("INSERT INTO agzc_pending (due_at,kind,peer_name,peer_body,lang,created_at) VALUES (?,?,?,?,?,?)")
  .bind(due,String(kind).slice(0,30),String(peerName||"").slice(0,60),String(peerBody||"").slice(0,240),String(lang||"").slice(0,2),Date.now()).run();
 return due;
}
function agzcActivity(p){ /* distribucion desigual: unos mas activos que otros */
 const base=p[8]==="larga"?3.2:p[8]==="media"?1.8:0.75;
 let h=0;for(const ch of p[0])h=(h*31+ch.charCodeAt(0))>>>0;
 return base*(0.45+(h%100)/100*1.25); /* factor fijo por perfil 0.45x-1.7x */
}
const AGZC_THEMES=["musica","tecnica","precio","radio","libro","merch","empresa","escepticismo","humor"];
function agzcPick(pool,rng,lang,country){
 if(!pool.length)return null;
 let sum=0;const ws=pool.map(p=>{let wt=agzcActivity(p);if(p[1]===lang)wt*=2.2;if(country&&p[2]===country)wt*=2.2;sum+=wt;return wt});
 let r=rng()*sum;
 for(let i=0;i<pool.length;i++){r-=ws[i];if(r<=0)return pool[i]}
 return pool[pool.length-1];
}
async function agzcGenerate(env,request){
 const now=Date.now();
 const ip=request.headers.get("cf-connecting-ip")||"";
 const ua=request.headers.get("user-agent")||"";
 const sh=(await hmacHex(env.SESSION_SECRET,"agzc-presence:"+ip+"|"+ua)).slice(0,32);
 const lang=String(request.headers.get("accept-language")||"").slice(0,2).toLowerCase();
 const country=String((request.cf&&request.cf.country)||"").slice(0,2).toUpperCase();
 await env.DB.prepare("INSERT INTO agzc_presence (session_hash,last_seen,lang,country) VALUES (?,?,?,?) ON CONFLICT(session_hash) DO UPDATE SET last_seen=excluded.last_seen,lang=excluded.lang,country=excluded.country").bind(sh,now,lang,country).run();
 await env.DB.prepare("DELETE FROM agzc_presence WHERE last_seen<?").bind(now-180000).run();
 const pres=await env.DB.prepare("SELECT COUNT(*) AS n FROM agzc_presence WHERE last_seen>?").bind(now-90000).first();
 const audience=Math.max(1,Number(pres&&pres.n)||1);
 const active=agzcWave(now); /* solo activos los que se estan usando; resto en espera */
 if(!active.length)return {audience,activeProfiles:0};
 const track=await agzcTrack(env);
 /* 1) Respuestas pendientes vencidas (manual, donacion, desescalada). */
 const pend=await env.DB.prepare("SELECT * FROM agzc_pending WHERE status='pending' AND due_at<=? ORDER BY due_at ASC LIMIT 1").bind(now).first();
 if(pend){
  const claim=await env.DB.prepare("UPDATE agzc_pending SET status='claimed' WHERE id=? AND status='pending'").bind(pend.id).run();
  if(claim.meta&&claim.meta.changes){
   const rng=agzcRng("agzc-pend:"+pend.id+":"+now);
   const mentioned=active.find(p=>String(pend.peer_body||"").toLowerCase().includes(p[0].toLowerCase()));
   let pool=active.filter(p=>p[0]!==pend.peer_name);
   if(pend.kind==="donation_react")pool=pool.filter(p=>p[0]!==pend.peer_name);
   if(pend.kind==="deescalate"){const f=pool.filter(p=>["fan","book","artist"].includes(p[4]));if(f.length)pool=f}
   const replyLang=AGZC_LANGS[pend.lang]?pend.lang:lang;
   const sameLang=pool.filter(p=>p[1]===replyLang);
   const profile=mentioned||agzcPick(sameLang.length?sameLang:pool,rng,replyLang,country);
   if(profile){
    for(let attempt=0;attempt<40;attempt++){
     const body=agzcCompose(profile,pend.kind,pend.peer_name,track,rng,replyLang,await agzcHistory(env,profile[0]),pend.peer_body);
     const id=await agzcInsertInternal(env,profile,body,now,"",pend.kind,pend.peer_name);
     if(id){await env.DB.prepare("UPDATE agzc_pending SET status='done' WHERE id=?").bind(pend.id).run();
      return {audience,activeProfiles:active.length,generated:true,kind:pend.kind,profile:profile[0]}}
    }
   }
   await env.DB.prepare("UPDATE agzc_pending SET status='done' WHERE id=?").bind(pend.id).run();
   return {audience,activeProfiles:active.length};
  }
 }
 /* 2) Generacion segun audiencia presente, sin orden fijo. */
 let st=await env.DB.prepare("SELECT * FROM agzc_state WHERE id=1").first();
 const totalRow=await env.DB.prepare("SELECT COUNT(*) AS n FROM agzc_messages WHERE kind='internal'").first();
 const total=Number(totalRow&&totalRow.n)||0;
 const interval=total<8?5000:(audience<=1?18000:audience<=5?12000:audience<=20?8000:5000);
 if(now-(st.last_gen_at||0)<interval)return {audience,activeProfiles:active.length};
 const claim=await env.DB.prepare("UPDATE agzc_state SET last_gen_at=? WHERE id=1 AND last_gen_at=?").bind(now,st.last_gen_at||0).run();
 if(!(claim.meta&&claim.meta.changes))return {audience,activeProfiles:active.length};
 st=await env.DB.prepare("SELECT * FROM agzc_state WHERE id=1").first();
 const rng=agzcRng("agzc:"+st.block_id+":"+st.block_pos+":"+Math.floor(now/interval)+":"+total);
 if(st.block_pos===0){
  const slot=rng()<0.10?Math.floor(rng()*8):-1; /* comercial 10% en bloque de 8 */
  await env.DB.prepare("UPDATE agzc_state SET commercial_slot=? WHERE id=1").bind(slot).run();
  st.commercial_slot=slot;
 }
 const last=await env.DB.prepare("SELECT display_name,kind,body FROM agzc_messages ORDER BY id DESC LIMIT 1").first();
 const lastBody=String((last&&last.body)||"").toLowerCase();
 const trackLow=String(track||"").toLowerCase();
 let kind;
 if(last&&last.kind==="internal"&&rng()<0.82)kind="reply"; /* conversacion entre perfiles: casi siempre responde al anterior */
 else if(st.block_pos===st.commercial_slot)kind="commercial";
 else{
  /* Probabilidades por postura y contexto cancion/conversacion. */
  const w={react:34,reply:last?20:0,question:12,book:9,doubt:8,hater:4,commercial:0};
  if(/tunnel|gutural|cover|infant|deathcore/.test(trackLow)){w.react+=8;w.question+=5;w.book+=5}
  if(/libro|arquitectura|premoniciones|clase/.test(lastBody)){w.book+=16;w.reply+=8}
  if(/precio|paquete|sonar|exposicion|exposición/.test(lastBody)){w.doubt+=10;w.reply+=8}
  if(last&&last.kind==="real"){w.reply+=18;w.react-=8}
  const lastKindRow=await env.DB.prepare("SELECT kind FROM agzc_messages WHERE kind='internal' ORDER BY id DESC LIMIT 1").first().catch(()=>null);
  const theme=AGZC_THEMES[(st.block_id*8+st.block_pos)%AGZC_THEMES.length];
  if(theme==="tecnica"||theme==="libro")w.book+=10;
  if(theme==="precio"||theme==="empresa")w.doubt+=8;
  if(theme==="radio"||theme==="merch")w.reply+=8;
  if(theme==="escepticismo")w.hater+=6;
  if(theme==="humor"||theme==="musica")w.react+=8;
  if(lastKindRow&&w[lastKindRow.kind]!==undefined)w[lastKindRow.kind]*=0.25; /* no repetir tema seguido */
  const directive=await agzcDirective(env).catch(()=>({weights:{}}));
  const ctxKey=agzcContextKey(track,lastBody);
  for(const k in w)w[k]*=agzcWeight(directive,k,"",ctxKey);
  let sum=0;for(const k in w)sum+=Math.max(0,w[k]);
  let r=rng()*sum;kind="react";
  for(const k in w){r-=Math.max(0,w[k]);if(r<=0){kind=k;break}}
 }
 const peer=last?String(last.display_name||"banda"):"banda";
 const recentSpeakers=((await env.DB.prepare("SELECT display_name FROM agzc_messages WHERE kind='internal' ORDER BY id DESC LIMIT 8").all().catch(()=>({results:[]}))).results||[]).map(r=>r.display_name);
 let pool=active.filter(p=>p[0]!==peer&&!recentSpeakers.slice(0,3).includes(p[0]));
 const freshPool=pool.filter(p=>!recentSpeakers.includes(p[0]));
 if(freshPool.length>=2)pool=freshPool;
 const byRole=roles=>pool.filter(p=>roles.includes(p[4]));
 if(kind==="commercial"){const f=byRole(["artist","business","fan"]);if(f.length)pool=f}
 if(kind==="book"){const f=byRole(["book","fan","artist"]);if(f.length)pool=f}
 if(kind==="doubt"){const f=byRole(["skeptic","artist","business","fan"]);if(f.length)pool=f}
 if(kind==="hater"){const f=byRole(["hater","skeptic"]);if(f.length)pool=f}
 if(kind==="donation"){const f=byRole(["fan","artist","book"]);if(f.length)pool=f}
 if(kind==="reply"&&last){
  const contacts=active.filter(p=>p[7].split("|").includes(peer));
  if(contacts.length&&rng()<0.55)pool=contacts;
 }
 const profile=agzcPick(pool.length?pool:active,rng,lang,country);
 const np=st.block_pos+1;
 await env.DB.prepare("UPDATE agzc_state SET block_pos=?,block_id=block_id+? WHERE id=1").bind(np%8,np>=8?1:0).run();
 if(!profile)return {audience,activeProfiles:active.length};
 for(let attempt=0;attempt<40;attempt++){
  const body=agzcCompose(profile,kind,peer,track,rng,null,await agzcHistory(env,profile[0]),lastBody);
  const id=await agzcInsertInternal(env,profile,body,now,"",kind,peer);
  if(id){
   return {audience,activeProfiles:active.length,generated:true,kind,profile:profile[0]};
  }
 }
 return {audience,activeProfiles:active.length};
}

/* Nucleo central de aprendizaje: todas las celulas retribuyen a uno solo.
   Solo agregados por celula/carril/tipo/postura/contexto; cero datos de
   visitantes, cero huella, cero texto libre de personas reales. */
function agzcCleanKey(v,n){return String(v||"").replace(/[^a-zA-Z0-9._-]/g,"").slice(0,n||40)}
async function agzcLearn(env,cell,lane,kind,posture,contextKey,success,score){
 const now=Date.now();
 await env.DB.prepare("INSERT INTO agzc_learning_agg (cell,lane,kind,posture,context_key,trials,successes,score_sum,updated_at) VALUES (?,?,?,?,?,1,?,?,?) ON CONFLICT(cell,lane,kind,posture,context_key) DO UPDATE SET trials=trials+1,successes=successes+excluded.successes,score_sum=score_sum+excluded.score_sum,updated_at=excluded.updated_at")
  .bind(agzcCleanKey(cell,20)||"nucleo",agzcCleanKey(lane,40)||"chat",agzcCleanKey(kind,30),agzcCleanKey(posture,30),agzcCleanKey(contextKey,40),success?1:0,Math.max(-2,Math.min(2,Number(score)||0)),now).run();
}
async function agzcSynthesizeDirective(env){
 const rows=((await env.DB.prepare("SELECT kind,posture,context_key,SUM(trials) AS trials,SUM(successes) AS successes,SUM(score_sum) AS score FROM agzc_learning_agg GROUP BY kind,posture,context_key").all()).results||[]);
 const weights={};let samples=0;
 for(const r of rows){
  const trials=Number(r.trials)||0;if(!trials)continue;samples+=trials;
  const rate=(Number(r.successes)||0)/trials;
  const avg=(Number(r.score)||0)/trials;
  /* Directriz acotada 0.5x-2x: evidencia mueve criterio, nunca lo rompe. */
  const mult=Math.max(0.5,Math.min(2,1+(rate-0.25)*1.2+avg*0.25));
  const key=[r.kind,r.posture,r.context_key].join("|");
  weights[key]=Math.round(mult*1000)/1000;
  const kindKey=r.kind+"||";
  weights[kindKey]=Math.max(0.5,Math.min(2,((weights[kindKey]||1)+mult)/2));
 }
 const directive={version:1,weights,samples,updatedAt:Date.now(),
  rule:"probabilidad/postura/contexto ajustados por resultados agregados de todas las celulas; repertorio crece sin repetir"};
 await env.DB.prepare("UPDATE agzc_directive SET directive_json=?,samples=?,updated_at=? WHERE id=1")
  .bind(JSON.stringify(directive),samples,Date.now()).run();
 return directive;
}
async function agzcDirective(env){
 const row=await env.DB.prepare("SELECT directive_json FROM agzc_directive WHERE id=1").first().catch(()=>null);
 try{const d=JSON.parse((row&&row.directive_json)||"{}");if(d&&d.weights)return d}catch(e){}
 return {weights:{},samples:0};
}
function agzcWeight(directive,kind,posture,contextKey){
 const w=(directive&&directive.weights)||{};
 return w[[kind,posture,contextKey].join("|")]||w[kind+"||"]||1;
}
async function agzcAdminLearning(request,env,method){
 await agzcEnsure(env);
 if(method==="POST"){
  let body;try{body=await request.json()}catch{return error("Datos inválidos.")}
  const items=Array.isArray(body.results)?body.results.slice(0,200):[body];
  let saved=0;
  for(const it of items){
   /* Solo agregados de celula/carril: se ignoran textos y datos personales. */
   await agzcLearn(env,it.cell,it.lane,it.kind,it.posture,it.contextKey||it.context,
    !!(it.success||it.conversion),Number(it.score)||(it.conversion?1:0));
   saved++;
  }
  const directive=await agzcSynthesizeDirective(env);
  return json({ok:true,saved,directive});
 }
 const directive=await agzcSynthesizeDirective(env);
 const byLane=((await env.DB.prepare("SELECT lane,COUNT(DISTINCT cell) AS cells,SUM(trials) AS trials,SUM(successes) AS successes FROM agzc_learning_agg GROUP BY lane ORDER BY trials DESC LIMIT 50").all()).results||[]);
 const byKind=((await env.DB.prepare("SELECT kind,posture,context_key,SUM(trials) AS trials,SUM(successes) AS successes FROM agzc_learning_agg GROUP BY kind,posture,context_key ORDER BY trials DESC LIMIT 80").all()).results||[]);
 const rep=await env.DB.prepare("SELECT COUNT(*) AS n,COALESCE(SUM(successes),0) AS successes FROM agzc_repertoire").first();
 return json({ok:true,directive,byLane,byKind,repertoire:{entries:Number(rep&&rep.n)||0,successes:Number(rep&&rep.successes)||0}});
}
async function handleChat(request,env,method,path,url){
 if(path==="/api/chat/avatar"&&(method==="GET"||method==="HEAD")){const name=String(url.searchParams.get("name")||"radio").slice(0,80);const data=agzcDailyAvatar(name,Date.now());const svg=decodeURIComponent(data.slice(data.indexOf(",")+1));return new Response(method==="HEAD"?null:svg,{headers:{"content-type":"image/svg+xml; charset=utf-8","content-length":String(new TextEncoder().encode(svg).length),"cache-control":"public, max-age=86400","x-photo-metadata":"RADIO",...VISITS_CORS}})}
 if(!env.DB||!env.SESSION_SECRET)return error("Chat no disponible todavía.",503);
 await agzcEnsure(env);
 if(path==="/api/chat/messages"&&method==="GET"){
  const gen=await agzcGenerate(env,request).catch(()=>({audience:1,activeProfiles:0}));
  const after=Math.max(0,parseInt(url.searchParams.get("after")||"0",10)||0);
  const limit=Math.min(80,Math.max(1,parseInt(url.searchParams.get("limit")||"50",10)||50));
  const cutoff=Date.now()-AGZC_TTL_MS; /* vista 5 min: vencidos no vuelven ni por polling incremental */
  const rows=after
   ?((await env.DB.prepare("SELECT m.*,u.name AS uname,u.photo_data_url AS uphoto FROM agzc_messages m LEFT JOIN users u ON u.id=m.user_id WHERE m.id>? AND m.created_at>? AND (m.kind<>'internal' OR length(m.body)<=40) ORDER BY m.id ASC LIMIT ?").bind(after,cutoff,limit).all()).results||[])
   :((await env.DB.prepare("SELECT m.*,u.name AS uname,u.photo_data_url AS uphoto FROM agzc_messages m LEFT JOIN users u ON u.id=m.user_id WHERE m.created_at>? AND (m.kind<>'internal' OR length(m.body)<=40) ORDER BY m.id DESC LIMIT ?").bind(cutoff,limit).all()).results||[]).reverse();
  const banned=/[«»“”"?¿@]|rag|enterprise|agrez|libro|curso|precio|paquete|país|pais|country|book|price|pack|cover|rotaci|queue|cola|título|titulo|title|gutural|radio packs|search|busca/i;
  const seenBodies=new Set();
  const cleanRows=rows.filter(r=>{if(r.kind!=="internal")return true;if(r.event_type==="internal_donation")return false;const b=String(r.body||"");if(b.length>40||banned.test(b))return false;const nb=agzcNormBody(b);if(seenBodies.has(nb))return false;seenBodies.add(nb);return true});
  const out=cleanRows.map(r=>agzcOut({...r,display_name:r.display_name||r.uname,photo_data_url:r.kind==="internal"?"":(r.photo_data_url||r.uphoto||"")}));
  return json({ok:true,messages:out,audience:gen.audience||1,activeProfiles:gen.activeProfiles||0,registeredProfiles:AGZC_REGISTERED,waitingProfiles:Math.max(0,AGZC_REGISTERED-(gen.activeProfiles||0)),pollMs:5000,ttlMs:AGZC_TTL_MS,serverTime:Date.now()});
 }
 if(path==="/api/chat/messages"&&method==="POST"){
  const user=await currentUser(request,env);
  if(!user)return error("Crea tu cuenta con foto para comentar.",401);
  if(!cleanPhotoDataUrl(user.photo_data_url))return error("La foto es obligatoria: sube una foto elegida por ti. Nunca se pondrá una por defecto.",403);
  let body;try{body=await request.json()}catch{return error("Datos inválidos.")}
  const full=String(body.body||body.comment||"").replace(/\s+/g," ").trim().slice(0,240);
  if(!full)return error("Escribe un comentario.");
  const recent=await env.DB.prepare("SELECT COUNT(*) AS n FROM agzc_messages WHERE user_id=? AND created_at>?").bind(user.id,Date.now()-60000).first();
  if(Number(recent&&recent.n)>=6)return error("Vas muy rápido. Espera un minuto.",429);
  const now=Date.now();
  const hash=agzcHash("real:"+user.id+":"+full+":"+now);
  const res=await env.DB.prepare("INSERT INTO agzc_messages (user_id,kind,display_name,photo_data_url,color,lang,country,body,body_hash,event_type,created_at) VALUES (?,'real',?,?,'',?,?,?,?,'',?)")
   .bind(user.id,String(user.name||"Usuario").slice(0,60),user.photo_data_url,
    String(body.lang||"").slice(0,2),String((request.cf&&request.cf.country)||"").slice(0,2),full,hash,now).run();
  const origin=agzcSanitizeOrigin(body.origin);
  await env.DB.prepare("INSERT OR IGNORE INTO agzc_reports (report_id,type,name,comment,origin_json,track_title,created_at) VALUES (?,?,?,?,?,?,?)")
   .bind("msg-"+res.meta.last_row_id,"chat_comment",String(user.name||"").slice(0,60),full,JSON.stringify(origin),String(body.trackTitle||"").slice(0,200),now).run();
  try{
   const lastInternal=await env.DB.prepare("SELECT body_hash,event_type,display_name FROM agzc_messages WHERE kind='internal' AND created_at>? ORDER BY id DESC LIMIT 1").bind(now-600000).first();
   const conversion=/(precio|paquete|quiero sonar|exposicion|exposición|libro|clase|comprar|price|pack)/i.test(full);
   await agzcLearn(env,"nucleo","chat",conversion?"conversion":"interaccion","real",agzcContextKey(body.trackTitle,full),true,conversion?1:0.5);
   if(lastInternal&&lastInternal.body_hash)
    await env.DB.prepare("UPDATE agzc_repertoire SET successes=successes+1 WHERE body_hash=?").bind(lastInternal.body_hash).run();
   if(conversion)await agzcSynthesizeDirective(env);
  }catch(e){}
  const cls=agzcClassify(full);
  if(cls)await agzcRecordModeration(env,request,user,full,body,cls).catch(()=>{});
  const replyLang=agzcDetectLang(full,String(body.lang||"es").slice(0,2));
  const due=await agzcScheduleReply(env,agzcManualKind(full,cls),String(user.name||"banda"),full,replyLang);
  const row=await env.DB.prepare("SELECT * FROM agzc_messages WHERE id=?").bind(res.meta.last_row_id).first();
  return json({ok:true,message:agzcOut(row),replyDueAt:due});
 }
 if(path==="/api/chat/reports"&&method==="POST"){
  const user=await currentUser(request,env);
  if(!user)return error("Inicia sesión.",401);
  let body;try{body=await request.json()}catch{return error("Datos inválidos.")}
  const items=Array.isArray(body.reports)?body.reports.slice(0,20):[body];
  let saved=0;
  for(const it of items){
   const id=String(it.id||("rep-"+Date.now()+"-"+saved)).replace(/[^a-zA-Z0-9._-]/g,"").slice(0,80);
   const r=await env.DB.prepare("INSERT OR IGNORE INTO agzc_reports (report_id,type,name,comment,origin_json,track_title,created_at) VALUES (?,?,?,?,?,?,?)")
    .bind(id,String(it.type||"chat").slice(0,40),String(user.name||"").slice(0,60),String(it.comment||"").slice(0,240),JSON.stringify(agzcSanitizeOrigin(it.origin)),String(it.trackTitle||"").slice(0,200),Number(it.at)||Date.now()).run();
   if(r.meta&&r.meta.changes)saved++;
  }
  return json({ok:true,saved});
 }
 return error("Ruta no encontrada.",404);
}
async function agzcAdminReports(env){
 await agzcEnsure(env);
 const rows=((await env.DB.prepare("SELECT report_id,type,name,comment,origin_json,track_title,created_at FROM agzc_reports ORDER BY created_at DESC LIMIT 200").all()).results||[]);
 return json({ok:true,reports:rows.map(r=>({id:r.report_id,type:r.type,name:r.name,comment:r.comment,origin:JSON.parse(r.origin_json||"{}"),trackTitle:r.track_title,at:r.created_at}))});
}
async function agzcAdminModeration(env){
 await agzcEnsure(env);
 const rows=((await env.DB.prepare("SELECT id,ip_hash,user_id,name,comment,context_json,severity,pattern,recommended,track_title,created_at,expires_at FROM agzc_moderation ORDER BY created_at DESC LIMIT 200").all()).results||[]);
 const agg=((await env.DB.prepare("SELECT pattern,COUNT(*) AS n,AVG(severity) AS avg_severity FROM agzc_moderation GROUP BY pattern ORDER BY n DESC").all()).results||[]);
 return json({ok:true,retentionDays:90,patterns:agg,reports:rows.map(r=>({id:r.id,ipHash:r.ip_hash?String(r.ip_hash).slice(0,12):"",userId:r.user_id,name:r.name,comment:r.comment,context:JSON.parse(r.context_json||"{}"),severity:r.severity,pattern:r.pattern,recommended:r.recommended,trackTitle:r.track_title,at:r.created_at,expiresAt:r.expires_at}))});
}

const RESOLVE_YT_HOSTS = new Set(["youtube.com", "www.youtube.com",
  "m.youtube.com", "music.youtube.com", "youtu.be",
  "youtube-nocookie.com", "www.youtube-nocookie.com"]);
const RESOLVE_TT_HOSTS = new Set(["tiktok.com", "www.tiktok.com",
  "m.tiktok.com", "vm.tiktok.com", "vt.tiktok.com"]);
async function oembedJson(endpoint) {
  try {
    const r = await fetch(endpoint, { headers: { accept: "application/json" } });
    if (!r.ok) return null;
    return await r.json();
  } catch { return null; }
}
async function handleResolveVideo(request) {
  let body; try { body = await request.json(); } catch { return json({ ok: false, code: "unsupported" }, 400); }
  const raw = String(body.url || "").trim().slice(0, 500);
  const directId = parseVideoId(raw);
  if (directId) {
    const meta = await oembedJson("https://www.youtube.com/oembed?format=json&url=" +
      encodeURIComponent("https://www.youtube.com/watch?v=" + directId));
    return json({ ok: true, video: { id: directId, source: "youtube",
      title: cleanTitle(meta && meta.title) || "YouTube",
      author: cleanTitle((meta && meta.author_name) || ""),
      thumb: String((meta && meta.thumbnail_url) ||
        ("https://i.ytimg.com/vi/" + directId + "/hqdefault.jpg")), duration: 0 } });
  }
  let url; try { url = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw); }
  catch { return json({ ok: false, code: "unsupported" }, 400); }
  const host = url.hostname.toLowerCase();
  if (RESOLVE_YT_HOSTS.has(host)) {
    const id = parseVideoId(raw);
    if (!id) return json({ ok: false, code: "unsupported" }, 400);
    const meta = await oembedJson("https://www.youtube.com/oembed?format=json&url=" +
      encodeURIComponent("https://www.youtube.com/watch?v=" + id));
    if (!meta) return json({ ok: false, code: "not_found" }, 404);
    return json({ ok: true, video: { id, source: "youtube",
      title: cleanTitle(meta.title) || "YouTube",
      author: cleanTitle(meta.author_name || ""),
      thumb: String(meta.thumbnail_url || ""), duration: 0 } });
  }
  if (RESOLVE_TT_HOSTS.has(host)) return json({ ok: false, code: "youtube_only" }, 400);
  return json({ ok: false, code: "unsupported" }, 400);
}


const VISITS_SEED = 1089;
/* oleada5cl reconciliacion: 2445 fue la lectura maxima verificada en
   produccion el 2026-12-23 23:31-23:36 CST (web 2429, app/widget 2445) antes de caer a 1920/1916 por primera respuesta vieja
   u otro origen. Piso persistido: restaura el maximo ya mostrado,
   no suma visitas nuevas; desde ahi solo llegadas reales. */
const VISITS_FLOOR = 4663; /* registro verificado 2026-12-25 13:45 CST; bloque de mil 2026-12-27 */
let __counterHigh = VISITS_FLOOR;
let __breakdownCache = { at: 0, data: null };
const VISITS_CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "content-type",
};
const COUNTER_TYPES = new Set(["visit", "app_visit", "widget_visit", "video_play", "page_view", "redirect_arrival", "click"]);
/* oleada5dj-servidor-integracion */
const COUNTER_SOURCES = new Set(["web", "app", "widget", "covers"]);
let __counterReady=false;
let __counterFailUntil=0;
const COUNTER_ARRIVAL=new Set(["visit","app_visit","widget_visit","redirect_arrival","video_play"]);
async function ensureCounter(env) {
  if(__counterReady)return;
  if(Date.now()<__counterFailUntil)throw new Error("counter_backoff");
  try{ await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS site_counter (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      total INTEGER NOT NULL DEFAULT 0)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS visit_hits (
      visit_id TEXT PRIMARY KEY,
      created_at INTEGER NOT NULL)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS counter_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_id TEXT NOT NULL,
      type TEXT NOT NULL,
      source TEXT NOT NULL,
      video_id TEXT NOT NULL DEFAULT '',
      created_at INTEGER NOT NULL)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS counter_breakdown (
      key TEXT PRIMARY KEY,
      total INTEGER NOT NULL DEFAULT 0)`),
    env.DB.prepare("CREATE UNIQUE INDEX IF NOT EXISTS counter_events_event_id_unique ON counter_events(event_id)"),
    env.DB.prepare("INSERT OR IGNORE INTO site_counter (id, total) VALUES (1, ?)").bind(VISITS_FLOOR),
    env.DB.prepare("UPDATE site_counter SET total = ? WHERE id = 1 AND total < ?").bind(VISITS_FLOOR, VISITS_FLOOR),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS counter_internal (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      pending INTEGER NOT NULL DEFAULT 0)`),
    env.DB.prepare("INSERT OR IGNORE INTO counter_internal (id, pending) SELECT 1, total % 1000 FROM site_counter WHERE id = 1"),
    env.DB.prepare("UPDATE counter_internal SET pending = (SELECT total % 1000 FROM site_counter WHERE id = 1) WHERE id = 1"),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS counter_batches (
      batch_id TEXT PRIMARY KEY,
      created_at INTEGER NOT NULL)`),
  ]); }catch(e){ __counterFailUntil=Date.now()+60000; throw e; }
  __counterReady=true;
}
let __counterMasterCache = { at: 0, data: null };
async function counterMaster(env) {
  const url = env && env.COUNTER_MASTER_URL;
  if (!url) return null;
  if (__counterMasterCache.data && Date.now() - __counterMasterCache.at < 1000) return __counterMasterCache.data;
  try {
    const r = await fetch(url, { cache: "no-store", headers: { accept: "application/json" } });
    if (!r.ok) return __counterMasterCache.data;
    const d = await r.json();
    if (d && Number.isFinite(Number(d.total))) {
      __counterMasterCache = { at: Date.now(), data: d };
      __counterHigh = Math.max(__counterHigh, Number(d.total) || 0);
      try { await env.DB.prepare("UPDATE site_counter SET total = ? WHERE id = 1 AND total < ?").bind(__counterHigh, __counterHigh).run(); } catch (e) {}
      return d;
    }
  } catch (e) {}
  return __counterMasterCache.data;
}
async function counterSnapshot(env) {
  const master = await counterMaster(env);
  const row = await env.DB.prepare("SELECT total FROM site_counter WHERE id = 1").first();
  const total = Math.max(VISITS_FLOOR, __counterHigh, Number(row && row.total) || 0, Number(master && master.total) || 0);
  __counterHigh = total;
  let breakdown;
  if (master && master.breakdown && Number(master.total) >= total) {
    breakdown = master.breakdown;
  } else if (__breakdownCache.data && Date.now() - __breakdownCache.at < 5000) {
    breakdown = __breakdownCache.data;
  } else {
    const rows = await env.DB.prepare("SELECT key, total FROM counter_breakdown").all();
    breakdown = { visit: 0, app_visit: 0, widget_visit: 0, video_play: 0,
      page_view: 0, redirect_arrival: 0, click: 0, web: 0, app: 0, widget: 0 };
    for (const r of (rows.results || [])) breakdown[r.key] = Number(r.total) || 0;
    __breakdownCache = { at: Date.now(), data: breakdown };
  }
  return { ok: true, total, count: total, breakdown,
    blocks: Math.floor(total / 1000), blockNumber: Math.floor(total / 1000) + 1,
    blockProgress: total % 1000, pendingInternal: total % 1000, blockSize: 1000 };
}

// Registro maestro: solo total acumulado; bloques de mil no se guardan. Cada vista NO se
// guarda como fila en el maestro; el registro interno (dedupe en memoria del
// isolate + pending) se consolida en un bloque cada 1000 y reinicia a cero.
// Agentes y clientes solo leen total/historial; el servidor controla el maestro.
const __counterSeen = new Map();
function counterSeenBefore(eid) {
  const now = Date.now();
  if (__counterSeen.size > 1000) {
    for (const [k, ts] of __counterSeen) if (now - ts > 600000) __counterSeen.delete(k);
    while (__counterSeen.size > 1000) __counterSeen.delete(__counterSeen.keys().next().value);
  }
  if (__counterSeen.has(eid)) return true;
  __counterSeen.set(eid, now);
  return false;
}
async function counterAdd(env, type, source) {
  const inc=COUNTER_ARRIVAL.has(type)?1:0;
  await env.DB.batch([
    env.DB.prepare("UPDATE site_counter SET total = total + ? WHERE id = 1").bind(inc),
    env.DB.prepare("UPDATE counter_internal SET pending = pending + ? WHERE id = 1").bind(inc),
    env.DB.prepare("INSERT INTO counter_breakdown (key,total) VALUES (?,1) ON CONFLICT(key) DO UPDATE SET total=total+1").bind(type),
    env.DB.prepare("INSERT INTO counter_breakdown (key,total) VALUES (?,1) ON CONFLICT(key) DO UPDATE SET total=total+1").bind(source),
  ]);
  const row = await env.DB.prepare(
    "SELECT (SELECT total FROM site_counter WHERE id=1) AS total, (SELECT pending FROM counter_internal WHERE id=1) AS pending").first();
  const total = Number(row && row.total) || 0;
  let pending = Number(row && row.pending) || 0;
  if (pending >= 1000) {
    // Bloques de mil NO se guardan: el total del servidor ya quedó actualizado
    // arriba; se formatea/reinicia el registro interno y se sigue desde el total.
    const blocks = Math.floor(pending / 1000);
    await env.DB.batch([
      env.DB.prepare("UPDATE counter_internal SET pending = pending - ? WHERE id = 1").bind(blocks * 1000),
      env.DB.prepare("DELETE FROM counter_events"),
    ]);
    __counterSeen.clear();
    pending -= blocks * 1000;
  }
  __breakdownCache.at = 0;
  __counterHigh = Math.max(__counterHigh, total);
  return { total: __counterHigh, pendingInternal: __counterHigh % 1000 };
}

async function counterAddN(env, delta, byType, source, batchId) {
  /* oleada5ci-contador-sync: el total acumulado solo suma llegadas
     reales; el resto queda en desglose. El batchId se inserta en la
     misma transaccion D1 que los incrementos: reenviar el lote no
     duplica (falla la unicidad y el llamador lo trata como duplicado). */
  delta = Math.max(0, Math.min(240, Math.floor(delta) || 0));
  let arrivalDelta = 0;
  for (const [t, n] of Object.entries(byType || {}))
    if (COUNTER_ARRIVAL.has(t)) arrivalDelta += Math.max(0, Math.floor(Number(n) || 0));
  arrivalDelta = Math.min(delta, arrivalDelta);
  const stmts = [];
  if (batchId) stmts.push(env.DB.prepare(
    "INSERT INTO counter_batches (batch_id, created_at) VALUES (?,?)")
    .bind(batchId, Math.floor(Date.now() / 1000)));
  stmts.push(
    env.DB.prepare("UPDATE site_counter SET total = total + ? WHERE id = 1").bind(arrivalDelta),
    env.DB.prepare("UPDATE counter_internal SET pending = pending + ? WHERE id = 1").bind(arrivalDelta),
    env.DB.prepare("INSERT INTO counter_breakdown (key,total) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET total=total+excluded.total").bind(source, delta),
  );
  for (const [t, n] of Object.entries(byType || {})) {
    if (COUNTER_TYPES.has(t) && n > 0) stmts.push(
      env.DB.prepare("INSERT INTO counter_breakdown (key,total) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET total=total+excluded.total").bind(t, Math.min(120, Math.floor(n))));
  }
  await env.DB.batch(stmts);
  __breakdownCache.at = 0;
  const row = await env.DB.prepare(
    "SELECT (SELECT total FROM site_counter WHERE id=1) AS total, (SELECT pending FROM counter_internal WHERE id=1) AS pending").first();
  const total = Number(row && row.total) || 0;
  let pending = Number(row && row.pending) || 0;
  if (pending >= 1000) {
    const blocks = Math.floor(pending / 1000);
    await env.DB.prepare("UPDATE counter_internal SET pending = pending - ? WHERE id = 1")
      .bind(blocks * 1000).run();
    pending -= blocks * 1000;
  }
  __counterHigh = Math.max(__counterHigh, total);
  return { total: __counterHigh, pendingInternal: __counterHigh % 1000, arrivalDelta };
}
async function handleCounterEvent(request, env, method) {
  /* oleada5ci-contador-sync */
  if (method === "OPTIONS") return new Response(null, { status: 204, headers: VISITS_CORS });
  if (!env.DB) return json({ ok: false, code: "counter_unavailable", retryAfterSec: 60 },
    503, { ...VISITS_CORS, "retry-after": "60" });
  try {
    await ensureCounter(env);
    if (method === "GET") return json({ ...(await counterSnapshot(env)), serverNowMs: Date.now() }, 200, VISITS_CORS);
    if (env.COUNTER_MASTER_URL) {
      /* Render no es maestro: reenvia la carga real al maestro unico
         Pages+D1 con su mismo batchId/eventId (duplicado exacto no suma)
         y devuelve su total. Si el maestro falla, 503: el cliente
         conserva su lote, nunca se cuenta en base local partida. */
      const raw = await request.text();
      const r = await fetch(env.COUNTER_MASTER_URL, { method: "POST", cache: "no-store",
        headers: { "content-type": "text/plain;charset=UTF-8", accept: "application/json" }, body: raw });
      const d = await r.json().catch(() => null);
      if (!r.ok || !d) return json({ ok: false, code: "counter_unavailable", retryAfterSec: 60 }, 503, { ...VISITS_CORS, "retry-after": "60" });
      __counterMasterCache = { at: Date.now(), data: d };
      __counterHigh = Math.max(__counterHigh, Number(d.total) || 0);
      return json({ ...d, total: __counterHigh, count: __counterHigh,
        blocks: Math.floor(__counterHigh / 1000), blockNumber: Math.floor(__counterHigh / 1000) + 1,
        blockProgress: __counterHigh % 1000, pendingInternal: __counterHigh % 1000, blockSize: 1000 }, 200, VISITS_CORS);
    }
    let body = {};
    try { body = await request.json(); } catch (e) {}
    if (body.aggregate && typeof body.aggregate === "object") {
      /* Lote idempotente: una escritura D1 por lote (~60 s por cliente),
         topes sanos por lote para que nadie infle el total de golpe. */
      const byType = {}; let delta = 0;
      for (const [t, n] of Object.entries(body.aggregate)) {
        if (COUNTER_TYPES.has(t)) {
          const v = Math.max(0, Math.min(120, Math.floor(Number(n) || 0)));
          if (v) { byType[t] = v; delta += v; }
        }
      }
      delta = Math.min(240, delta);
      const source = COUNTER_SOURCES.has(body.source) ? body.source : "web";
      const batchId = typeof body.batchId === "string" &&
        /^[A-Za-z0-9_-]{8,96}$/.test(body.batchId) ? body.batchId : "";
      if (batchId) {
        const seen = await env.DB.prepare(
          "SELECT batch_id FROM counter_batches WHERE batch_id = ?").bind(batchId).first();
        if (seen) return json({ ...(await counterSnapshot(env)), counted: 0,
          duplicate: true, serverNowMs: Date.now() }, 200, VISITS_CORS);
      }
      if (delta) {
        try { const __r = await counterAddN(env, delta, byType, source, batchId || null); delta = __r.arrivalDelta; }
        catch (e) {
          /* Carrera entre dos reenvios: si el lote ya quedo, es duplicado. */
          if (batchId) {
            const seen = await env.DB.prepare(
              "SELECT batch_id FROM counter_batches WHERE batch_id = ?").bind(batchId).first();
            if (seen) return json({ ...(await counterSnapshot(env)), counted: 0,
              duplicate: true, serverNowMs: Date.now() }, 200, VISITS_CORS);
          }
          throw e;
        }
      }
      return json({ ...(await counterSnapshot(env)), counted: delta, serverNowMs: Date.now() }, 200, VISITS_CORS);
    }
    if (Array.isArray(body.events) && body.events.length) {
      let counted = 0;
      for (const ev of body.events.slice(0, 25)) {
        const t = COUNTER_TYPES.has(ev && ev.type) ? ev.type : "visit";
        let src = COUNTER_SOURCES.has(ev && ev.source) ? ev.source : "web";
        if (t === "app_visit") src = "app"; if (t === "widget_visit") src = "widget"; if (t === "visit") src = "web";
        const eid = typeof (ev && ev.eventId) === "string" && /^[A-Za-z0-9_-]{8,96}$/.test(ev.eventId) ? ev.eventId : "srv-" + crypto.randomUUID();
        const vid = t === "video_play" && typeof ev.videoId === "string" && /^[A-Za-z0-9_-]{1,64}$/.test(ev.videoId) ? ev.videoId : "";
        if (t === "video_play" && !vid) continue;
        if (!counterSeenBefore(eid)) { counted++; await counterAdd(env, t, src); }
      }
      return json({ ...(await counterSnapshot(env)), counted, serverNowMs: Date.now() }, 200, VISITS_CORS);
    }
    const type = COUNTER_TYPES.has(body.type) ? body.type : "visit";
    let source = COUNTER_SOURCES.has(body.source) ? body.source : "web";
    if (type === "app_visit") source = "app";
    if (type === "widget_visit") source = "widget";
    if (type === "visit") source = "web";
    const eventId = typeof body.eventId === "string" && /^[A-Za-z0-9_-]{8,96}$/.test(body.eventId)
      ? body.eventId : "srv-" + crypto.randomUUID();
    const videoId = type === "video_play" && typeof body.videoId === "string" &&
      /^[A-Za-z0-9_-]{1,64}$/.test(body.videoId) ? body.videoId : "";
    if (type === "video_play" && !videoId) return json({ ok: false, code: "video_required" }, 400, VISITS_CORS);
    const duplicate = counterSeenBefore(eventId);
    if (!duplicate) await counterAdd(env, type, source);
    return json({ ...(await counterSnapshot(env)), counted: !duplicate, duplicate }, 200, VISITS_CORS);
  } catch (e) {
    /* Bloqueo de cuota D1 u otro fallo: no fabricar total, pedir espera.
       El cliente conserva su ultimo total real y su lote pendiente. */
    return json({ ok: false, code: "counter_unavailable", retryAfterSec: 60 },
      503, { ...VISITS_CORS, "retry-after": "60" });
  }
}

const MARKETING_TYPES = new Set(["share_prompt_shown","share_click","copy_click","qr_open","ref_arrival","share_prompt_later","share_prompt_never"]);
async function handleMarketingEvents(request, env, method) {
  if (method === "OPTIONS") return new Response(null, { status: 204, headers: VISITS_CORS });
  if (!env.DB) return error("Base de datos no enlazada todavía.", 503);
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS marketing_aggregate (
    day TEXT NOT NULL, type TEXT NOT NULL, source TEXT NOT NULL, total INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY(day,type,source))`).run();
  if (method === "GET") {
    const rows = await env.DB.prepare("SELECT day,type,source,total FROM marketing_aggregate ORDER BY day DESC,type,source LIMIT 500").all();
    return json({ ok:true, aggregate: rows.results || [] }, 200, VISITS_CORS);
  }
  let body={}; try{body=await request.json()}catch(e){}
  if (!MARKETING_TYPES.has(body.type)) return json({ok:false,code:"unsupported"},400,VISITS_CORS);
  const source = COUNTER_SOURCES.has(body.source) ? body.source : "web";
  const day = new Date().toISOString().slice(0,10);
  await env.DB.prepare(`INSERT INTO marketing_aggregate(day,type,source,total) VALUES(?,?,?,1)
    ON CONFLICT(day,type,source) DO UPDATE SET total=total+1`).bind(day,body.type,source).run();
  return json({ok:true},200,VISITS_CORS);
}
/* ANALITICA-APP-AGREGADA-20261223 */
/* Analítica consentida agregada app/web/widget. Se inserta en _worker.js.
   Nunca guarda IP, user-agent, contactos ni identificador individual:
   solo contadores por día y dimensiones gruesas. País/región aproximados
   vienen de request.cf de Cloudflare y se guardan agregados. */
const APP_ANALYTICS_EVENTS = new Set(["consent_granted", "app_install", "app_open", "session_start", "return_visit", "dwell_reached", "price_view", "offer_click", "purchase_attempt", "purchase_confirmed"]);
const APP_ANALYTICS_SURFACES = new Set(["app", "web", "widget"]);
const APP_ANALYTICS_DEVICES = new Set(["phone", "tablet", "desktop", "tv", "otro"]);
const APP_ANALYTICS_OS = new Set(["android", "ios", "windows", "macos", "linux", "chromeos", "otro"]);
const APP_ANALYTICS_CATEGORIES = new Set(["", "radio_paquetes", "libros", "clases", "merch", "donacion", "calaveras", "distribucion"]);
const APP_ANALYTICS_CURRENCIES = new Set(["", "MXN", "USD", "EUR", "GBP", "BRL"]);
const APP_ANALYTICS_DWELL = new Set(["", "30", "60", "180", "300", "600", "1800"]);
const APP_ANALYTICS_K = 5; // celdas de desglose menores se agrupan como "otros"

function appAnalyticsDay(now) {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Merida", year: "numeric", month: "2-digit", day: "2-digit" }).format(now || new Date());
  } catch (e) { return new Date().toISOString().slice(0, 10); }
}
function appAnalyticsPriceBand(amount, currency) {
  if (!(amount > 0)) return "";
  const usd = currency === "MXN" ? amount / 17 : currency === "BRL" ? amount / 5 : amount;
  if (usd < 6) return "0-5usd";
  if (usd < 16) return "6-15usd";
  if (usd < 36) return "16-35usd";
  if (usd < 71) return "36-70usd";
  if (usd < 151) return "71-150usd";
  return "151usd+";
}
async function ensureAppAnalytics(env) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS app_analytics_agg (
    day TEXT NOT NULL, event TEXT NOT NULL, surface TEXT NOT NULL,
    device_class TEXT NOT NULL, os TEXT NOT NULL, lang TEXT NOT NULL,
    country TEXT NOT NULL, region TEXT NOT NULL, cohort TEXT NOT NULL,
    category TEXT NOT NULL, item TEXT NOT NULL, price_band TEXT NOT NULL,
    currency TEXT NOT NULL, dwell_bucket TEXT NOT NULL,
    total INTEGER NOT NULL DEFAULT 0, amount_sum REAL NOT NULL DEFAULT 0,
    PRIMARY KEY(day,event,surface,device_class,os,lang,country,region,cohort,category,item,price_band,currency,dwell_bucket))`).run();
}
async function recordAppAnalytics(env, dims) {
  await ensureAppAnalytics(env);
  await env.DB.prepare(`INSERT INTO app_analytics_agg
    (day,event,surface,device_class,os,lang,country,region,cohort,category,item,price_band,currency,dwell_bucket,total,amount_sum)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,?)
    ON CONFLICT(day,event,surface,device_class,os,lang,country,region,cohort,category,item,price_band,currency,dwell_bucket)
    DO UPDATE SET total=total+1, amount_sum=amount_sum+excluded.amount_sum`)
    .bind(dims.day, dims.event, dims.surface, dims.deviceClass, dims.os, dims.lang,
      dims.country, dims.region, dims.cohort, dims.category, dims.item,
      dims.priceBand, dims.currency, dims.dwellBucket, dims.amount || 0).run();
}
/* Llamar desde el webhook de pago confirmado (MercadoPago/Stripe) con el
   monto real cobrado. Sin datos del comprador: solo monto, moneda, rubro
   y país aproximado si el proveedor lo entrega. */
async function recordConfirmedPurchase(env, p) {
  const amount = Math.min(100000, Math.max(0, Number(p && p.amount) || 0));
  const currency = APP_ANALYTICS_CURRENCIES.has(p && p.currency) ? p.currency : "";
  await recordAppAnalytics(env, {
    day: appAnalyticsDay(), event: "purchase_confirmed", surface: "app",
    deviceClass: "otro", os: "otro", lang: "otro",
    country: /^[A-Z]{2}$/.test((p && p.country) || "") ? p.country : "??",
    region: "", cohort: "", category: APP_ANALYTICS_CATEGORIES.has(p && p.category) ? p.category : "",
    item: "", priceBand: appAnalyticsPriceBand(amount, currency),
    currency, dwellBucket: "", amount,
  });
}
async function handleAppAnalytics(request, env, method) {
  if (method === "OPTIONS") return new Response(null, { status: 204, headers: VISITS_CORS });
  if (!env.DB) return error("Base de datos no enlazada todavía.", 503);
  if (method !== "POST") return json({ ok: false, code: "method" }, 405, VISITS_CORS);
  let body = {};
  try { body = JSON.parse(await request.text()); } catch (e) {}
  if (body.consent !== true) return json({ ok: false, code: "consent_required" }, 403, VISITS_CORS);
  if (!APP_ANALYTICS_EVENTS.has(body.event) || body.event === "purchase_confirmed")
    return json({ ok: false, code: "unsupported" }, 400, VISITS_CORS);
  const amount = Math.min(100000, Math.max(0, Number(body.amount) || 0));
  const currency = APP_ANALYTICS_CURRENCIES.has(body.currency) ? body.currency : "";
  const cf = request.cf || {};
  await recordAppAnalytics(env, {
    day: appAnalyticsDay(),
    event: body.event,
    surface: APP_ANALYTICS_SURFACES.has(body.surface) ? body.surface : "web",
    deviceClass: APP_ANALYTICS_DEVICES.has(body.deviceClass) ? body.deviceClass : "otro",
    os: APP_ANALYTICS_OS.has(body.os) ? body.os : "otro",
    lang: /^[a-z]{2}$/.test(body.lang || "") ? body.lang : "otro",
    country: /^[A-Z]{2}$/.test(cf.country || "") ? cf.country : "??",
    region: String(cf.regionCode || cf.region || "").slice(0, 40),
    cohort: /^\d{4}-W\d{2}$/.test(body.cohort || "") ? body.cohort : "",
    category: APP_ANALYTICS_CATEGORIES.has(body.category) ? body.category : "",
    item: /^[a-z0-9-]{0,40}$/.test(body.item || "") ? body.item : "",
    priceBand: appAnalyticsPriceBand(amount, currency),
    currency,
    dwellBucket: APP_ANALYTICS_DWELL.has(String(body.dwellBucket || "")) ? String(body.dwellBucket) : "",
    amount: (body.event === "offer_click" || body.event === "purchase_attempt") ? amount : 0,
  });
  return json({ ok: true }, 200, VISITS_CORS);
}

/* Estimación gasto/ventas con intervalos. Funciones puras, probables. */
function wilsonInterval(k, n, z) {
  z = z || 1.96;
  if (!(n > 0)) return { rate: 0, low: 0, high: 0, n: 0 };
  const p = k / n, den = 1 + z * z / n;
  const centre = (p + z * z / (2 * n)) / den;
  const half = z * Math.sqrt((p * (1 - p) + z * z / (4 * n)) / n) / den;
  return { rate: p, low: Math.max(0, centre - half), high: Math.min(1, centre + half), n };
}
function confidenceGrade(n) {
  if (n >= 1000) return "alta";
  if (n >= 300) return "media";
  if (n >= 80) return "baja";
  return "muy baja: solo orientativo";
}
function estimateMarket(m) {
  // m: {sessions, priceViews, offerClicks, attempts, purchases, revenue, currency, days}
  const sessions = m.sessions || 0, days = Math.max(1, m.days || 1);
  const conv = wilsonInterval(m.purchases || 0, sessions);
  const attemptRate = wilsonInterval(m.attempts || 0, sessions);
  const ticket = (m.purchases > 0) ? (m.revenue || 0) / m.purchases : 0;
  const perDay = sessions / days;
  const salesDay = { low: perDay * conv.low, base: perDay * conv.rate, high: perDay * conv.high };
  const revenueDay = { low: salesDay.low * ticket, base: salesDay.base * ticket, high: salesDay.high * ticket };
  const interest = sessions > 0 ? ((m.offerClicks || 0) + 2 * (m.attempts || 0)) / sessions : 0;
  return {
    sessions, sessionsPerDay: perDay, currency: m.currency || "",
    conversion: conv, attemptRate, ticket,
    revenuePer1000Sessions: ticket ? { low: 1000 * conv.low * ticket, base: 1000 * conv.rate * ticket, high: 1000 * conv.high * ticket } : null,
    forecast30d: {
      sales: { low: salesDay.low * 30, base: salesDay.base * 30, high: salesDay.high * 30 },
      revenue: { low: revenueDay.low * 30, base: revenueDay.base * 30, high: revenueDay.high * 30 },
    },
    spendPropensityIndex: Math.round(interest * 1000) / 10, // clics ponderados por 100 sesiones
    confidence: confidenceGrade(sessions),
    note: m.purchases > 0 ? "" : "Sin compras confirmadas todavía: la conversión usa el intervalo de Wilson y el ticket queda en 0 hasta el primer cobro confirmado por webhook.",
  };
}
function suppressSmallCells(rows, keyFn) {
  const big = [], small = { key: "otros (celdas pequeñas)", total: 0 };
  for (const r of rows) {
    if ((r.total || 0) >= APP_ANALYTICS_K) big.push(Object.assign({ key: keyFn(r) }, r));
    else small.total += r.total || 0;
  }
  if (small.total > 0) big.push(small);
  return big;
}
async function adminAppAnalytics(env, url) {
  await ensureAppAnalytics(env);
  const days = Math.min(180, Math.max(1, Number(url.searchParams.get("days")) || 30));
  const since = appAnalyticsDay(new Date(Date.now() - (days - 1) * 86400000));
  const q = async (sql) => (await env.DB.prepare(sql).bind(since).all()).results || [];
  const totals = await q("SELECT event, SUM(total) AS total, SUM(amount_sum) AS amount_sum FROM app_analytics_agg WHERE day>=? GROUP BY event");
  const byCountry = await q("SELECT country, event, SUM(total) AS total, SUM(amount_sum) AS amount_sum FROM app_analytics_agg WHERE day>=? GROUP BY country,event");
  const byDevice = await q("SELECT device_class, os, event, SUM(total) AS total FROM app_analytics_agg WHERE day>=? GROUP BY device_class,os,event");
  const byLang = await q("SELECT lang, event, SUM(total) AS total FROM app_analytics_agg WHERE day>=? GROUP BY lang,event");
  const byCategory = await q("SELECT category, price_band, currency, event, SUM(total) AS total, SUM(amount_sum) AS amount_sum FROM app_analytics_agg WHERE day>=? AND category<>'' GROUP BY category,price_band,currency,event");
  const dwell = await q("SELECT dwell_bucket, SUM(total) AS total FROM app_analytics_agg WHERE day>=? AND event='dwell_reached' GROUP BY dwell_bucket");
  const cohorts = await q("SELECT cohort, day, event, SUM(total) AS total FROM app_analytics_agg WHERE day>=? AND cohort<>'' AND event IN ('app_open','session_start','return_visit') GROUP BY cohort,day,event ORDER BY cohort,day");
  const t = {};
  for (const r of totals) t[r.event] = r;
  const sessions = (t.app_open ? t.app_open.total : 0) + (t.session_start ? t.session_start.total : 0);
  const purchases = t.purchase_confirmed ? t.purchase_confirmed.total : 0;
  const revenue = t.purchase_confirmed ? t.purchase_confirmed.amount_sum : 0;
  const markets = {};
  for (const r of byCountry) {
    const m = markets[r.country] = markets[r.country] || { country: r.country, sessions: 0, priceViews: 0, offerClicks: 0, attempts: 0, purchases: 0, revenue: 0, days };
    if (r.event === "app_open" || r.event === "session_start") m.sessions += r.total;
    if (r.event === "price_view") m.priceViews += r.total;
    if (r.event === "offer_click") m.offerClicks += r.total;
    if (r.event === "purchase_attempt") m.attempts += r.total;
    if (r.event === "purchase_confirmed") { m.purchases += r.total; m.revenue += r.amount_sum || 0; }
  }
  return json({
    ok: true, days, since,
    funnel: {
      sessions, appOpens: t.app_open ? t.app_open.total : 0,
      installs: t.app_install ? t.app_install.total : 0,
      consents: t.consent_granted ? t.consent_granted.total : 0,
      returnVisits: t.return_visit ? t.return_visit.total : 0,
      priceViews: t.price_view ? t.price_view.total : 0,
      offerClicks: t.offer_click ? t.offer_click.total : 0,
      purchaseAttempts: t.purchase_attempt ? t.purchase_attempt.total : 0,
      purchasesConfirmed: purchases, revenueConfirmed: revenue,
    },
    estimate: estimateMarket({
      sessions, days, priceViews: t.price_view ? t.price_view.total : 0,
      offerClicks: t.offer_click ? t.offer_click.total : 0,
      attempts: t.purchase_attempt ? t.purchase_attempt.total : 0,
      purchases, revenue,
    }),
    markets: Object.values(markets).map((m) => Object.assign({ country: m.country }, estimateMarket(m)))
      .sort((a, b) => b.sessions - a.sessions),
    byDevice: suppressSmallCells(byDevice, (r) => r.device_class + "/" + r.os + " " + r.event),
    byLang: suppressSmallCells(byLang, (r) => r.lang + " " + r.event),
    byCategoryPriceBand: suppressSmallCells(byCategory, (r) => [r.category, r.price_band, r.currency, r.event].join(" ")),
    dwell, cohorts,
    privacy: "Agregado consentido. Sin IP, sin huella, sin contactos, sin identidad. Celdas de desglose menores a " + APP_ANALYTICS_K + " se agrupan.",
  });
}

async function handleVisits(request, env, method) {
  return handleCounterEvent(request, env, method);
}

const QUEUE_CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, DELETE, OPTIONS",
  "access-control-allow-headers": "content-type, idempotency-key, x-agrez-device",
};
const QUEUE_SURFACES = new Set(["web", "app", "widget", "covers"]);
let queueReadyPromise = null;
async function ensureQueue(env) {
  if (!queueReadyPromise) {
    queueReadyPromise = env.DB.batch([
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS shared_queue (
        seq INTEGER PRIMARY KEY AUTOINCREMENT,
        video_key TEXT NOT NULL,
        video_id TEXT NOT NULL,
        video_source TEXT NOT NULL DEFAULT 'youtube',
        title TEXT NOT NULL DEFAULT '',
        author TEXT NOT NULL DEFAULT '',
        thumb TEXT NOT NULL DEFAULT '',
        duration INTEGER NOT NULL DEFAULT 180,
        status TEXT NOT NULL DEFAULT 'waiting',
        play_at INTEGER NOT NULL,
        ends_at INTEGER NOT NULL,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        last_requester TEXT NOT NULL DEFAULT '',
        request_count INTEGER NOT NULL DEFAULT 1)`),
      env.DB.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS idx_shared_queue_active_video
        ON shared_queue(video_key) WHERE status IN ('waiting','playing')`),
      env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_shared_queue_order
        ON shared_queue(status, seq)`),
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS shared_queue_requesters (
        requester_id TEXT PRIMARY KEY,
        seq INTEGER NOT NULL,
        surface TEXT NOT NULL DEFAULT 'web',
        updated_at INTEGER NOT NULL)`),
      env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_shared_queue_requesters_seq
        ON shared_queue_requesters(seq)`),
      // [04-cola] rotationBase las une; sin esto /api/queue fallaba en D1 nueva
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS song_ratings (
        track_id TEXT NOT NULL, ip_hash TEXT NOT NULL,
        stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        PRIMARY KEY (track_id, ip_hash))`),
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS song_supports (
        track_id TEXT PRIMARY KEY, total INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    ]).catch((e) => { queueReadyPromise = null; throw e; });
  }
  return queueReadyPromise;
}
function queueRow(r, position) {
  return {
    seq: Number(r.seq), id: r.video_id, videoId: r.video_id,
    source: r.video_source, title: r.title, author: r.author,
    thumb: r.thumb, duration: Number(r.duration) || 180,
    status: r.status, position, playAt: Number(r.play_at),
    endsAt: Number(r.ends_at), createdAt: Number(r.created_at),
    updatedAt: Number(r.updated_at), requestCount: Number(r.request_count) || 1,
    queued: true, shared: true,
  };
}
const QUEUE_VISIBLE_LIMIT = 10; // [04-cola] actual + 9 visibles
const QUEUE_INTERNAL_LIMIT = 100; // [04-cola] peticiones futuras maximas
async function cachedRotationBase(env) {
  if (!__liveBaseCache.base || Date.now() - __liveBaseCache.at > 60000)
    __liveBaseCache = { at: Date.now(), base: await rotationBase(env) };
  return __liveBaseCache.base;
}
/* [cola-v2] Cola servidor: FIFO por clase, identidad por sesion,
   idempotencia, heartbeat con gracia y lista de espera.
   - Clase 0 pagada: solo con entitlement emitido por el servidor tras
     pago verificado. Clase 1 gratis: FIFO, entra desde el offset 9
     (puesto 10) detras de la ultima gratis. preferredOffset, free y
     cualquier bandera del cliente se ignoran.
   - Una entrada activa por sesion (reclamo), un video una entrada.
   - Nunca se mueve lo que suena ni la siguiente comprometida
     (offset <= 1). La pagada puede desplazar gratis no comprometidas
     un slot hacia atras; jamas las borra.
   - Desconexion: gratis sin reclamo vivo por 180 s se retira solo al
     cruzar una frontera de cancion, con relleno FIFO de su clase.
     Pagadas no se retiran por desconexion. */
const QUEUE_FREE_MIN_OFFSET = 9;
const QUEUE_PAID_MAX_OFFSET = 8;
const QUEUE_DISCONNECT_GRACE_SEC = 180;
// Producto vigente: 3 adelanta un lugar, 10 top 3 (offset 2),
   // 15 siguiente (offset 1). Sin prioritySpend no hay offset: gratis FIFO.
const QUEUE_PRIORITY_SPENDS = { 3: 0, 10: 2, 15: 1 }; // gasto -> targetOffset (0 = +1 lugar)
const QUEUE_WAITLIST_LIMIT = 100;

function queueSessionId(body, url) {
  const sid = String((body && body.sessionId) || url.searchParams.get("session") || "").trim();
  if (/^[A-Za-z0-9_-]{8,96}$/.test(sid)) return sid;
  const rid = String((body && body.requesterId) || url.searchParams.get("requester") || "").trim();
  return /^[A-Za-z0-9_-]{8,96}$/.test(rid) ? "legacy:" + rid : "";
}
async function touchQueueSession(env, sessionId, surface, now) {
  if (!sessionId) return;
  // Escritura condicionada: el refresh de 15 s no martilla D1.
  await env.DB.batch([
    env.DB.prepare(`INSERT OR IGNORE INTO queue_sessions
      (session_id,surface,first_seen_at,last_seen_at) VALUES (?,?,?,?)`)
      .bind(sessionId, surface || "web", now, now),
    env.DB.prepare(`UPDATE queue_sessions SET last_seen_at=?,surface=?
      WHERE session_id=? AND last_seen_at<?`)
      .bind(now, surface || "web", sessionId, now - 20),
    env.DB.prepare(`UPDATE queue_claims SET last_seen_at=?,updated_at=?
      WHERE session_id=? AND active=1 AND last_seen_at<?`)
      .bind(now, now, sessionId, now - 20),
  ]);
}
async function adoptLegacyClaim(env, sessionId, now) {
  // Entradas migradas (o creadas sin reclamo) de esta sesion: adoptar
  // sin pisar un reclamo activo distinto.
  if (!sessionId) return;
  await env.DB.prepare(`INSERT INTO queue_claims
    (entry_id,session_id,active,created_at,updated_at,last_seen_at)
    SELECT id,?,1,?,?,? FROM master_requests_v2
    WHERE session_id=? AND status IN ('waiting','playing','waitlist')
      AND NOT EXISTS (SELECT 1 FROM queue_claims WHERE session_id=? AND active=1)
    ORDER BY id ASC LIMIT 1
    ON CONFLICT(entry_id,session_id) DO UPDATE SET active=1,
      updated_at=excluded.updated_at,last_seen_at=excluded.last_seen_at`)
    .bind(sessionId, now, now, now, sessionId, sessionId).run();
}
async function queueSlots(env, base, now) {
  const tl = await masterTimeline(env, base, now, 0, 170);
  return tl.window.map((x, i) => ({ offset: i, start: Math.round(x.startSec),
    duration: Math.round(x.duration) }));
}
async function queueActiveEntries(env) {
  const { results } = await env.DB.prepare(
    `SELECT * FROM master_requests_v2
     WHERE status IN ('waiting','playing','waitlist')
     ORDER BY priority_class ASC,id ASC`).all();
  return results || [];
}
function queueChooseSlot(entries, slots, cls) {
  const occupied = new Set(entries.filter(e => e.slot_start != null)
    .map(e => Number(e.slot_start)));
  if (cls === 0) {
    const s = slots.find(x => x.offset >= 1 && x.offset <= QUEUE_PAID_MAX_OFFSET
      && !occupied.has(x.start));
    return s || null;
  }
  const lastFree = entries.filter(e => Number(e.priority_class) === 1
      && e.slot_start != null)
    .reduce((m, e) => Math.max(m, Number(e.slot_start)), 0);
  return slots.find(x => x.offset >= QUEUE_FREE_MIN_OFFSET
    && x.start > lastFree && !occupied.has(x.start)) || null;
}
async function queueCompactClass(env, cls, slots, nextStart, freedSlots) {
  // Relleno FIFO misma clase: las entradas no comprometidas de la clase
  // ocupan, en orden de llegada, los slots mas tempranos de su propio
  // conjunto mas los liberados. Nadie sale de la cola por compactar.
  const entries = (await queueActiveEntries(env)).filter(e =>
    Number(e.priority_class) === cls && e.status === "waiting"
    && e.slot_start != null && Number(e.slot_start) > nextStart);
  if (!entries.length) return;
  const targets = [...new Set([...entries.map(e => Number(e.slot_start)),
      ...(freedSlots || []).filter(s => s > nextStart)])]
    .sort((a, b) => a - b).slice(0, entries.length);
  const durByStart = new Map(slots.map(s => [s.start, s.duration]));
  const moves = entries.map((e, i) => ({ e, to: targets[i] }))
    .filter(m => Number(m.e.slot_start) !== m.to);
  if (!moves.length) return;
  const stmts = [];
  for (const m of moves)
    stmts.push(env.DB.prepare(
      "UPDATE master_requests_v2 SET slot_start=-id WHERE id=?").bind(m.e.id));
  for (const m of moves)
    stmts.push(env.DB.prepare(
      `UPDATE master_requests_v2 SET slot_start=?,slot_duration=?,updated_at=unixepoch()
       WHERE id=?`).bind(m.to, durByStart.get(m.to) || m.e.slot_duration, m.e.id));
  await env.DB.batch(stmts);
}
function queueShiftFreeStatements(env, entries, slots, nextStart, guard) {
  // Desplaza la cadena gratis no comprometida un slot hacia atras para
  // abrir sitio a una pagada. Devuelve {stmts,taken} o null. guard =
  // {sql,binds} opcional que condiciona cada UPDATE (entitlement vivo,
  // video no duplicado): si la insercion pagada no procede, la cadena
  // no se mueve; si la insercion choca con un indice unico, el batch
  // entero revierte en D1.
  const free = entries.filter(e => Number(e.priority_class) === 1
      && e.status === "waiting" && e.slot_start != null
      && Number(e.slot_start) > nextStart)
    .sort((a, b) => Number(a.slot_start) - Number(b.slot_start));
  if (!free.length) return null;
  const occupiedByOthers = new Set(entries
    .filter(e => e.slot_start != null && !free.includes(e))
    .map(e => Number(e.slot_start)));
  const targets = [];
  for (const e of free) {
    const t = slots.find(s => s.start > Number(e.slot_start)
      && !occupiedByOthers.has(s.start) && !targets.includes(s.start));
    if (!t) return null;
    targets.push(t.start);
  }
  const durByStart = new Map(slots.map(s => [s.start, s.duration]));
  const g = guard && guard.sql ? " AND " + guard.sql : "";
  const gb = guard && guard.binds ? guard.binds : [];
  const stmts = [];
  for (let i = free.length - 1; i >= 0; i--)
    stmts.push(env.DB.prepare(
      `UPDATE master_requests_v2 SET slot_start=?,slot_duration=?,updated_at=unixepoch()
       WHERE id=? AND status='waiting' AND priority_class=1${g}`)
      .bind(targets[i], durByStart.get(targets[i]) || free[i].slot_duration,
        free[i].id, ...gb));
  return { stmts, taken: Number(free[0].slot_start),
    takenDuration: durByStart.get(Number(free[0].slot_start)) || free[0].slot_duration };
}
async function reconcileQueue(env, base, now, force) {
  await ensureMasterRequests(env);
  const meta = await env.DB.prepare(
    "SELECT v FROM queue_meta WHERE k='last_reconcile'").first();
  if (!force && meta && now - Number(meta.v) < 5) return;
  await env.DB.batch([
    env.DB.prepare(`UPDATE master_requests_v2 SET status='done',updated_at=?
      WHERE status IN ('waiting','playing') AND slot_start IS NOT NULL
        AND slot_start+slot_duration<=?`).bind(now, now),
    env.DB.prepare(`UPDATE master_requests_v2 SET status='playing',committed=1,updated_at=?
      WHERE status='waiting' AND slot_start IS NOT NULL AND slot_start<=?
        AND slot_start+slot_duration>?`).bind(now, now, now),
    env.DB.prepare(`INSERT INTO queue_meta (k,v) VALUES ('last_reconcile',?)
      ON CONFLICT(k) DO UPDATE SET v=excluded.v`).bind(now),
  ]);
  if (!base || !base.length) return;
  const slots = await queueSlots(env, base, now);
  const currentStart = slots.length ? slots[0].start : now;
  const nextStart = slots.length > 1 ? slots[1].start : now;
  // Retiro por desconexion solo al cruzar una frontera.
  const boundary = await env.DB.prepare(
    "SELECT v FROM queue_meta WHERE k='last_boundary'").first();
  if (!boundary || currentStart > Number(boundary.v)) {
    await env.DB.prepare(`INSERT INTO queue_meta (k,v) VALUES ('last_boundary',?)
      ON CONFLICT(k) DO UPDATE SET v=excluded.v`).bind(currentStart).run();
    const { results: stale } = await env.DB.prepare(
      `SELECT e.id,e.slot_start FROM master_requests_v2 e
       WHERE e.status='waiting' AND e.priority_class=1
         AND e.slot_start IS NOT NULL AND e.slot_start>?
         AND e.created_at<?
         AND COALESCE((SELECT MAX(c.last_seen_at) FROM queue_claims c
                       WHERE c.entry_id=e.id AND c.active=1),e.last_seen_at)<?`)
      .bind(nextStart, now - QUEUE_DISCONNECT_GRACE_SEC,
        now - QUEUE_DISCONNECT_GRACE_SEC).all();
    if (stale && stale.length) {
      const stmts = [];
      for (const r of stale) {
        stmts.push(env.DB.prepare(
          `UPDATE master_requests_v2 SET status='expired',
           prev_slot_start=slot_start,slot_start=NULL,updated_at=?
           WHERE id=? AND status='waiting'`).bind(now, r.id));
        stmts.push(env.DB.prepare(
          "UPDATE queue_claims SET active=0,updated_at=? WHERE entry_id=?")
          .bind(now, r.id));
      }
      await env.DB.batch(stmts);
      await queueCompactClass(env, 1, slots, nextStart,
        stale.map(r => Number(r.slot_start)));
    }
  }
  // Promocion de lista de espera: clase y FIFO, hasta 100 futuras.
  for (let guard = 0; guard < QUEUE_INTERNAL_LIMIT; guard++) {
    const entries = await queueActiveEntries(env);
    const active = entries.filter(e => e.status !== "waitlist").length;
    const waiting = entries.filter(e => e.status === "waitlist");
    if (active >= QUEUE_INTERNAL_LIMIT || !waiting.length) break;
    const head = waiting[0];
    const cls = Number(head.priority_class);
    let slot = null, shift = null;
    if (cls === 0 && Number(head.target_offset) > 0) {
      const plan = queuePlanTargetSlot(env, entries, slots,
        Number(head.target_offset), nextStart, null);
      if (plan) { slot = plan.slot; shift = { stmts: plan.stmts }; }
    } else {
      slot = queueChooseSlot(entries, slots, cls);
      if (!slot && cls === 0) {
        shift = queueShiftFreeStatements(env, entries, slots, nextStart, null);
        if (shift) slot = { start: shift.taken, duration: shift.takenDuration };
      }
    }
    if (!slot) break;
    const stmts = shift ? [...shift.stmts] : [];
    // La pagada en espera redime al promoverse; si su entitlement
    // caduco, entra como gratis al final de su clase, no desaparece.
    stmts.push(env.DB.prepare(
      `UPDATE master_requests_v2 SET status='waiting',slot_start=?,slot_duration=?,
       priority_class=CASE WHEN priority_class=0 AND entitlement_id<>''
         AND NOT EXISTS (SELECT 1 FROM queue_entitlements
           WHERE id=master_requests_v2.entitlement_id AND status='issued'
             AND expires_at>?) THEN 1 ELSE priority_class END,
       updated_at=? WHERE id=? AND status='waitlist'`)
      .bind(slot.start, slot.duration, now, now, head.id));
    if (head.entitlement_id)
      stmts.push(env.DB.prepare(
        `UPDATE queue_entitlements SET status='redeemed',redeemed_at=?,
         redeemed_entry_id=? WHERE id=? AND status='issued' AND expires_at>?`)
        .bind(now, head.id, head.entitlement_id, now));
    await env.DB.batch(stmts);
  }
}
function queueEntryOut(entry, slots, entries) {
  let position = null, waitlistPosition = null;
  if (entry.slot_start != null) {
    const i = slots.findIndex(s => s.start === Number(entry.slot_start));
    position = i >= 0 ? i + 1 : null;
  } else if (entry.status === "waitlist") {
    const wl = entries.filter(e => e.status === "waitlist");
    const i = wl.findIndex(e => Number(e.id) === Number(entry.id));
    waitlistPosition = i >= 0 ? i + 1 : null;
  }
  return { id: entry.video_id, entryId: Number(entry.id), seq: Number(entry.seq) || Number(entry.id),
    videoId: entry.video_id, source: entry.video_source, title: entry.title,
    author: entry.author, thumb: entry.thumb,
    duration: Number(entry.duration) || 180,
    status: entry.status, priorityClass: Number(entry.priority_class),
    targetOffset: Number(entry.target_offset) || 0,
    position, waitlistPosition,
    playAt: entry.slot_start != null ? Number(entry.slot_start) : null,
    endsAt: entry.slot_start != null
      ? Number(entry.slot_start) + Number(entry.slot_duration) : null,
    requestCount: Number(entry.request_count) || 1,
    queued: true, shared: true };
}
function queueShiftChainStatements(env, entries, slots, fromStart, nextStart, guard, eligible) {
  // Desplaza un slot hacia atras las entradas elegibles con slot >=
  // fromStart. Devuelve {stmts} o null si la cadena no cabe.
  const chain = entries.filter(e => e.status === "waiting" && e.slot_start != null
      && Number(e.slot_start) >= fromStart && Number(e.slot_start) > nextStart
      && eligible(e))
    .sort((a, b) => Number(a.slot_start) - Number(b.slot_start));
  if (!chain.length) return { stmts: [] };
  const others = new Set(entries.filter(e => e.slot_start != null && !chain.includes(e))
    .map(e => Number(e.slot_start)));
  const targets = [];
  for (const e of chain) {
    const t = slots.find(x => x.start > Number(e.slot_start)
      && !others.has(x.start) && !targets.includes(x.start));
    if (!t) return null;
    targets.push(t.start);
  }
  const durByStart = new Map(slots.map(x => [x.start, x.duration]));
  const g = guard && guard.sql ? " AND " + guard.sql : "";
  const gb = guard && guard.binds ? guard.binds : [];
  const stmts = [];
  for (let i = chain.length - 1; i >= 0; i--)
    stmts.push(env.DB.prepare(
      `UPDATE master_requests_v2 SET slot_start=?,slot_duration=?,updated_at=unixepoch()
       WHERE id=? AND status='waiting'${g}`)
      .bind(targets[i], durByStart.get(targets[i]) || chain[i].slot_duration,
        chain[i].id, ...gb));
  return { stmts };
}
function queuePlanTargetSlot(env, entries, slots, targetOffset, nextStart, guard) {
  // Slot destino para targetOffset 1/2: desplaza gratis y pagadas de
  // menor rango; nunca lo que suena, la siguiente comprometida ni una
  // pagada de igual o mayor rango (FIFO dentro del rango).
  for (let offset = Math.max(1, targetOffset); offset < slots.length; offset++) {
    const slot = slots[offset];
    const occupant = entries.find(e => e.slot_start != null
      && Number(e.slot_start) === slot.start
      && e.status !== "waitlist");
    if (!occupant) return { slot, stmts: [] };
    if (slot.start <= nextStart) continue; // siguiente comprometida
    const eligible = e => Number(e.priority_class) === 1
      || Number(e.target_offset || 1) > targetOffset;
    if (!eligible(occupant)) continue; // pagada igual/mayor: detras de ella
    const shift = queueShiftChainStatements(env, entries, slots,
      slot.start, nextStart, guard, eligible);
    if (shift) return { slot, stmts: shift.stmts };
  }
  return null;
}

async function queueDebitPriority(env, request, sessionId, idemKey, spend, targetOffset, now) {
  // Debito unico por idempotencia sobre el saldo TOTAL (ganadas +
  // pagadas, skullSplit) y emision del entitlement en el mismo batch.
  // Reintento con la misma clave: entitlement ya emitido, no se debita.
  const entId = "ent-" + sessionId + ":" + idemKey;
  const prev = await env.DB.prepare(
    "SELECT * FROM queue_entitlements WHERE id=?").bind(entId).first();
  if (prev && prev.status === "issued") return { entitlementId: entId, charged: false };
  if (prev) return { error: "entitlement_invalid" };
  const { key } = await skullKeys(request, env);
  if (!key) return { error: "skull_unavailable" };
  await ensureSkullValue(env);
  const split = await skullSplit(env, key);
  if (split.balance < spend)
    return { error: "skull_balance_insufficient", skullBalance: split.balance };
  const paidPart = Math.min(split.paidBalance,
    Math.max(0, spend - split.freeBalance));
  await env.DB.batch([
    env.DB.prepare(`INSERT OR IGNORE INTO queue_debits
      (id,session_id,cost,paid_part,skull_key,status,created_at,updated_at)
      VALUES (?,?,?,?,?,'pending',?,?)`)
      .bind(entId, sessionId, spend, paidPart, key, now, now),
    env.DB.prepare(`UPDATE skull_balances SET
        paid_balance=MAX(0,paid_balance-MAX(0,?-(balance-paid_balance))),
        balance=balance-?,updated_at=datetime('now')
      WHERE ip_hash=? AND balance>=?
        AND EXISTS (SELECT 1 FROM queue_debits
          WHERE id=? AND session_id=? AND status='pending')`)
      .bind(spend, spend, key, spend, entId, sessionId),
    env.DB.prepare(`UPDATE queue_debits SET status='debited',updated_at=?
      WHERE id=? AND status='pending' AND changes()>0`).bind(now, entId),
    env.DB.prepare(`INSERT OR IGNORE INTO queue_entitlements
      (id,session_id,priority_class,cost_paid_skulls,target_offset,status,
       provider,provider_event_id,created_at,expires_at)
      SELECT ?,?,0,?,?,'issued','skull_spend',?,?,?
      WHERE EXISTS (SELECT 1 FROM queue_debits WHERE id=? AND status='debited')`)
      .bind(entId, sessionId, spend, targetOffset, entId, now, now + 900, entId),
  ]);
  const ent = await env.DB.prepare(
    "SELECT * FROM queue_entitlements WHERE id=?").bind(entId).first();
  if (!ent) {
    await env.DB.prepare(
      "UPDATE queue_debits SET status='failed',updated_at=? WHERE id=? AND status='pending'")
      .bind(now, entId).run();
    const after = await skullSplit(env, key);
    return { error: "skull_balance_insufficient", skullBalance: after.balance };
  }
  return { entitlementId: entId, charged: true };
}
async function queueRefundPriority(env, entitlementId, now) {
  // Reembolso exacto (total y parte pagada) si no se coloco/movio.
  if (!entitlementId) return;
  const debit = await env.DB.prepare(
    "SELECT * FROM queue_debits WHERE id=? AND status='debited'")
    .bind(entitlementId).first();
  if (!debit) return;
  await env.DB.batch([
    env.DB.prepare(`UPDATE skull_balances SET balance=balance+?,
        paid_balance=paid_balance+?,updated_at=datetime('now')
      WHERE ip_hash=?`)
      .bind(debit.cost, debit.paid_part, debit.skull_key),
    env.DB.prepare(
      "UPDATE queue_debits SET status='refunded',updated_at=? WHERE id=?")
      .bind(now, entitlementId),
    env.DB.prepare(
      `UPDATE queue_entitlements SET status='refunded'
       WHERE id=? AND status='issued'`).bind(entitlementId),
  ]);
}
async function queueSkullBalance(env, request) {
  try {
    const { key } = await skullKeys(request, env);
    if (!key) return null;
    const split = await skullSplit(env, key);
    return split.balance;
  } catch (e) { return null; }
}
async function queueSnapshot(env, sessionId, now) {
  await ensureMasterRequests(env);
  const base = await cachedRotationBase(env);
  if (base.length) { try { await reconcileQueue(env, base, now, false); } catch (e) {} }
  const tl = base.length ? await masterTimeline(env, base, now, 0, QUEUE_VISIBLE_LIMIT - 1) : null;
  const visible = tl ? tl.window.slice(0, QUEUE_VISIBLE_LIMIT).map((x, i) => ({ ...x.video, position: i + 1,
    status: i === 0 ? "playing" : "waiting", playAt: Math.round(x.startSec), endsAt: Math.round(x.startSec + x.duration) })) : [];
  const entries = await queueActiveEntries(env);
  const slots = base.length ? await queueSlots(env, base, now) : [];
  let mine = null;
  if (sessionId) {
    const row = await env.DB.prepare(
      `SELECT e.* FROM queue_claims c JOIN master_requests_v2 e ON e.id=c.entry_id
       WHERE c.session_id=? AND c.active=1
         AND e.status IN ('waiting','playing','waitlist') LIMIT 1`)
      .bind(sessionId).first();
    if (row) mine = queueEntryOut(row, slots, entries);
  }
  const active = entries.filter(e => e.status !== "waitlist").length;
  return { ok: true, serverNow: now, visibleLimit: QUEUE_VISIBLE_LIMIT,
    internalLimit: QUEUE_INTERNAL_LIMIT, masterDaily: true,
    totalActive: active,
    totalWaiting: entries.filter(e => e.status === "waiting").length,
    totalWaitlist: entries.filter(e => e.status === "waitlist").length,
    totalPlaying: 1, visible, mine };
}
async function queueReleaseOwn(env, own, base, now, newStatus, sessionId) {
  // Suelta el reclamo propio. La entrada solo se cancela si no queda
  // otro reclamo vivo: co-solicitantes no pierden su cancion porque
  // uno se vaya o pida otra.
  const others = await env.DB.prepare(
    `SELECT COUNT(*) AS n FROM queue_claims
     WHERE entry_id=? AND active=1 AND session_id<>?`)
    .bind(own.id, sessionId || "").first();
  if (others && Number(others.n) > 0) {
    await env.DB.prepare(
      `UPDATE queue_claims SET active=0,updated_at=?
       WHERE entry_id=? AND session_id=?`)
      .bind(now, own.id, sessionId).run();
    return;
  }
  const slots = await queueSlots(env, base, now);
  const nextStart = slots.length > 1 ? slots[1].start : now;
  const freed = own.slot_start != null ? Number(own.slot_start) : null;
  const stmts = [
    env.DB.prepare(`UPDATE master_requests_v2 SET status=?,
      prev_slot_start=slot_start,slot_start=NULL,updated_at=?
      WHERE id=? AND status IN ('waiting','waitlist')`)
      .bind(newStatus, now, own.id),
    env.DB.prepare(
      "UPDATE queue_claims SET active=0,updated_at=? WHERE entry_id=?")
      .bind(now, own.id),
  ];
  if (own.entitlement_id)
    stmts.push(env.DB.prepare(
      `UPDATE queue_entitlements SET status='refund_pending'
       WHERE id=? AND status='redeemed' AND redeemed_entry_id=?`)
      .bind(own.entitlement_id, own.id));
  await env.DB.batch(stmts);
  if (freed != null)
    await queueCompactClass(env, Number(own.priority_class), slots, nextStart, [freed]);
}

async function handleQueue(request, env, url, method) { // [cola-v2]
  try {
    return await handleQueueInner(request, env, url, method);
  } catch (e) {
    return json({ ok: false, code: "queue_unavailable", retryable: true }, 503, QUEUE_CORS);
  }
}
async function handleQueueInner(request, env, url, method) {
  if (method === "OPTIONS") return new Response(null, { status: 204, headers: QUEUE_CORS });
  if (!env.DB) return json({ ok: false, code: "db_unavailable", retryable: true }, 503, QUEUE_CORS);
  await ensureQueue(env);
  await ensureMasterRequests(env);
  try { await ensureDatabase(env); } catch (e) {}
  const now = Math.floor(Date.now() / 1000);
  let body = {};
  if (method === "POST" || method === "DELETE") { try { body = await request.json(); } catch (e) {} }
  const sessionId = queueSessionId(body, url);
  const surface = QUEUE_SURFACES.has(body.surface) ? body.surface : "web";
  const base = await cachedRotationBase(env);
  if (sessionId) {
    await touchQueueSession(env, sessionId, surface, now);
    await adoptLegacyClaim(env, sessionId, now);
  }
  if (method === "GET" || body.op === "heartbeat"
      || url.pathname.replace(/\/+$/, "") === "/api/queue/advance")
    return json(await queueSnapshot(env, sessionId, now), 200, QUEUE_CORS);
  if (!sessionId) return json({ ok: false, code: "session_required" }, 400, QUEUE_CORS);
  if (!base.length) return json({ ok: false, code: "no_rotation", retryable: true }, 503, QUEUE_CORS);
  await reconcileQueue(env, base, now, true);
  const slots = await queueSlots(env, base, now);
  const nextStart = slots.length > 1 ? slots[1].start : now;
  const ownRow = () => env.DB.prepare(
    `SELECT e.* FROM queue_claims c JOIN master_requests_v2 e ON e.id=c.entry_id
     WHERE c.session_id=? AND c.active=1
       AND e.status IN ('waiting','playing','waitlist') LIMIT 1`)
    .bind(sessionId).first();
  if (method === "DELETE") {
    const own = await ownRow();
    if (!own) return json(await queueSnapshot(env, sessionId, now), 200, QUEUE_CORS);
    // Cancelacion obsoleta de otro carril/pestana: no mata la actual.
    if (body.entryId && Number(body.entryId) !== Number(own.id))
      return json(await queueSnapshot(env, sessionId, now), 200, QUEUE_CORS);
    if (own.status === "playing"
        || (own.slot_start != null && Number(own.slot_start) <= nextStart))
      return json({ ...(await queueSnapshot(env, sessionId, now)),
        ok: false, code: "entry_committed" }, 409, QUEUE_CORS);
    await queueReleaseOwn(env, own, base, now, "cancelled", sessionId);
    return json(await queueSnapshot(env, sessionId, now), 200, QUEUE_CORS);
  }
  if (method !== "POST") return json({ ok: false, code: "method" }, 405, QUEUE_CORS);
  if (body.videoSource === "tiktok") return json({ ok: false, code: "youtube_only" }, 400, QUEUE_CORS);
  const videoSource = "youtube";
  const videoId = String(body.videoId || "").trim();
  if (!/^[A-Za-z0-9_-]{6,64}$/.test(videoId))
    return json({ ok: false, code: "video_required" }, 400, QUEUE_CORS);
  const duration = Math.max(15, Math.min(86400, Math.round(Number(body.duration) || 180)));
  const title = cleanTitle(body.title || videoId);
  const author = cleanTitle(body.author || "");
  const thumb = String(body.thumb || "").slice(0, 500);
  const videoKey = videoSource + ":" + videoId;
  const prioritySpend = body.prioritySpend == null ? 0 : Number(body.prioritySpend);
  if (![0, 3, 10, 15].includes(prioritySpend))
    return json({ ok: false, code: "priority_spend_invalid" }, 400, QUEUE_CORS);
  let entitlementId = String(body.entitlementId || "").trim();
  if (prioritySpend && entitlementId)
    return json({ ok: false, code: "ambiguous_priority" }, 400, QUEUE_CORS);
  const idemKey = String(body.idempotencyKey || body.clientRequestId
    || request.headers.get("idempotency-key") || "").trim();
  const validIdem = /^[A-Za-z0-9_-]{8,96}$/.test(idemKey) ? idemKey : "";
  if (!validIdem)
    return json({ ok: false, code: "idempotency_required" }, 400, QUEUE_CORS);
  const entryIdem = sessionId + ":" + validIdem;
  const spendEntitlementId = "ent-" + sessionId + ":" + validIdem;
  // Replay idempotente: misma intencion, mismo resultado, sin tocar
  // la cola ni volver a debitar. Clave reusada con otro video = 409.
  {
    const prev = await env.DB.prepare(
      "SELECT * FROM queue_idempotency WHERE session_id=? AND idem_key=?")
      .bind(sessionId, validIdem).first();
    if (prev) {
      if (prev.video_key !== videoKey
          || (entitlementId && String(prev.entitlement_id || "") !== entitlementId))
        return json({ ok: false, code: "idempotency_conflict" }, 409, QUEUE_CORS);
      if (prev.entry_id) {
        const entry = await env.DB.prepare(
          "SELECT * FROM master_requests_v2 WHERE id=?").bind(prev.entry_id).first();
        const snap = await queueSnapshot(env, sessionId, now);
        return json({ ...snap, replayed: true, prioritySpend,
          skullBalance: await queueSkullBalance(env, request),
          entry: entry ? queueEntryOut(entry, slots, await queueActiveEntries(env)) : snap.mine },
          200, QUEUE_CORS);
      }
      // Pendiente sin entrada: un intento anterior cayo a mitad; se
      // reanuda abajo y los indices unicos impiden duplicar/debitar.
    }
  }
  // Clase y destino: solo prioritySpend debitado por el servidor o un
  // entitlement emitido por el servidor dan prioridad. Sin eso, gratis
  // FIFO aunque el cliente mande preferredOffset=1 o paid=true.
  let cls = 1, targetOffset = 0;
  if (entitlementId) {
    const ent = await env.DB.prepare(
      `SELECT * FROM queue_entitlements WHERE id=? AND session_id=?
       AND status='issued' AND expires_at>?`)
      .bind(entitlementId, sessionId, now).first();
    if (!ent) return json({ ok: false, code: "entitlement_invalid" }, 409, QUEUE_CORS);
    cls = 0; targetOffset = Number(ent.target_offset);
  } else if (prioritySpend) {
    cls = 0; targetOffset = QUEUE_PRIORITY_SPENDS[prioritySpend];
  }
  const guardEntitlementId = prioritySpend ? spendEntitlementId : entitlementId;
  const shiftGuard = guardEntitlementId ? { sql: `EXISTS (SELECT 1 FROM queue_entitlements
        WHERE id=? AND session_id=? AND status='issued' AND expires_at>?)`,
      binds: [guardEntitlementId, sessionId, now] } : null;
  let own = await ownRow();
  if (own && own.video_key !== videoKey
      && (own.status === "playing"
        || (own.slot_start != null && Number(own.slot_start) <= nextStart)))
    return json({ ...(await queueSnapshot(env, sessionId, now)),
      ok: false, code: "entry_committed" }, 409, QUEUE_CORS);
  const planAdvanceExisting = (entry, entries) => {
    if (entry.slot_start == null) return null;
    const idx = slots.findIndex(s => s.start === Number(entry.slot_start));
    if (idx <= 1) return null; // ya es la siguiente o suena
    const prev = slots[idx - 1];
    const pred = entries.find(e => e.slot_start != null
      && Number(e.slot_start) === prev.start && Number(e.id) !== Number(entry.id));
    if (pred && (Number(pred.priority_class) === 0 || prev.start <= nextStart))
      return null; // no se demota una pagada ni la comprometida
    return { slot: prev, pred: pred || null };
  };
  const planMoveExisting = (entry, entries) => {
    if (targetOffset === 0) {
      const adv = planAdvanceExisting(entry, entries);
      return adv ? { slot: adv.slot, pred: adv.pred, stmts: [] } : null;
    }
    if (entry.slot_start == null) return null;
    const idx = slots.findIndex(s => s.start === Number(entry.slot_start));
    if (idx < 0 || idx <= targetOffset) return null; // ya esta en el destino o mejor
    const others = entries.filter(e => Number(e.id) !== Number(entry.id));
    const plan = queuePlanTargetSlot(env, others, slots, targetOffset, nextStart, shiftGuard);
    return plan ? { slot: plan.slot, pred: null, stmts: plan.stmts } : null;
  };
  const planNewEntry = (entries) => {
    const active = entries.filter(e => e.status !== "waitlist").length;
    const waitlisted = entries.filter(e => e.status === "waitlist").length;
    if (active >= QUEUE_INTERNAL_LIMIT)
      return { waitlist: true, waitlisted, charged: false };
    if (cls === 0 && targetOffset > 0) {
      const plan = queuePlanTargetSlot(env, entries, slots, targetOffset, nextStart, shiftGuard);
      return plan ? { slot: plan.slot, stmts: plan.stmts, charged: true }
        : { waitlist: true, waitlisted, charged: false };
    }
    const freeSlot = queueChooseSlot(entries, slots, 1);
    if (!freeSlot) return { waitlist: true, waitlisted, charged: false };
    if (cls === 0 && targetOffset === 0) {
      // Adelantar un lugar desde el final FIFO gratis.
      const idx = slots.findIndex(s => s.start === freeSlot.start);
      const prev = idx > 0 ? slots[idx - 1] : null;
      const pred = prev ? entries.find(e => e.slot_start != null
        && Number(e.slot_start) === prev.start) : null;
      if (prev && prev.offset >= 1
          && (!pred || (Number(pred.priority_class) === 1 && prev.start > nextStart))) {
        const stmts = pred ? [env.DB.prepare(
          `UPDATE master_requests_v2 SET slot_start=?,slot_duration=?,updated_at=unixepoch()
           WHERE id=? AND status='waiting'${shiftGuard ? " AND " + shiftGuard.sql : ""}`)
          .bind(freeSlot.start, freeSlot.duration, pred.id,
            ...(shiftGuard ? shiftGuard.binds : []))] : [];
        return { slot: prev, stmts, charged: true };
      }
      return { slot: freeSlot, stmts: [], charged: false };
    }
    return { slot: freeSlot, stmts: [], charged: false };
  };
  // Viabilidad antes de debitar y antes de sustituir la propia: si no
  // coloca/mueve, no se debita. La propia se excluye del plan porque
  // sera sustituida solo tras un debito valido.
  const entries0 = (await queueActiveEntries(env))
    .filter(e => !own || own.video_key === videoKey || Number(e.id) !== Number(own.id));
  const existing0 = entries0.find(e => e.video_key === videoKey);
  let charged = false;
  if (prioritySpend) {
    const feasible = existing0
      ? !!planMoveExisting(existing0, entries0)
      : planNewEntry(entries0).charged;
    if (feasible) {
      const debit = await queueDebitPriority(env, request, sessionId,
        validIdem, prioritySpend, targetOffset, now);
      if (debit.error)
        return json({ ok: false, code: debit.error,
          skullBalance: debit.skullBalance != null
            ? debit.skullBalance : await queueSkullBalance(env, request) },
          debit.error === "skull_balance_insufficient" ? 402 : 503, QUEUE_CORS);
      entitlementId = debit.entitlementId;
      charged = true;
    } else {
      // No aplica el avance: entra/reclama gratis, sin debitar.
      cls = existing0 ? Number(existing0.priority_class) : 1;
      targetOffset = 0;
    }
  }
  if (own && own.video_key !== videoKey) {
    await queueReleaseOwn(env, own, base, now, "superseded", sessionId);
    own = null;
  }
  const claimStmts = (entryId) => [
    env.DB.prepare(`INSERT INTO queue_claims
      (entry_id,session_id,active,created_at,updated_at,last_seen_at)
      VALUES (?,?,1,?,?,?)
      ON CONFLICT(entry_id,session_id) DO UPDATE SET active=1,
        updated_at=excluded.updated_at,last_seen_at=excluded.last_seen_at`)
      .bind(entryId, sessionId, now, now, now),
    env.DB.prepare(`INSERT INTO queue_idempotency
      (session_id,idem_key,video_key,entitlement_id,entry_id,created_at)
      VALUES (?,?,?,?,?,?)
      ON CONFLICT(session_id,idem_key) DO UPDATE SET entry_id=excluded.entry_id`)
      .bind(sessionId, validIdem, videoKey, entitlementId, entryId, now),
  ];
  for (let attempt = 0; attempt < 2; attempt++) {
    const entries = await queueActiveEntries(env);
    const existing = entries.find(e => e.video_key === videoKey);
    if (existing) {
      // Repetida: una entrada temprana actualizada por la peticion
      // reciente. Con prioritySpend valido se mueve segun el plan;
      // sin el, no adelanta ni cambia de clase.
      const move = (prioritySpend && charged) || (entitlementId && cls === 0)
        ? planMoveExisting(existing, entries) : null;
      if ((prioritySpend && charged) && !move) {
        await queueRefundPriority(env, entitlementId, now);
        charged = false;
      }
      const oldSlot = existing.slot_start != null ? Number(existing.slot_start) : null;
      const oldClass = Number(existing.priority_class);
      const stmts = [];
      if (move) {
        stmts.push(env.DB.prepare(
          "UPDATE master_requests_v2 SET slot_start=-id WHERE id=?").bind(existing.id));
        stmts.push(...move.stmts);
        if (move.pred) stmts.push(env.DB.prepare(
          `UPDATE master_requests_v2 SET slot_start=?,slot_duration=?,updated_at=?
           WHERE id=? AND status='waiting'`)
          .bind(oldSlot, existing.slot_duration, now, move.pred.id));
        stmts.push(env.DB.prepare(`UPDATE master_requests_v2 SET
          slot_start=?,slot_duration=?,priority_class=0,target_offset=?,
          entitlement_id=?,title=CASE WHEN ?<>'' THEN ? ELSE title END,
          author=CASE WHEN ?<>'' THEN ? ELSE author END,
          thumb=CASE WHEN ?<>'' THEN ? ELSE thumb END,
          duration=?,request_count=request_count+1,last_seen_at=?,updated_at=?
          WHERE id=?`)
          .bind(move.slot.start, move.slot.duration, targetOffset, entitlementId,
            title, title, author, author, thumb, thumb,
            duration, now, now, existing.id));
        if (entitlementId) stmts.push(env.DB.prepare(
          `UPDATE queue_entitlements SET status='redeemed',redeemed_at=?,
           redeemed_entry_id=? WHERE id=? AND session_id=? AND status='issued'`)
          .bind(now, existing.id, entitlementId, sessionId));
      } else {
        stmts.push(env.DB.prepare(`UPDATE master_requests_v2 SET
          title=CASE WHEN ?<>'' THEN ? ELSE title END,
          author=CASE WHEN ?<>'' THEN ? ELSE author END,
          thumb=CASE WHEN ?<>'' THEN ? ELSE thumb END,
          duration=?,request_count=request_count+1,last_seen_at=?,updated_at=?
          WHERE id=?`)
          .bind(title, title, author, author, thumb, thumb,
            duration, now, now, existing.id));
      }
      stmts.push(...claimStmts(existing.id));
      try { await env.DB.batch(stmts); }
      catch (e) { if (attempt === 0) continue;
        if (charged) await queueRefundPriority(env, entitlementId, now);
        throw e; }
      if (move && oldSlot != null && !move.pred)
        await queueCompactClass(env, oldClass, slots, nextStart, [oldSlot]);
      const snap = await queueSnapshot(env, sessionId, now);
      const fresh = await env.DB.prepare(
        "SELECT * FROM master_requests_v2 WHERE id=?").bind(existing.id).first();
      return json({ ...snap, deduplicated: true, prioritySpend,
        priorityCharged: charged,
        skullBalance: await queueSkullBalance(env, request),
        entry: queueEntryOut(fresh, slots, await queueActiveEntries(env)) },
        200, QUEUE_CORS);
    }
    const plan = planNewEntry(entries);
    if (plan.waitlist && plan.waitlisted >= QUEUE_WAITLIST_LIMIT) {
      if (charged) await queueRefundPriority(env, entitlementId, now);
      const snap = await queueSnapshot(env, sessionId, now);
      return json({ ...snap, ok: false, code: "queue_full", prioritySpend,
        priorityCharged: false,
        skullBalance: await queueSkullBalance(env, request) }, 503, QUEUE_CORS);
    }
    if (charged && !plan.charged) {
      // Perdio el hueco entre plan y colocacion: reembolso y entra
      // gratis/lista de espera sin cobrar.
      await queueRefundPriority(env, entitlementId, now);
      charged = false; cls = 1; targetOffset = 0; entitlementId = "";
    }
    const toWaitlist = !!plan.waitlist;
    const slot = plan.slot || null;
    // Insercion + reclamo + idempotencia + redencion en UN batch D1
    // (transaccion): o entra todo o no entra nada. Los guardas en el
    // INSERT..SELECT cubren la carrera que los indices unicos no ven
    // (cupo, entitlement); el choque de slot/video revierte el batch,
    // incluido el desplazamiento de la cadena.
    const stmts = plan.stmts ? [...plan.stmts] : [];
    stmts.push(env.DB.prepare(
      `INSERT INTO master_requests_v2
       (video_key,video_id,video_source,title,author,thumb,duration,
        slot_start,slot_duration,status,priority_class,target_offset,session_id,requester_id,
        surface,idem_key,entitlement_id,created_at,updated_at,last_seen_at,request_count)
       SELECT ?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1
       WHERE NOT EXISTS (SELECT 1 FROM master_requests_v2
             WHERE video_key=? AND status IN ('waiting','playing','waitlist'))
         AND NOT EXISTS (SELECT 1 FROM queue_claims
             WHERE session_id=? AND active=1)
         AND (?=1 OR (SELECT COUNT(*) FROM master_requests_v2
             WHERE status IN ('waiting','playing'))<?)
         AND (?='' OR EXISTS (SELECT 1 FROM queue_entitlements
             WHERE id=? AND session_id=? AND status='issued' AND expires_at>?))`)
      .bind(videoKey, videoId, videoSource, title, author, thumb, duration,
        slot ? slot.start : null, slot ? slot.duration : duration,
        toWaitlist ? "waitlist" : "waiting", cls, targetOffset, sessionId,
        sessionId.startsWith("legacy:") ? sessionId.slice(7) : "",
        surface, entryIdem, entitlementId, now, now, now,
        videoKey, sessionId, toWaitlist ? 1 : 0, QUEUE_INTERNAL_LIMIT,
        entitlementId, entitlementId, sessionId, now));
    stmts.push(env.DB.prepare(
      `UPDATE master_requests_v2 SET seq=id WHERE idem_key=? AND idem_key<>''`)
      .bind(entryIdem));
    stmts.push(env.DB.prepare(
      `INSERT INTO queue_claims
       (entry_id,session_id,active,created_at,updated_at,last_seen_at)
       SELECT id,?,1,?,?,? FROM master_requests_v2 WHERE idem_key=? AND idem_key<>''`)
      .bind(sessionId, now, now, now, entryIdem));
    stmts.push(env.DB.prepare(
      `INSERT INTO queue_idempotency
       (session_id,idem_key,video_key,entitlement_id,entry_id,created_at)
       SELECT ?,?,?,?,id,? FROM master_requests_v2 WHERE idem_key=?
       ON CONFLICT(session_id,idem_key) DO UPDATE SET entry_id=excluded.entry_id`)
      .bind(sessionId, validIdem, videoKey, entitlementId, now, entryIdem));
    if (entitlementId && !toWaitlist) stmts.push(env.DB.prepare(
      `UPDATE queue_entitlements SET status='redeemed',redeemed_at=?,
       redeemed_entry_id=(SELECT id FROM master_requests_v2 WHERE idem_key=?)
       WHERE id=? AND session_id=? AND status='issued' AND expires_at>?
         AND EXISTS (SELECT 1 FROM master_requests_v2 WHERE idem_key=?)`)
      .bind(now, entryIdem, entitlementId, sessionId, now, entryIdem));
    let results;
    try { results = await env.DB.batch(stmts); }
    catch (e) { if (attempt === 0) continue;
      if (charged) await queueRefundPriority(env, entitlementId, now);
      throw e; }
    const inserted = results[plan.stmts ? plan.stmts.length : 0];
    if (!inserted || !inserted.meta || inserted.meta.changes < 1) {
      if (attempt === 0) continue;
      if (charged) await queueRefundPriority(env, entitlementId, now);
      const snap = await queueSnapshot(env, sessionId, now);
      return json({ ...snap, ok: false, code: "queue_race", retryable: true,
        prioritySpend, priorityCharged: false,
        skullBalance: await queueSkullBalance(env, request) }, 409, QUEUE_CORS);
    }
    const entry = await env.DB.prepare(
      "SELECT * FROM master_requests_v2 WHERE idem_key=?").bind(entryIdem).first();
    const snap = await queueSnapshot(env, sessionId, now);
    return json({ ...snap, deduplicated: false, waitlisted: toWaitlist,
      prioritySpend, priorityCharged: charged,
      skullBalance: await queueSkullBalance(env, request),
      entry: queueEntryOut(entry, slots, await queueActiveEntries(env)) },
      200, QUEUE_CORS);
  }
  if (charged) await queueRefundPriority(env, entitlementId, now);
  return json({ ok: false, code: "queue_race", retryable: true,
    prioritySpend, priorityCharged: false,
    skullBalance: await queueSkullBalance(env, request) }, 409, QUEUE_CORS);
}


/* oleada5cv auditoria de duraciones: comparacion anonima agregada.
   Solo conteos por video (esperada vs oficial). Nunca IP, nunca
   user-agent, nunca huella digital, nunca contexto social o
   economico, nunca identidad del visitante. Consentimiento claro
   en el cliente antes de enviar. */
async function handleDurationAudit(request, env, method) {
  if (method === "GET") {
    if (!env.DB) return json({ ok: true, stored: false, mismatches: [], totals: { checked: 0, matched: 0, reports: 0 } }, 200, { "cache-control": "no-store", ...VISITS_CORS });
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS duration_audit_agg (video_id TEXT NOT NULL, expected_sec INTEGER NOT NULL, official_sec INTEGER NOT NULL, reports INTEGER NOT NULL DEFAULT 0, last_seen TEXT NOT NULL DEFAULT (datetime('now')), PRIMARY KEY (video_id, expected_sec, official_sec))").run();
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS duration_audit_totals (id INTEGER PRIMARY KEY CHECK (id=1), checked INTEGER NOT NULL DEFAULT 0, matched INTEGER NOT NULL DEFAULT 0, reports INTEGER NOT NULL DEFAULT 0)").run();
    const rows = (await env.DB.prepare("SELECT video_id, expected_sec, official_sec, reports FROM duration_audit_agg ORDER BY reports DESC LIMIT 200").all()).results || [];
    const t = await env.DB.prepare("SELECT checked, matched, reports FROM duration_audit_totals WHERE id=1").first();
    return json({ ok: true, stored: true,
      mismatches: rows.map(r => ({ id: r.video_id, expected: r.expected_sec, official: r.official_sec, reports: r.reports })),
      totals: t || { checked: 0, matched: 0, reports: 0 },
      policy: { anonymousAggregate: true, noFingerprint: true, noSocialEconomicContext: true, noVideoStorage: true } },
      200, { "cache-control": "no-store", ...VISITS_CORS });
  }
  if (method !== "POST") return error("Metodo no valido.", 405);
  let body; try { body = await request.json(); } catch { return error("JSON no valido."); }
  const checked = Math.max(0, Math.min(500, parseInt(body && body.checked, 10) || 0));
  const matched = Math.max(0, Math.min(checked, parseInt(body && body.matched, 10) || 0));
  const list = Array.isArray(body && body.mismatched) ? body.mismatched.slice(0, 100) : [];
  const clean = [];
  for (const m of list) {
    const id = String((m && m.id) || "");
    const expected = parseInt(m && m.expected, 10), official = parseInt(m && m.official, 10);
    if (!VIDEO_ID_RE.test(id)) continue;
    if (!(expected > 0 && expected < 86400 && official > 0 && official < 86400)) continue;
    if (Math.abs(expected - official) <= 1) continue;
    clean.push({ id, expected, official });
  }
  if (!env.DB) return json({ ok: true, stored: false, checked, matched, mismatched: clean.length }, 200, VISITS_CORS);
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS duration_audit_agg (video_id TEXT NOT NULL, expected_sec INTEGER NOT NULL, official_sec INTEGER NOT NULL, reports INTEGER NOT NULL DEFAULT 0, last_seen TEXT NOT NULL DEFAULT (datetime('now')), PRIMARY KEY (video_id, expected_sec, official_sec))").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS duration_audit_totals (id INTEGER PRIMARY KEY CHECK (id=1), checked INTEGER NOT NULL DEFAULT 0, matched INTEGER NOT NULL DEFAULT 0, reports INTEGER NOT NULL DEFAULT 0)").run();
  const stmts = [env.DB.prepare("INSERT INTO duration_audit_totals (id, checked, matched, reports) VALUES (1, ?, ?, 1) ON CONFLICT(id) DO UPDATE SET checked=checked+excluded.checked, matched=matched+excluded.matched, reports=reports+1").bind(checked, matched)];
  for (const m of clean) stmts.push(env.DB.prepare("INSERT INTO duration_audit_agg (video_id, expected_sec, official_sec, reports) VALUES (?, ?, ?, 1) ON CONFLICT(video_id, expected_sec, official_sec) DO UPDATE SET reports=reports+1, last_seen=datetime('now')").bind(m.id, m.expected, m.official));
  await env.DB.batch(stmts);
  return json({ ok: true, stored: true, checked, matched, mismatched: clean.length }, 200, VISITS_CORS);
}

async function handleApi(request, env, url, ctx) {
  if(!env.SESSION_SECRET&&env.DB){try{await env.DB.prepare("CREATE TABLE IF NOT EXISTS app_secrets (k TEXT PRIMARY KEY,v TEXT NOT NULL)").run();let r=await env.DB.prepare("SELECT v FROM app_secrets WHERE k='session'").first();if(!r){const v=[...crypto.getRandomValues(new Uint8Array(32))].map(x=>x.toString(16).padStart(2,"0")).join("");await env.DB.prepare("INSERT OR IGNORE INTO app_secrets (k,v) VALUES ('session',?)").bind(v).run();r=await env.DB.prepare("SELECT v FROM app_secrets WHERE k='session'").first()}if(r)env={...env,SESSION_SECRET:r.v}}catch(e){}}
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const method = request.method.toUpperCase();
  if ((path === "/api/visits" || path === "/api/counter" || path === "/api/events") && (method === "GET" || method === "POST" || method === "OPTIONS"))
    return handleCounterEvent(request, env, method);
  if (path === "/api/health" && method === "GET") return json({ ok: true, version: "oleada5dj", api: true }, 200, { "cache-control": "no-store", ...VISITS_CORS });
  if (path === "/api/audit/durations" && (method === "GET" || method === "POST")) return handleDurationAudit(request, env, method);
  if (path === "/api/time" && method === "GET") { const t = Date.now(); return json({ ok: true, serverRecvMs: t, serverSendMs: Date.now(), serverNowMs: t, master: masterClock(t) }, 200, { "cache-control": "no-store", ...VISITS_CORS }); }
  if (path === "/api/live" && method === "GET") return handleLive(env);
  if (path === "/api/history" && method === "GET") return handleHistory(env, url);
  if (path === "/api/tracks" && method === "GET") return handlePublicTracks(env);
  if ((path === "/api/queue" || path === "/api/queue/advance") &&
      ["GET", "POST", "DELETE", "OPTIONS"].includes(method))
    return handleQueue(request, env, url, method);
  await ensureDatabase(env);
  if (path === "/api/resolve-video" && method === "POST") return handleResolveVideo(request);
  if (path === "/api/app-analytics" && (method === "POST" || method === "OPTIONS"))
    return handleAppAnalytics(request, env, method);
  if (path === "/api/marketing-events" && (method === "GET" || method === "POST" || method === "OPTIONS"))
    return handleMarketingEvents(request, env, method);
  if ((path === "/api/visits" || path === "/api/counter" || path === "/api/events") && (method === "GET" || method === "POST" || method === "OPTIONS"))
    return handleCounterEvent(request, env, method);
  if ((path === "/api/queue" || path === "/api/queue/advance") &&
      ["GET", "POST", "DELETE", "OPTIONS"].includes(method))
    return handleQueue(request, env, url, method);
  if (path === "/api/tracks" && method === "GET") return handlePublicTracks(env);
  if (path === "/api/live" && method === "GET") return handleLive(env);
  if (path === "/api/skulls" && (method === "GET" || method === "POST")) return handleSkulls(request, env, method);
  if (path === "/api/ratings" && (method === "GET" || method === "POST")) return handleRatings(request, env, method, url);
  if (path === "/api/comments" && (method === "GET" || method === "POST")) return handleComments(request, env, method, url, ctx);
  if (path === "/api/origin" && method === "POST") return handleOrigin(request, env);
  if (path === "/api/payments/mercadopago/webhook" && method === "POST") return mpWebhook(request, env, url);
  if (path === "/api/payments/stripe/webhook" && method === "POST") return stripeWebhook(request, env);
  if (path.startsWith("/api/user/")) return handleUser(request, env, method, path);
  if (path.startsWith("/api/chat/")) return handleChat(request, env, method, path, url);
  if (path === "/api/admin/login" && method === "POST") return handleLogin(request, env);
  if (path === "/api/admin/logout" && method === "POST")
    return json({ ok: true }, 200, { "set-cookie": `${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0` });
  if (path.startsWith("/api/admin/")) {
    if (!env.DB) return error("Base de datos no enlazada todavía.", 503);
    if (!(await isAuthenticated(request, env))) return error("Sesión no válida. Inicia sesión en el panel.", 401);
    if (path === "/api/admin/me" && method === "GET") return json({ ok: true, admin: true });
    if (path === "/api/admin/skull-orders" && method === "GET") return adminSkullOrders(env);
    if (path === "/api/admin/skull-value" && method === "GET") return adminSkullValue(env);
    const redemptionUse = path.match(/^\/api\/admin\/skull-redemptions\/(VAL-[A-Z2-9]{6})\/use$/);
    if (redemptionUse && method === "POST") return adminUseRedemption(env, redemptionUse[1]);
    if (path === "/api/admin/comments" && method === "GET") return adminComments(env);
    if (path === "/api/admin/chat-reports" && method === "GET") return agzcAdminReports(env);
    if (path === "/api/admin/chat-learning" && (method === "GET" || method === "POST")) return agzcAdminLearning(request, env, method);
    if (path === "/api/admin/chat-moderation" && method === "GET") return agzcAdminModeration(env);
    if (path === "/api/admin/origins" && method === "GET") return adminOrigins(env);
    if (path === "/api/admin/app-analytics" && method === "GET") return adminAppAnalytics(env, url);
    const commentDecision = path.match(/^\/api\/admin\/comments\/(\d+)\/(hide|show|delete)$/);
    if (commentDecision && method === "POST") return adminDecideComment(env, parseInt(commentDecision[1], 10), commentDecision[2]);
    const skullDecision = path.match(/^\/api\/admin\/skull-orders\/(CAL-[A-Z2-9]{6})\/(approve|reject)$/);
    if (skullDecision && method === "POST") return adminDecideSkullOrder(env, skullDecision[1], skullDecision[2]);
    if (path === "/api/admin/tracks" && method === "GET") return adminList(env);
    if (path === "/api/admin/tracks" && method === "POST") return adminCreate(request, env);
    const move = path.match(/^\/api\/admin\/tracks\/([A-Za-z0-9_-]{11})\/move$/);
    if (move && method === "POST") return adminMove(request, env, move[1]);
    const one = path.match(/^\/api\/admin\/tracks\/([A-Za-z0-9_-]{11})$/);
    if (one && method === "PATCH") return adminUpdate(request, env, one[1]);
    if (one && method === "DELETE") return adminDelete(env, one[1]);
    return error("Ruta no encontrada.", 404);
  }
  return error("Ruta no encontrada.", 404);
}


const RADIO_ASSET_PATHS = new Set(["/sitemap.xml","/sitemap-index.xml","/robots.txt","/llms.txt","/paquetes-para-artistas","/paquetes-para-artistas.html","/promocionar-mi-cancion","/marketing-musical-para-artistas","/temas-y-generos-agrez-draca","/musica-oscura-sagrada-y-oculta","/keyword-router-agrez-draca.json","/keywords-agrez-draca.json","/keywords-agrez-draca.txt","/manifest.webmanifest","/sw.js","/compartir-radio","/compartir-radio.html","/la-gran-promesa-agrez-draca","/la-gran-promesa-agrez-draca.html","/gran-promesa-agrez-draca.txt","/entidad-completa-agrez-draca.jsonld","/huella-digital-agrez-draca.txt","/sitemap-internacional.xml","/assets/qr-radio-agrez-draca.png","/assets/promo-radio-qr.jpg"]);
function kwNorm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ").trim()}
function kwExact(s){return String(s||"").toLowerCase().replace(/\s+/g," ").trim()}
async function handleKeywordSearch(request, env, url) {
  let landing = null;
  try {
    const r = await env.ASSETS.fetch(new Request(new URL("/keyword-router-agrez-draca.json", url), request));
    if (r.ok) {
      const data = await r.json();
      const q = url.searchParams.get("q") || "";
      const hit = (data.routes && (data.routes[kwExact(q)] || data.routes[kwNorm(q)])) || null;
      if (hit && hit.landing) landing = hit.landing;
    }
  } catch (e) {}
  const target = !landing ? "https://radio.agrezdraca.dpdns.org/"
    : landing.startsWith("/") ? "https://agrezdraca.dpdns.org" + landing : landing;
  return Response.redirect(target, 302);
}
async function handleOfflineAudio(env, url) {
  const key = decodeURIComponent(url.pathname.replace(/^\/offline\/audio\//, ""));
  if (!/^[a-z0-9._-]+\.mp3$/i.test(key)) return error("Ruta no encontrada.", 404);
  const bucket = env.OFFLINE_R2 || env.OFFLINE || null;
  if (!bucket) return json({ok:false,error:"Audio offline pendiente de R2",file:key,manifest:"/offline/offline-manifest.json"},503);
  const obj = await bucket.get("offline/audio/" + key) || await bucket.get(key);
  if (!obj) return error("Ruta no encontrada.", 404);
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set("content-type","audio/mpeg");
  headers.set("accept-ranges","bytes");
  headers.set("cache-control","public, max-age=31536000, immutable");
  return new Response(obj.body, {headers});
}


// oleada5bl: 507 localized pages consolidated for Cloudflare dashboard
// file-count limits. Bytes and URLs are preserved exactly.
const LOCALIZED_MANIFEST = {"/en/books-books-on-guttural-technique-and-vocal-art.html":[0,15286],"/en/business-for-businesses-and-brands.html":[15286,14839],"/en/classes-extreme-vocal-and-guttural-singing-classes.html":[30125,15675],"/en/faq-frequently-asked-questions.html":[45800,14198],"/en/genres-genres-on-the-radio.html":[59998,14540],"/en/marketing-online-marketing-consulting-for-artists-and-brands.html":[74538,16699],"/en/merch-official-agrez-draca-merch.html":[91237,14615],"/en/packages-radio-promotion-packages.html":[105852,14933],"/en/promote-promote-your-music-on-radio-agrez-draca.html":[120785,15744],"/en/radio-radio-agrez-draca-metal-and-deathcore-24-7.html":[136529,16337],"/en/services-services.html":[152866,13848],"/en/share-share-radio-agrez-draca.html":[166714,14777],"/en/who-who-is-agrez-draca.html":[181491,14039],"/pt/books-livros-sobre-tecnica-gutural-e-arte-vocal.html":[195530,15358],"/pt/business-para-empresas-e-marcas.html":[210888,14852],"/pt/classes-aulas-de-vocal-extremo-e-canto-gutural.html":[225740,15672],"/pt/faq-perguntas-frequentes.html":[241412,14163],"/pt/genres-generos-na-radio.html":[255575,14575],"/pt/marketing-consultoria-de-marketing-online-para-artistas-e-marcas.html":[270150,16824],"/pt/merch-merch-oficial-agrez-draca.html":[286974,14660],"/pt/packages-pacotes-de-divulgacao-na-radio.html":[301634,15123],"/pt/promote-divulgue-sua-musica-na-radio-agrez-draca.html":[316757,15843],"/pt/radio-radio-agrez-draca-metal-e-deathcore-24-7.html":[332600,16377],"/pt/services-servicos.html":[348977,13920],"/pt/share-compartilhe-a-radio-agrez-draca.html":[362897,14977],"/pt/who-quem-e-agrez-draca.html":[377874,14111],"/de/books-bucher-uber-gutturale-technik-und-gesangskunst.html":[391985,15543],"/de/business-fur-unternehmen-und-marken.html":[407528,15021],"/de/classes-kurse-fur-extremgesang-und-gutturale-vocals.html":[422549,15857],"/de/faq-haufige-fragen.html":[438406,14172],"/de/genres-genres-im-radio.html":[452578,14631],"/de/marketing-online-marketingberatung-fur-kunstler-und-marken.html":[467209,16844],"/de/merch-offizielles-agrez-draca-merch.html":[484053,14818],"/de/packages-radio-promotionpakete.html":[498871,15040],"/de/promote-bewirb-deine-musik-auf-radio-agrez-draca.html":[513911,15915],"/de/radio-radio-agrez-draca-metal-und-deathcore-rund-um-die-uhr.html":[529826,16668],"/de/services-leistungen.html":[546494,14035],"/de/share-radio-agrez-draca-teilen.html":[560529,14948],"/de/who-wer-ist-agrez-draca.html":[575477,14210],"/fr/books-livres-sur-la-technique-gutturale-et-l-art-vocal.html":[589687,15698],"/fr/business-pour-les-entreprises-et-les-marques.html":[605385,15259],"/fr/classes-cours-de-chant-extreme-et-guttural.html":[620644,15818],"/fr/faq-questions-frequentes.html":[636462,14373],"/fr/genres-genres-a-la-radio.html":[650835,14779],"/fr/marketing-conseil-en-marketing-en-ligne-pour-artistes-et-marques.html":[665614,17023],"/fr/merch-merch-officiel-agrez-draca.html":[682637,14875],"/fr/packages-formules-de-promotion-radio.html":[697512,15241],"/fr/promote-faites-la-promotion-de-votre-musique-sur-radio-agrez-draca.html":[712753,16308],"/fr/radio-radio-agrez-draca-metal-et-deathcore-24-h-24-7-j-7.html":[729061,16747],"/fr/services-services.html":[745808,14108],"/fr/share-partager-radio-agrez-draca.html":[759916,15085],"/fr/who-qui-est-agrez-draca.html":[775001,14326],"/it/books-libri-sulla-tecnica-gutturale-e-l-arte-vocale.html":[789327,15444],"/it/business-per-aziende-e-brand.html":[804771,14797],"/it/classes-lezioni-di-canto-estremo-e-gutturale.html":[819568,15633],"/it/faq-domande-frequenti.html":[835201,14108],"/it/genres-generi-in-radio.html":[849309,14530],"/it/marketing-consulenza-di-marketing-online-per-artisti-e-brand.html":[863839,16753],"/it/merch-merch-ufficiale-agrez-draca.html":[880592,14685],"/it/packages-pacchetti-di-promozione-radiofonica.html":[895277,15163],"/it/promote-promuovi-la-tua-musica-su-radio-agrez-draca.html":[910440,15862],"/it/radio-radio-agrez-draca-metal-e-deathcore-24-7.html":[926302,16359],"/it/services-servizi.html":[942661,13886],"/it/share-condividi-radio-agrez-draca.html":[956547,14895],"/it/who-chi-e-agrez-draca.html":[971442,14088],"/nl/books-boeken-over-gutturale-techniek-en-vocale-kunst.html":[985530,15328],"/nl/business-voor-bedrijven-en-merken.html":[1000858,14785],"/nl/classes-lessen-extreme-zang-en-gutturale-vocalen.html":[1015643,15605],"/nl/faq-veelgestelde-vragen.html":[1031248,14048],"/nl/genres-genres-op-de-radio.html":[1045296,14486],"/nl/marketing-online-marketingadvies-voor-artiesten-en-merken.html":[1059782,16613],"/nl/merch-officiele-agrez-draca-merch.html":[1076395,14604],"/nl/packages-radiopromotiepakketten.html":[1090999,14863],"/nl/promote-promoot-je-muziek-op-radio-agrez-draca.html":[1105862,15690],"/nl/radio-radio-agrez-draca-metal-en-deathcore-24-7.html":[1121552,16283],"/nl/services-diensten.html":[1137835,13810],"/nl/share-deel-radio-agrez-draca.html":[1151645,14723],"/nl/who-wie-is-agrez-draca.html":[1166368,14001],"/pl/books-ksiazki-o-technice-gardowej-i-sztuce-wokalnej.html":[1180369,15406],"/pl/business-dla-firm-i-marek.html":[1195775,14707],"/pl/classes-lekcje-wokalu-ekstremalnego-i-spiewu-gardowego.html":[1210482,15784],"/pl/faq-najczestsze-pytania.html":[1226266,14109],"/pl/genres-gatunki-w-radiu.html":[1240375,14488],"/pl/marketing-doradztwo-marketingu-internetowego-dla-artystow-i-marek.html":[1254863,16802],"/pl/merch-oficjalny-merch-agrez-draca.html":[1271665,14643],"/pl/packages-pakiety-promocji-radiowej.html":[1286308,14961],"/pl/promote-promuj-swoja-muzyke-w-radiu-agrez-draca.html":[1301269,15778],"/pl/radio-radio-agrez-draca-metal-i-deathcore-24-7.html":[1317047,16317],"/pl/services-usugi.html":[1333364,13834],"/pl/share-udostepnij-radio-agrez-draca.html":[1347198,14880],"/pl/who-kim-jest-agrez-draca.html":[1362078,14083],"/fi/books-kirjoja-gutturaalitekniikasta-ja-laulutaiteesta.html":[1376161,15408],"/fi/business-yrityksille-ja-brandeille.html":[1391569,14876],"/fi/classes-aarilaulun-ja-gutturaalilaulun-oppitunnit.html":[1406445,15707],"/fi/faq-usein-kysytyt-kysymykset.html":[1422152,14192],"/fi/genres-radion-genret.html":[1436344,14470],"/fi/marketing-verkkomarkkinointineuvontaa-artisteille-ja-brandeille.html":[1450814,16784],"/fi/merch-virallinen-agrez-draca-merch.html":[1467598,14684],"/fi/packages-radiomainospaketit.html":[1482282,14863],"/fi/promote-mainosta-musiikkiasi-radio-agrez-dracassa.html":[1497145,15802],"/fi/radio-radio-agrez-draca-metalia-ja-deathcorea-24-7.html":[1512947,16395],"/fi/services-palvelut.html":[1529342,13874],"/fi/share-jaa-radio-agrez-draca.html":[1543216,14771],"/fi/who-kuka-on-agrez-draca.html":[1557987,14081],"/sv/books-bocker-om-guttural-teknik-och-sangkonst.html":[1572068,15352],"/sv/business-for-foretag-och-varumarken.html":[1587420,14964],"/sv/classes-lektioner-i-extrem-sang-och-guttural-sang.html":[1602384,15757],"/sv/faq-vanliga-fragor.html":[1618141,14093],"/sv/genres-genrer-i-radion.html":[1632234,14552],"/sv/marketing-radgivning-inom-onlinemarknadsforing-for-artister-och-varumarken.html":[1646786,17043],"/sv/merch-officiell-agrez-draca-merch.html":[1663829,14707],"/sv/packages-paket-for-radiomarknadsforing.html":[1678536,15111],"/sv/promote-marknadsfor-din-musik-pa-radio-agrez-draca.html":[1693647,15890],"/sv/radio-radio-agrez-draca-metal-och-deathcore-dygnet-runt.html":[1709537,16525],"/sv/services-tjanster.html":[1726062,13935],"/sv/share-dela-radio-agrez-draca.html":[1739997,14837],"/sv/who-vem-ar-agrez-draca.html":[1754834,14126],"/no/books-bker-om-guttural-teknikk-og-sangkunst.html":[1768960,15286],"/no/business-for-bedrifter-og-merkevarer.html":[1784246,14913],"/no/classes-timer-i-ekstrem-sang-og-guttural-sang.html":[1799159,15637],"/no/faq-ofte-stilte-sprsmal.html":[1814796,14161],"/no/genres-sjangre-pa-radioen.html":[1828957,14577],"/no/marketing-radgivning-om-nettmarkedsfring-for-artister-og-merkevarer.html":[1843534,16886],"/no/merch-offisiell-agrez-draca-merch.html":[1860420,14673],"/no/packages-pakker-for-radiomarkedsfring.html":[1875093,15061],"/no/promote-markedsfr-musikken-din-pa-radio-agrez-draca.html":[1890154,15883],"/no/radio-radio-agrez-draca-metal-og-deathcore-dgnet-rundt.html":[1906037,16497],"/no/services-tjenester.html":[1922534,13906],"/no/share-del-radio-agrez-draca.html":[1936440,14787],"/no/who-hvem-er-agrez-draca.html":[1951227,14097],"/ja/books-agrez-draca.html":[1965324,16242],"/ja/business-agrez-draca.html":[1981566,15985],"/ja/classes-agrez-draca.html":[1997551,17011],"/ja/faq-agrez-draca.html":[2014562,15229],"/ja/genres-agrez-draca.html":[2029791,15848],"/ja/marketing-agrez-draca.html":[2045639,17874],"/ja/merch-agrez-draca.html":[2063513,15613],"/ja/packages-agrez-draca.html":[2079126,16128],"/ja/promote-agrez-draca.html":[2095254,16864],"/ja/radio-24.html":[2112118,17661],"/ja/services-agrez-draca.html":[2129779,15101],"/ja/share-agrez-draca.html":[2144880,16252],"/ja/who-agrez-draca.html":[2161132,15352],"/da/books-bger-af-agrez-draca.html":[2176484,15516],"/da/business-til-virksomheder-og-brands.html":[2192000,15415],"/da/classes-undervisning-i-growl-og-ekstrem-vokal.html":[2207415,16155],"/da/faq-ofte-stillede-sprgsmal.html":[2223570,14727],"/da/genres-genrer-pa-radioen.html":[2238297,15079],"/da/marketing-online-marketingradgivning-til-kunstnere.html":[2253376,17110],"/da/merch-officielt-merchandise.html":[2270486,15095],"/da/packages-pakker-med-radioeksponering.html":[2285581,15541],"/da/promote-promover-din-musik-i-radioen.html":[2301122,16139],"/da/radio-radio-agrez-draca-metal-og-deathcore-dgnet-rundt.html":[2317261,17048],"/da/services-tjenester.html":[2334309,14424],"/da/share-del-radio-agrez-draca.html":[2348733,15305],"/da/who-hvem-er-agrez-draca.html":[2364038,14615],"/is/books-bkur-eftir-agrez-draca.html":[2378653,15736],"/is/business-fyrir-fyrirtki-og-vorumerki.html":[2394389,15636],"/is/classes-kennsla-i-growli-og-ofgakenndum-song.html":[2410025,16344],"/is/faq-algengar-spurningar.html":[2426369,14818],"/is/genres-tonlistarstefnur-i-utvarpinu.html":[2441187,15449],"/is/marketing-ragjof-um-netmarkassetningu-fyrir-listamenn.html":[2456636,17385],"/is/merch-opinber-varningur.html":[2474021,15203],"/is/packages-pakkar-fyrir-utvarpskynningu.html":[2489224,15740],"/is/promote-kynntu-tonlist-ina-i-utvarpinu.html":[2504964,16398],"/is/radio-radio-agrez-draca-metal-og-deathcore-allan-solarhringinn.html":[2521362,17337],"/is/services-jonusta.html":[2538699,14597],"/is/share-deildu-radio-agrez-draca.html":[2553296,15525],"/is/who-hver-er-agrez-draca.html":[2568821,14787],"/cs/books-knihy-agreze-draca.html":[2583608,15424],"/cs/business-pro-firmy-a-znacky.html":[2599032,15244],"/cs/classes-lekce-growlu-a-extremniho-vokalu.html":[2614276,16054],"/cs/faq-caste-dotazy.html":[2630330,14502],"/cs/genres-zanry-ktere-v-radiu-uslysite.html":[2644832,15267],"/cs/marketing-online-marketingove-poradenstvi-pro-umelce.html":[2660099,17110],"/cs/merch-oficialni-merch.html":[2677209,14967],"/cs/packages-balicky-radiove-propagace.html":[2692176,15499],"/cs/promote-propagujte-svou-hudbu-v-radiu.html":[2707675,16101],"/cs/radio-radio-agrez-draca-metal-a-deathcore-24-7.html":[2723776,16844],"/cs/services-sluzby.html":[2740620,14333],"/cs/share-sdilejte-radio-agrez-draca.html":[2754953,15342],"/cs/who-kdo-je-agrez-draca.html":[2770295,14545],"/sk/books-knihy-agreza-draca.html":[2784840,15463],"/sk/business-pre-firmy-a-znacky.html":[2800303,15283],"/sk/classes-lekcie-growlu-a-extremneho-vokalu.html":[2815586,16098],"/sk/faq-caste-otazky.html":[2831684,14552],"/sk/genres-zanre-ktore-v-radiu-zazneju.html":[2846236,15279],"/sk/marketing-online-marketingove-poradenstvo-pre-umelcov.html":[2861515,17143],"/sk/merch-oficialny-merch.html":[2878658,14995],"/sk/packages-balicky-radiovej-propagacie.html":[2893653,15570],"/sk/promote-propagujte-svoju-hudbu-v-radiu.html":[2909223,16156],"/sk/radio-radio-agrez-draca-metal-a-deathcore-24-7.html":[2925379,16883],"/sk/services-sluzby.html":[2942262,14372],"/sk/share-zdielajte-radio-agrez-draca.html":[2956634,15397],"/sk/who-kto-je-agrez-draca.html":[2972031,14584],"/hu/books-agrez-draca-konyvei.html":[2986615,15791],"/hu/business-cegeknek-es-markaknak.html":[3002406,15665],"/hu/classes-growl-es-extremvokal-orak.html":[3018071,16315],"/hu/faq-gyakori-kerdesek.html":[3034386,14906],"/hu/genres-a-radioban-hallhato-mufajok.html":[3049292,15558],"/hu/marketing-online-marketingtanacsadas-muveszeknek.html":[3064850,17397],"/hu/merch-hivatalos-merch.html":[3082247,15285],"/hu/packages-radios-megjelenesi-csomagok.html":[3097532,15860],"/hu/promote-nepszerusitsd-a-zenedet-a-radioban.html":[3113392,16576],"/hu/radio-radio-agrez-draca-metal-es-deathcore-ejjel-nappal.html":[3129968,17350],"/hu/services-szolgaltatasok.html":[3147318,14812],"/hu/share-oszd-meg-a-radio-agrez-dracat.html":[3162130,15730],"/hu/who-ki-az-agrez-draca.html":[3177860,14869],"/ro/books-cartile-lui-agrez-draca.html":[3192729,15768],"/ro/business-pentru-companii-si-branduri.html":[3208497,15630],"/ro/classes-lectii-de-growl-si-voce-extrema.html":[3224127,16280],"/ro/faq-intrebari-frecvente.html":[3240407,14856],"/ro/genres-genurile-difuzate-la-radio.html":[3255263,15400],"/ro/marketing-consultanta-de-marketing-online-pentru-artisti.html":[3270663,17416],"/ro/merch-merch-oficial.html":[3288079,15155],"/ro/packages-pachete-de-expunere-la-radio.html":[3303234,15745],"/ro/promote-promoveaza-ti-muzica-la-radio.html":[3318979,16354],"/ro/radio-radio-agrez-draca-metal-si-deathcore-24-7.html":[3335333,17113],"/ro/services-servicii.html":[3352446,14596],"/ro/share-distribuie-radio-agrez-draca.html":[3367042,15605],"/ro/who-cine-este-agrez-draca.html":[3382647,14835],"/bg/books-agrez-draca.html":[3397482,16888],"/bg/business-agrez-draca.html":[3414370,16741],"/bg/classes-agrez-draca.html":[3431111,17591],"/bg/faq-agrez-draca.html":[3448702,16161],"/bg/genres-agrez-draca.html":[3464863,16846],"/bg/marketing-agrez-draca.html":[3481709,18696],"/bg/merch-agrez-draca.html":[3500405,16413],"/bg/packages-agrez-draca.html":[3516818,16972],"/bg/promote-agrez-draca.html":[3533790,17785],"/bg/radio-radio-agrez-draca-24-7.html":[3551575,18209],"/bg/services-agrez-draca.html":[3569784,15769],"/bg/share-radio-agrez-draca.html":[3585553,16708],"/bg/who-agrez-draca.html":[3602261,15899],"/hr/books-knjige-agreza-drace.html":[3618160,15375],"/hr/business-za-tvrtke-i-brendove.html":[3633535,15200],"/hr/classes-satovi-growla-i-ekstremnog-vokala.html":[3648735,15972],"/hr/faq-cesta-pitanja.html":[3664707,14442],"/hr/genres-zanrovi-koji-se-emitiraju-na-radiju.html":[3679149,15248],"/hr/marketing-savjetovanje-o-internetskom-marketingu-za-umjetnike.html":[3694397,17156],"/hr/merch-sluzbeni-merch.html":[3711553,14875],"/hr/packages-paketi-radijske-promocije.html":[3726428,15390],"/hr/promote-promoviraj-svoju-glazbu-na-radiju.html":[3741818,16089],"/hr/radio-radio-agrez-draca-metal-i-deathcore-24-7.html":[3757907,16779],"/hr/services-usluge.html":[3774686,14257],"/hr/share-podijeli-radio-agrez-draca.html":[3788943,15266],"/hr/who-tko-je-agrez-draca.html":[3804209,14480],"/sr/books-knjige-agreza-drace.html":[3818689,15337],"/sr/business-za-firme-i-brendove.html":[3834026,15146],"/sr/classes-casovi-growla-i-ekstremnog-vokala.html":[3849172,15945],"/sr/faq-cesta-pitanja.html":[3865117,14404],"/sr/genres-zanrovi-koji-se-emituju-na-radiju.html":[3879521,15178],"/sr/marketing-savetovanje-o-internet-marketingu-za-umetnike.html":[3894699,17022],"/sr/merch-zvanicni-merch.html":[3911721,14837],"/sr/packages-paketi-radijske-promocije.html":[3926558,15352],"/sr/promote-promovisi-svoju-muziku-na-radiju.html":[3941910,16046],"/sr/radio-radio-agrez-draca-metal-i-deathcore-24-7.html":[3957956,16741],"/sr/services-usluge.html":[3974697,14219],"/sr/share-podeli-radio-agrez-draca.html":[3988916,15196],"/sr/who-ko-je-agrez-draca.html":[4004112,14426],"/sl/books-knjige-o-tehniki-ekstremnega-petja.html":[4018538,15964],"/sl/business-za-podjetja-in-blagovne-znamke.html":[4034502,15709],"/sl/classes-tecaji-guturalnega-petja-in-ekstremnega-vokala.html":[4050211,16540],"/sl/faq-pogosta-vprasanja.html":[4066751,14855],"/sl/genres-zvrsti-ki-se-predvajajo-na-radiu.html":[4081606,15549],"/sl/marketing-spletno-marketinsko-svetovanje-za-glasbenike.html":[4097155,17404],"/sl/merch-uradni-merch-agrez-draca.html":[4114559,15373],"/sl/packages-paketi-radijske-izpostavljenosti.html":[4129932,15851],"/sl/promote-promovirajte-svojo-glasbo-na-radiu.html":[4145783,16454],"/sl/radio-radio-agrez-draca-metal-in-deathcore-24-7-v-zivo.html":[4162237,17267],"/sl/services-storitve-agrez-draca.html":[4179504,14830],"/sl/share-delite-radio-agrez-draca.html":[4194334,15583],"/sl/who-kdo-je-agrez-draca.html":[4209917,14829],"/el/books-agrez-draca.html":[4224746,17964],"/el/business-brands.html":[4242710,17495],"/el/classes-growl.html":[4260205,18252],"/el/faq-agrez-draca.html":[4278457,16709],"/el/genres-agrez-draca.html":[4295166,17504],"/el/marketing-online-marketing.html":[4312670,19313],"/el/merch-merch-agrez-draca.html":[4331983,17167],"/el/packages-agrez-draca.html":[4349150,17729],"/el/promote-agrez-draca.html":[4366879,18487],"/el/radio-radio-agrez-draca-metal-deathcore-24-7.html":[4385366,19079],"/el/services-agrez-draca.html":[4404445,16636],"/el/share-radio-agrez-draca.html":[4421081,17520],"/el/who-agrez-draca.html":[4438601,16733],"/tr/books-ekstrem-vokal-teknigi-kitaplar.html":[4455334,15881],"/tr/business-sirketler-ve-markalar-icin.html":[4471215,15615],"/tr/classes-guttural-ve-ekstrem-vokal-dersleri.html":[4486830,16285],"/tr/faq-skca-sorulan-sorular.html":[4503115,14873],"/tr/genres-radyoda-calnan-turler.html":[4517988,15354],"/tr/marketing-sanatclar-icin-cevrimici-pazarlama-dansmanlg.html":[4533342,17495],"/tr/merch-resmi-agrez-draca-urunleri.html":[4550837,15386],"/tr/packages-radyo-tantm-paketleri.html":[4566223,15667],"/tr/promote-muziginizi-radyoda-tantn.html":[4581890,16308],"/tr/radio-radio-agrez-draca-24-7-canl-metal-ve-deathcore.html":[4598198,17194],"/tr/services-agrez-draca-hizmetleri.html":[4615392,14810],"/tr/share-radio-agrez-draca-y-paylasn.html":[4630202,15674],"/tr/who-agrez-draca-kimdir.html":[4645876,14777],"/ru/books-agrez-draca.html":[4660653,17758],"/ru/business-agrez-draca.html":[4678411,17226],"/ru/classes-agrez-draca.html":[4695637,18340],"/ru/faq-agrez-draca.html":[4713977,16415],"/ru/genres-agrez-draca.html":[4730392,17056],"/ru/marketing-agrez-draca.html":[4747448,19192],"/ru/merch-agrez-draca.html":[4766640,17008],"/ru/packages-agrez-draca.html":[4783648,17424],"/ru/promote-agrez-draca.html":[4801072,18116],"/ru/radio-radio-agrez-draca-24-7.html":[4819188,18947],"/ru/services-agrez-draca.html":[4838135,16320],"/ru/share-radio-agrez-draca.html":[4854455,17193],"/ru/who-agrez-draca.html":[4871648,16406],"/uk/books-agrez-draca.html":[4888054,17559],"/uk/business-agrez-draca.html":[4905613,17049],"/uk/classes-agrez-draca.html":[4922662,18163],"/uk/faq-agrez-draca.html":[4940825,16260],"/uk/genres-agrez-draca.html":[4957085,16912],"/uk/marketing-agrez-draca.html":[4973997,18993],"/uk/merch-agrez-draca.html":[4992990,16787],"/uk/packages-agrez-draca.html":[5009777,17247],"/uk/promote-agrez-draca.html":[5027024,17917],"/uk/radio-radio-agrez-draca-24-7.html":[5044941,18594],"/uk/services-agrez-draca.html":[5063535,16165],"/uk/share-radio-agrez-draca.html":[5079700,17016],"/uk/who-agrez-draca.html":[5096716,16229],"/et/books-ekstreemvokaali-tehnika-raamatud.html":[5112945,15753],"/et/business-ettevotetele-ja-brandidele.html":[5128698,15488],"/et/classes-growl-ja-ekstreemvokaali-tunnid.html":[5144186,16121],"/et/faq-korduma-kippuvad-kusimused.html":[5160307,14820],"/et/genres-raadios-kolavad-zanrid.html":[5175127,15221],"/et/marketing-veebiturunduse-noustamine-artistidele.html":[5190348,17113],"/et/merch-agrez-draca-ametlik-merch.html":[5207461,15210],"/et/packages-raadios-esitlemise-paketid.html":[5222671,15576],"/et/promote-reklaamige-oma-muusikat-raadios.html":[5238247,16227],"/et/radio-radio-agrez-draca-metal-ja-deathcore-24-7-otse-eetris.html":[5254474,17157],"/et/services-agrez-draca-teenused.html":[5271631,14651],"/et/share-jagage-radio-agrez-dracat.html":[5286282,15420],"/et/who-kes-on-agrez-draca.html":[5301702,14650],"/lv/books-gramatas-par-ekstrema-vokala-tehniku.html":[5316352,16216],"/lv/business-uznemumiem-un-zimoliem.html":[5332568,15790],"/lv/classes-growl-un-ekstrema-vokala-nodarbibas.html":[5348358,16573],"/lv/faq-biezak-uzdotie-jautajumi.html":[5364931,15165],"/lv/genres-radio-skanosie-zanri.html":[5380096,15544],"/lv/marketing-tiessaistes-marketinga-konsultacijas-maksliniekiem.html":[5395640,17709],"/lv/merch-oficialais-agrez-draca-merch.html":[5413349,15624],"/lv/packages-radio-izvietosanas-paketes.html":[5428973,15942],"/lv/promote-reklamejiet-savu-muziku-radio.html":[5444915,16572],"/lv/radio-radio-agrez-draca-metals-un-deathcore-24-7-tiesraide.html":[5461487,17529],"/lv/services-agrez-draca-pakalpojumi.html":[5479016,15054],"/lv/share-dalieties-ar-radio-agrez-draca.html":[5494070,15855],"/lv/who-kas-ir-agrez-draca.html":[5509925,15005],"/lt/books-knygos-apie-ekstremalaus-vokalo-technika.html":[5524930,16177],"/lt/business-imonems-ir-prekes-zenklams.html":[5541107,15795],"/lt/classes-growl-ir-ekstremalaus-vokalo-pamokos.html":[5556902,16475],"/lt/faq-dazniausiai-uzduodami-klausimai.html":[5573377,15196],"/lt/genres-radijuje-skambantys-zanrai.html":[5588573,15559],"/lt/marketing-internetines-rinkodaros-konsultacijos-atlikejams.html":[5604132,17585],"/lt/merch-oficialus-agrez-draca-merch.html":[5621717,15527],"/lt/packages-radijo-pristatymo-paketai.html":[5637244,15845],"/lt/promote-reklamuokite-savo-muzika-radijuje.html":[5653089,16555],"/lt/radio-radio-agrez-draca-metalas-ir-deathcore-24-7-gyvai.html":[5669644,17378],"/lt/services-agrez-draca-paslaugos.html":[5687022,14952],"/lt/share-pasidalykite-radio-agrez-draca.html":[5701974,15785],"/lt/who-kas-yra-agrez-draca.html":[5717759,14951],"/ca/books-llibres-de-tecnica-vocal-extrema.html":[5732710,15960],"/ca/business-per-a-empreses-i-marques.html":[5748670,15630],"/ca/classes-classes-de-guturals-i-cant-extrem.html":[5764300,16338],"/ca/faq-preguntes-frequents.html":[5780638,14904],"/ca/genres-generes-que-sonen-a-la-radio.html":[5795542,15513],"/ca/marketing-assessoria-de-marqueting-en-linia-per-a-artistes.html":[5811055,17496],"/ca/merch-merch-oficial-d-agrez-draca.html":[5828551,15478],"/ca/packages-paquets-d-exposicio-a-la-radio.html":[5844029,15898],"/ca/promote-promociona-la-teva-musica-a-la-radio.html":[5859927,16525],"/ca/radio-radio-agrez-draca-metall-i-deathcore-24-7-en-directe.html":[5876452,17337],"/ca/services-serveis-d-agrez-draca.html":[5893789,14903],"/ca/share-comparteix-radio-agrez-draca.html":[5908692,15664],"/ca/who-qui-es-agrez-draca.html":[5924356,14857],"/ko/books-agrez-draca.html":[5939213,15732],"/ko/business-agrez-draca.html":[5954945,15464],"/ko/classes-agrez-draca.html":[5970409,16116],"/ko/faq-agrez-draca.html":[5986525,14708],"/ko/genres-agrez-draca.html":[6001233,15327],"/ko/marketing-agrez-draca.html":[6016560,17144],"/ko/merch-agrez-draca.html":[6033704,15180],"/ko/packages-agrez-draca.html":[6048884,15541],"/ko/promote-agrez-draca.html":[6064425,16255],"/ko/radio-radio-agrez-draca-24-7.html":[6080680,17042],"/ko/services-agrez-draca.html":[6097722,14657],"/ko/share-radio-agrez-draca.html":[6112379,15475],"/ko/who-agrez-draca.html":[6127854,14787],"/zh/books-agrez-draca.html":[6142641,15432],"/zh/business-agrez-draca.html":[6158073,15241],"/zh/classes-agrez-draca.html":[6173314,15871],"/zh/faq-agrez-draca.html":[6189185,14485],"/zh/genres-agrez-draca.html":[6203670,15104],"/zh/marketing-agrez-draca.html":[6218774,16932],"/zh/merch-agrez-draca.html":[6235706,15034],"/zh/packages-agrez-draca.html":[6250740,15318],"/zh/promote-radio-agrez-draca.html":[6266058,16161],"/zh/radio-radio-agrez-draca-24-7.html":[6282219,16885],"/zh/services-agrez-draca.html":[6299104,14357],"/zh/share-radio-agrez-draca.html":[6313461,15274],"/zh/who-agrez-draca.html":[6328735,14542],"/th/books-agrez-draca.html":[6343277,19196],"/th/business-agrez-draca.html":[6362473,19236],"/th/classes-agrez-draca.html":[6381709,20361],"/th/faq-agrez-draca.html":[6402070,18348],"/th/genres-agrez-draca.html":[6420418,19033],"/th/marketing-agrez-draca.html":[6439451,21455],"/th/merch-agrez-draca.html":[6460906,19227],"/th/packages-agrez-draca.html":[6480133,19346],"/th/promote-radio-agrez-draca.html":[6499479,20046],"/th/radio-radio-agrez-draca-24-7.html":[6519525,20968],"/th/services-agrez-draca.html":[6540493,18022],"/th/share-radio-agrez-draca.html":[6558515,18873],"/th/who-agrez-draca.html":[6577388,18185],"/vi/books-sach-cua-agrez-draca.html":[6595573,16376],"/vi/business-danh-cho-doanh-nghiep-va-thuong-hieu.html":[6611949,16496],"/vi/classes-lop-hoc-gao-thet-va-giong-hat-cuc-oan.html":[6628445,17142],"/vi/faq-cau-hoi-thuong-gap.html":[6645587,15551],"/vi/genres-the-loai-phat-tren-ai.html":[6661138,16064],"/vi/marketing-co-van-marketing-online-cho-nghe-si-va-thuong-hieu.html":[6677202,18224],"/vi/merch-san-pham-chinh-thuc-cua-agrez-draca.html":[6695426,16251],"/vi/packages-goi-quang-ba-tren-ai.html":[6711677,16350],"/vi/promote-quang-ba-nhac-cua-ban-tren-radio-agrez-draca.html":[6728027,17327],"/vi/radio-radio-agrez-draca-ai-metal-va-deathcore-truc-tuyen-24-7.html":[6745354,18026],"/vi/services-dich-vu.html":[6763380,15269],"/vi/share-chia-se-radio-agrez-draca.html":[6778649,16224],"/vi/who-agrez-draca-la-ai.html":[6794873,15427],"/id/books-buku-karya-agrez-draca.html":[6810300,15746],"/id/business-untuk-bisnis-dan-merek.html":[6826046,15555],"/id/classes-kelas-growl-dan-vokal-ekstrem.html":[6841601,16231],"/id/faq-pertanyaan-yang-sering-diajukan.html":[6857832,15042],"/id/genres-genre-yang-diputar-di-radio.html":[6872874,15432],"/id/marketing-konsultan-pemasaran-online-untuk-artis-dan-merek.html":[6888306,17431],"/id/merch-merchandise-resmi-agrez-draca.html":[6905737,15427],"/id/packages-paket-promosi-radio.html":[6921164,15617],"/id/promote-promosikan-musikmu-di-radio-agrez-draca.html":[6936781,16508],"/id/radio-radio-agrez-draca-radio-metal-dan-deathcore-online-24-7.html":[6953289,17309],"/id/services-layanan.html":[6970598,14596],"/id/share-bagikan-radio-agrez-draca.html":[6985194,15573],"/id/who-siapa-agrez-draca.html":[7000767,14787],"/ms/books-buku-karya-agrez-draca.html":[7015554,15838],"/ms/business-untuk-perniagaan-dan-jenama.html":[7031392,15727],"/ms/classes-kelas-growl-dan-vokal-ekstrem.html":[7047119,16323],"/ms/faq-soalan-lazim.html":[7063442,14830],"/ms/genres-genre-yang-dimainkan-di-radio.html":[7078272,15556],"/ms/marketing-perunding-pemasaran-dalam-talian-untuk-artis-dan-jenama.html":[7093828,17635],"/ms/merch-barangan-rasmi-agrez-draca.html":[7111463,15471],"/ms/packages-pakej-promosi-radio.html":[7126934,15709],"/ms/promote-promosikan-muzik-anda-di-radio-agrez-draca.html":[7142643,16648],"/ms/radio-radio-agrez-draca-radio-metal-dan-deathcore-dalam-talian-24-7.html":[7159291,17497],"/ms/services-perkhidmatan.html":[7176788,14768],"/ms/share-kongsi-radio-agrez-draca.html":[7191556,15649],"/ms/who-siapakah-agrez-draca.html":[7207205,14927],"/hi/books-agrez-draca.html":[7222132,19052],"/hi/business-agrez-draca.html":[7241184,19257],"/hi/classes-agrez-draca.html":[7260441,19953],"/hi/faq-agrez-draca.html":[7280394,18567],"/hi/genres-agrez-draca.html":[7298961,19021],"/hi/marketing-agrez-draca.html":[7317982,21476],"/hi/merch-agrez-draca.html":[7339458,18797],"/hi/packages-agrez-draca.html":[7358255,19114],"/hi/promote-radio-agrez-draca.html":[7377369,20133],"/hi/radio-radio-agrez-draca-24-7.html":[7397502,20791],"/hi/services-agrez-draca.html":[7418293,17900],"/hi/share-radio-agrez-draca.html":[7436193,18894],"/hi/who-agrez-draca.html":[7455087,18074],"/ar/books-agrez-draca.html":[7473161,16822],"/ar/business-agrez-draca.html":[7489983,16983],"/ar/classes-agrez-draca.html":[7506966,17558],"/ar/faq-agrez-draca.html":[7524524,16095],"/ar/genres-agrez-draca.html":[7540619,16813],"/ar/marketing-agrez-draca.html":[7557432,18993],"/ar/merch-agrez-draca.html":[7576425,16622],"/ar/packages-agrez-draca.html":[7593047,16983],"/ar/promote-radio-agrez-draca.html":[7610030,17694],"/ar/radio-radio-agrez-draca.html":[7627724,18877],"/ar/services-agrez-draca.html":[7646601,15868],"/ar/share-radio-agrez-draca.html":[7662469,16719],"/ar/who-agrez-draca.html":[7679188,15987],"/he/books-agrez-draca.html":[7695175,16447],"/he/business-agrez-draca.html":[7711622,16256],"/he/classes-agrez-draca.html":[7727878,17040],"/he/faq-agrez-draca.html":[7744918,15533],"/he/genres-agrez-draca.html":[7760451,16218],"/he/marketing-agrez-draca.html":[7776669,18057],"/he/merch-agrez-draca.html":[7794726,16071],"/he/packages-agrez-draca.html":[7810797,16421],"/he/promote-radio-agrez-draca.html":[7827218,17297],"/he/radio-radio-agrez-draca-24-7.html":[7844515,17944],"/he/services-agrez-draca.html":[7862459,15372],"/he/share-radio-agrez-draca.html":[7877831,16278],"/he/who-agrez-draca.html":[7894109,15502],"/fa/books-agrez-draca.html":[7909611,17249],"/fa/business-agrez-draca.html":[7926860,17245],"/fa/classes-agrez-draca.html":[7944105,17908],"/fa/faq-agrez-draca.html":[7962013,16412],"/fa/genres-agrez-draca.html":[7978425,17053],"/fa/marketing-agrez-draca.html":[7995478,19123],"/fa/merch-agrez-draca.html":[8014601,16884],"/fa/packages-agrez-draca.html":[8031485,17366],"/fa/promote-radio-agrez-draca.html":[8048851,18209],"/fa/radio-radio-agrez-draca.html":[8067060,18952],"/fa/services-agrez-draca.html":[8086012,16130],"/fa/share-radio-agrez-draca.html":[8102142,17344],"/fa/who-agrez-draca.html":[8119486,16282]};
/* oleada5cl: bundle localizado en asset; worker ligero para que Pages lo compile y API/chat respondan */
let __localizedBytesPromise = null;
function localizedBytes(env) {
  if (!__localizedBytesPromise) {
    __localizedBytesPromise = (async () => {
      const asset=await env.ASSETS.fetch(new Request("https://radio.agrezdraca.dpdns.org/assets/localized-bundle.b64.txt"));const bin=atob((await asset.text()).trim());
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(stream).arrayBuffer());
    })();
  }
  return __localizedBytesPromise;
}
async function serveLocalized(request, env, url) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  let path;
  try { path = decodeURIComponent(url.pathname); } catch (e) { path = url.pathname; }
  let entry = LOCALIZED_MANIFEST[path];
  if (!entry && !path.endsWith(".html")) entry = LOCALIZED_MANIFEST[path + ".html"];
  if (!entry) return null;
  const all = await localizedBytes(env);
  const body = all.subarray(entry[0], entry[0] + entry[1]);
  const headers = {
    "content-type": "text/html; charset=UTF-8",
    "cache-control": "no-cache, no-store, must-revalidate",
    "referrer-policy": "strict-origin-when-cross-origin",
    "x-content-type-options": "nosniff",
    "strict-transport-security": "max-age=31536000; includeSubDomains",
    "x-permitted-cross-domain-policies": "none",
    "cross-origin-opener-policy": "same-origin-allow-popups",
    "x-frame-options": "SAMEORIGIN",
    "permissions-policy": "camera=(), microphone=(), geolocation=(), autoplay=(self \"https://www.youtube-nocookie.com\" \"https://www.youtube.com\" \"https://www.tiktok.com\")",
    "x-agrez-localized-bundle": "oleada5bl"
  };
  return new Response(request.method === "HEAD" ? null : body, { status: 200, headers });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      try { return await handleApi(request, env, url, ctx); }
      catch (e) { return json({ ok: false, error: "api_error" }, 503, VISITS_CORS); }
    }
    if (url.pathname === "/widgets/radio-live-data.json") return handleWidgetData(env);
    if (url.pathname === "/academia" || url.pathname === "/academia/")
      return Response.redirect("https://arquitectura-del-gutural.pages.dev/", 301);
    if (url.pathname === "/merch" || url.pathname === "/merch/")
      return Response.redirect("https://agrezdraca.dpdns.org/merch-agrez-draca", 301);
    if (url.pathname === "/merch-agrez-draca")
      return env.ASSETS.fetch(new Request(new URL("/merch-agrez-draca.html", url), request));
    if (url.pathname === "/buscar" || url.pathname === "/search") return handleKeywordSearch(request, env, url);
    if (url.pathname.startsWith("/offline/audio/")) return handleOfflineAudio(env, url);
    const localized = await serveLocalized(request, env, url);
    if (localized) return localized;
    const host = url.hostname.toLowerCase();
    const redirectOnce = (target) => new Response(null, { status: 301, headers: { Location: target, "Cache-Control": "no-store, max-age=0" } });
    const isRadioHost = host === "radio.agrezdraca.dpdns.org" || host === "agrezdraca.pages.dev"; /* punto de colapso directo, misma cronologia del organismo; canonical en HTML */
    const isRootHost = host === "agrezdraca.dpdns.org";
    const isRadioPath = url.pathname === "/radio" || url.pathname === "/radio-agrez-draca" || url.pathname === "/radio-agrez-draca.html";
    if (isRadioHost && url.pathname === "/") {
      return env.ASSETS.fetch(request);
    }
    if (host === "radio.agrezdraca.dpdns.org" && (url.pathname === "/index.html" || url.pathname === "/index-radio-principal.html" || url.pathname === "/index-radio-principal" || isRadioPath)) {
      return redirectOnce("https://radio.agrezdraca.dpdns.org/" + url.search);
    }
    if (isRootHost && (url.pathname === "/" || url.pathname === "/index.html" || url.pathname === "/index-radio-principal.html" || url.pathname === "/index-radio-principal" || isRadioPath)) {
      return redirectOnce("https://radio.agrezdraca.dpdns.org/" + url.search);
    }
    if ((host.startsWith("radio.") || host === "agrezdraca.pages.dev") && RADIO_ASSET_PATHS.has(url.pathname)) {
      return env.ASSETS.fetch(new Request(new URL(url.pathname, url), request));
    }
    if ((host.startsWith("merch.") || host.startsWith("covers.")) &&
        (url.pathname === "/" || url.pathname === "/index.html")) {
      const target = host.startsWith("merch.") ? "/merch-agrez-draca.html" : "/videos.html";
      return env.ASSETS.fetch(new Request(new URL(target, url), request));
    }
    return env.ASSETS.fetch(request);
  },
};