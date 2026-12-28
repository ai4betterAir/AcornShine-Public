// Kindergarten English. All authored text is local. URL input only selects known units.
window.kEnglishReady=(async () => {
  const query = new URLSearchParams(location.search);
  const home = 'subject.html?year=K&subject=english';
  const book = 'subject.html?year=K&subject=reading';
  const main = document.querySelector('main');
  const topic = query.get('lesson');
  const reading = query.get('subject') === 'reading';
  const hub = !document.getElementById('lesson');
  if (!main || (!hub && !/^[0-5]$/.test(topic))) return;
  const {units,letters,icons,blends,blendIds,alphabet,letterNames,intro,readingSets,entry,groups}={"units":[{"id":"abc","title":"My ABC","group":"First steps","steps":[{"label":"This is A.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"ay\"><span class=\"ke-tile\">A</span></button>","copy":"Say A.","voice":"This is ay. Can you say ay?"},{"label":"This is B.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"bee\"><span class=\"ke-tile\">B</span></button>","copy":"Say B.","voice":"This is bee. Can you say bee?"},{"label":"This is C.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"see\"><span class=\"ke-tile\">C</span></button>","copy":"Say C.","voice":"This is see. Can you say see?"},{"label":"This is D.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"dee\"><span class=\"ke-tile\">D</span></button>","copy":"Say D.","voice":"This is dee. Can you say dee?"},{"label":"This is E.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"ee\"><span class=\"ke-tile\">E</span></button>","copy":"Say E.","voice":"This is ee. Can you say ee?"},{"label":"This is F.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"eff\"><span class=\"ke-tile\">F</span></button>","copy":"Say F.","voice":"This is eff. Can you say eff?"},{"label":"This is G.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"gee\"><span class=\"ke-tile\">G</span></button>","copy":"Say G.","voice":"This is gee. Can you say gee?"},{"label":"This is H.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"aitch\"><span class=\"ke-tile\">H</span></button>","copy":"Say H.","voice":"This is aitch. Can you say aitch?"},{"label":"This is I.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"eye\"><span class=\"ke-tile\">I</span></button>","copy":"Say I.","voice":"This is eye. Can you say eye?"},{"label":"This is J.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"jay\"><span class=\"ke-tile\">J</span></button>","copy":"Say J.","voice":"This is jay. Can you say jay?"},{"label":"This is K.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"kay\"><span class=\"ke-tile\">K</span></button>","copy":"Say K.","voice":"This is kay. Can you say kay?"},{"label":"This is L.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"ell\"><span class=\"ke-tile\">L</span></button>","copy":"Say L.","voice":"This is ell. Can you say ell?"},{"label":"This is M.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"em\"><span class=\"ke-tile\">M</span></button>","copy":"Say M.","voice":"This is em. Can you say em?"},{"label":"This is N.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"en\"><span class=\"ke-tile\">N</span></button>","copy":"Say N.","voice":"This is en. Can you say en?"},{"label":"This is O.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"oh\"><span class=\"ke-tile\">O</span></button>","copy":"Say O.","voice":"This is oh. Can you say oh?"},{"label":"This is P.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"pee\"><span class=\"ke-tile\">P</span></button>","copy":"Say P.","voice":"This is pee. Can you say pee?"},{"label":"This is Q.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"cue\"><span class=\"ke-tile\">Q</span></button>","copy":"Say Q.","voice":"This is cue. Can you say cue?"},{"label":"This is R.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"are\"><span class=\"ke-tile\">R</span></button>","copy":"Say R.","voice":"This is are. Can you say are?"},{"label":"This is S.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"ess\"><span class=\"ke-tile\">S</span></button>","copy":"Say S.","voice":"This is ess. Can you say ess?"},{"label":"This is T.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"tee\"><span class=\"ke-tile\">T</span></button>","copy":"Say T.","voice":"This is tee. Can you say tee?"},{"label":"This is U.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"you\"><span class=\"ke-tile\">U</span></button>","copy":"Say U.","voice":"This is you. Can you say you?"},{"label":"This is V.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"vee\"><span class=\"ke-tile\">V</span></button>","copy":"Say V.","voice":"This is vee. Can you say vee?"},{"label":"This is W.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"double-you\"><span class=\"ke-tile\">W</span></button>","copy":"Say W.","voice":"This is double-you. Can you say double-you?"},{"label":"This is X.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"ex\"><span class=\"ke-tile\">X</span></button>","copy":"Say X.","voice":"This is ex. Can you say ex?"},{"label":"This is Y.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"why\"><span class=\"ke-tile\">Y</span></button>","copy":"Say Y.","voice":"This is why. Can you say why?"},{"label":"This is Z.","model":"<button type=\"button\" class=\"ke-form\" data-say=\"zed\"><span class=\"ke-tile\">Z</span></button>","copy":"Say Z.","voice":"This is zed. Can you say zed?"}],"tag":"🔤"},{"id":"sounds","title":"My first letter sounds","group":"First steps","steps":[{"label":"A","model":"<button type=\"button\" class=\"ke-form\" data-say=\"apple\"><span class=\"ke-art\" aria-hidden=\"true\">🍎</span><span><mark>a</mark>pple</span></button><button type=\"button\" class=\"ke-form\" data-say=\"ant\"><span class=\"ke-art\" aria-hidden=\"true\">🐜</span><span><mark>a</mark>nt</span></button>","copy":"A for apple. A for ant.","voice":"ay for apple. apple. ant. Your turn!"},{"label":"B","model":"<button type=\"button\" class=\"ke-form\" data-say=\"ball\"><span class=\"ke-art\" aria-hidden=\"true\">⚽</span><span><mark>b</mark>all</span></button><button type=\"button\" class=\"ke-form\" data-say=\"bear\"><span class=\"ke-art\" aria-hidden=\"true\">🐻</span><span><mark>b</mark>ear</span></button>","copy":"B for ball. B for bear.","voice":"bee for ball. ball. bear. Your turn!"},{"label":"C","model":"<button type=\"button\" class=\"ke-form\" data-say=\"cat\"><span class=\"ke-art\" aria-hidden=\"true\">🐱</span><span><mark>c</mark>at</span></button><button type=\"button\" class=\"ke-form\" data-say=\"car\"><span class=\"ke-art\" aria-hidden=\"true\">🚗</span><span><mark>c</mark>ar</span></button>","copy":"C for cat. C for car.","voice":"see for cat. cat. car. Your turn!"},{"label":"D","model":"<button type=\"button\" class=\"ke-form\" data-say=\"dog\"><span class=\"ke-art\" aria-hidden=\"true\">🐶</span><span><mark>d</mark>og</span></button><button type=\"button\" class=\"ke-form\" data-say=\"duck\"><span class=\"ke-art\" aria-hidden=\"true\">🦆</span><span><mark>d</mark>uck</span></button>","copy":"D for dog. D for duck.","voice":"dee for dog. dog. duck. Your turn!"},{"label":"E","model":"<button type=\"button\" class=\"ke-form\" data-say=\"egg\"><span class=\"ke-art\" aria-hidden=\"true\">🥚</span><span><mark>e</mark>gg</span></button><button type=\"button\" class=\"ke-form\" data-say=\"elephant\"><span class=\"ke-art\" aria-hidden=\"true\">🐘</span><span><mark>e</mark>lephant</span></button>","copy":"E for egg. E for elephant.","voice":"ee for egg. egg. elephant. Your turn!"},{"label":"F","model":"<button type=\"button\" class=\"ke-form\" data-say=\"fish\"><span class=\"ke-art\" aria-hidden=\"true\">🐟</span><span><mark>f</mark>ish</span></button><button type=\"button\" class=\"ke-form\" data-say=\"frog\"><span class=\"ke-art\" aria-hidden=\"true\">🐸</span><span><mark>f</mark>rog</span></button>","copy":"F for fish. F for frog.","voice":"eff for fish. fish. frog. Your turn!"},{"label":"G","model":"<button type=\"button\" class=\"ke-form\" data-say=\"goat\"><span class=\"ke-art\" aria-hidden=\"true\">🐐</span><span><mark>g</mark>oat</span></button><button type=\"button\" class=\"ke-form\" data-say=\"grapes\"><span class=\"ke-art\" aria-hidden=\"true\">🍇</span><span><mark>g</mark>rapes</span></button>","copy":"G for goat. G for grapes.","voice":"gee for goat. goat. grapes. Your turn!"},{"label":"H","model":"<button type=\"button\" class=\"ke-form\" data-say=\"hat\"><span class=\"ke-art\" aria-hidden=\"true\">🎩</span><span><mark>h</mark>at</span></button><button type=\"button\" class=\"ke-form\" data-say=\"house\"><span class=\"ke-art\" aria-hidden=\"true\">🏠</span><span><mark>h</mark>ouse</span></button>","copy":"H for hat. H for house.","voice":"aitch for hat. hat. house. Your turn!"},{"label":"I","model":"<button type=\"button\" class=\"ke-form\" data-say=\"insect\"><span class=\"ke-art\" aria-hidden=\"true\">🐛</span><span><mark>i</mark>nsect</span></button><button type=\"button\" class=\"ke-form\" data-say=\"inbox\"><span class=\"ke-art\" aria-hidden=\"true\">📥</span><span><mark>i</mark>nbox</span></button>","copy":"I for insect. I for inbox.","voice":"eye for insect. insect. inbox. Your turn!"},{"label":"J","model":"<button type=\"button\" class=\"ke-form\" data-say=\"jar\"><span class=\"ke-art\" aria-hidden=\"true\">🫙</span><span><mark>j</mark>ar</span></button><button type=\"button\" class=\"ke-form\" data-say=\"juice\"><span class=\"ke-art\" aria-hidden=\"true\">🧃</span><span><mark>j</mark>uice</span></button>","copy":"J for jar. J for juice.","voice":"jay for jar. jar. juice. Your turn!"},{"label":"K","model":"<button type=\"button\" class=\"ke-form\" data-say=\"key\"><span class=\"ke-art\" aria-hidden=\"true\">🔑</span><span><mark>k</mark>ey</span></button><button type=\"button\" class=\"ke-form\" data-say=\"kite\"><span class=\"ke-art\" aria-hidden=\"true\">🪁</span><span><mark>k</mark>ite</span></button>","copy":"K for key. K for kite.","voice":"kay for key. key. kite. Your turn!"},{"label":"L","model":"<button type=\"button\" class=\"ke-form\" data-say=\"leaf\"><span class=\"ke-art\" aria-hidden=\"true\">🍃</span><span><mark>l</mark>eaf</span></button><button type=\"button\" class=\"ke-form\" data-say=\"lion\"><span class=\"ke-art\" aria-hidden=\"true\">🦁</span><span><mark>l</mark>ion</span></button>","copy":"L for leaf. L for lion.","voice":"ell for leaf. leaf. lion. Your turn!"},{"label":"M","model":"<button type=\"button\" class=\"ke-form\" data-say=\"moon\"><span class=\"ke-art\" aria-hidden=\"true\">🌙</span><span><mark>m</mark>oon</span></button><button type=\"button\" class=\"ke-form\" data-say=\"milk\"><span class=\"ke-art\" aria-hidden=\"true\">🥛</span><span><mark>m</mark>ilk</span></button>","copy":"M for moon. M for milk.","voice":"em for moon. moon. milk. Your turn!"},{"label":"N","model":"<button type=\"button\" class=\"ke-form\" data-say=\"nose\"><span class=\"ke-art\" aria-hidden=\"true\">👃</span><span><mark>n</mark>ose</span></button><button type=\"button\" class=\"ke-form\" data-say=\"nest\"><span class=\"ke-art\" aria-hidden=\"true\">🪺</span><span><mark>n</mark>est</span></button>","copy":"N for nose. N for nest.","voice":"en for nose. nose. nest. Your turn!"},{"label":"O","model":"<button type=\"button\" class=\"ke-form\" data-say=\"octopus\"><span class=\"ke-art\" aria-hidden=\"true\">🐙</span><span><mark>o</mark>ctopus</span></button><button type=\"button\" class=\"ke-form\" data-say=\"otter\"><span class=\"ke-art\" aria-hidden=\"true\">🦦</span><span><mark>o</mark>tter</span></button>","copy":"O for octopus. O for otter.","voice":"oh for octopus. octopus. otter. Your turn!"},{"label":"P","model":"<button type=\"button\" class=\"ke-form\" data-say=\"pig\"><span class=\"ke-art\" aria-hidden=\"true\">🐷</span><span><mark>p</mark>ig</span></button><button type=\"button\" class=\"ke-form\" data-say=\"pen\"><span class=\"ke-art\" aria-hidden=\"true\">🖊️</span><span><mark>p</mark>en</span></button>","copy":"P for pig. P for pen.","voice":"pee for pig. pig. pen. Your turn!"},{"label":"Q and U","model":"<button type=\"button\" class=\"ke-form\" data-say=\"queen\"><span class=\"ke-art\" aria-hidden=\"true\">👑</span><span><mark>qu</mark>een</span></button><button type=\"button\" class=\"ke-form\" data-say=\"question\"><span class=\"ke-art\" aria-hidden=\"true\">❓</span><span><mark>qu</mark>estion</span></button>","copy":"Q and U for queen. Q and U for question.","voice":"Q and U for queen. queen. question. Your turn!"},{"label":"R","model":"<button type=\"button\" class=\"ke-form\" data-say=\"rabbit\"><span class=\"ke-art\" aria-hidden=\"true\">🐇</span><span><mark>r</mark>abbit</span></button><button type=\"button\" class=\"ke-form\" data-say=\"rainbow\"><span class=\"ke-art\" aria-hidden=\"true\">🌈</span><span><mark>r</mark>ainbow</span></button>","copy":"R for rabbit. R for rainbow.","voice":"are for rabbit. rabbit. rainbow. Your turn!"},{"label":"S","model":"<button type=\"button\" class=\"ke-form\" data-say=\"sun\"><span class=\"ke-art\" aria-hidden=\"true\">☀️</span><span><mark>s</mark>un</span></button><button type=\"button\" class=\"ke-form\" data-say=\"snake\"><span class=\"ke-art\" aria-hidden=\"true\">🐍</span><span><mark>s</mark>nake</span></button>","copy":"S for sun. S for snake.","voice":"ess for sun. sun. snake. Your turn!"},{"label":"T","model":"<button type=\"button\" class=\"ke-form\" data-say=\"tiger\"><span class=\"ke-art\" aria-hidden=\"true\">🐯</span><span><mark>t</mark>iger</span></button><button type=\"button\" class=\"ke-form\" data-say=\"turtle\"><span class=\"ke-art\" aria-hidden=\"true\">🐢</span><span><mark>t</mark>urtle</span></button>","copy":"T for tiger. T for turtle.","voice":"tee for tiger. tiger. turtle. Your turn!"},{"label":"U","model":"<button type=\"button\" class=\"ke-form\" data-say=\"umbrella\"><span class=\"ke-art\" aria-hidden=\"true\">☂️</span><span><mark>u</mark>mbrella</span></button><button type=\"button\" class=\"ke-form\" data-say=\"up\"><span class=\"ke-art\" aria-hidden=\"true\">⬆️</span><span><mark>u</mark>p</span></button>","copy":"U for umbrella. U for up.","voice":"you for umbrella. umbrella. up. Your turn!"},{"label":"V","model":"<button type=\"button\" class=\"ke-form\" data-say=\"violin\"><span class=\"ke-art\" aria-hidden=\"true\">🎻</span><span><mark>v</mark>iolin</span></button><button type=\"button\" class=\"ke-form\" data-say=\"van\"><span class=\"ke-art\" aria-hidden=\"true\">🚐</span><span><mark>v</mark>an</span></button>","copy":"V for violin. V for van.","voice":"vee for violin. violin. van. Your turn!"},{"label":"W","model":"<button type=\"button\" class=\"ke-form\" data-say=\"whale\"><span class=\"ke-art\" aria-hidden=\"true\">🐳</span><span><mark>w</mark>hale</span></button><button type=\"button\" class=\"ke-form\" data-say=\"wave\"><span class=\"ke-art\" aria-hidden=\"true\">🌊</span><span><mark>w</mark>ave</span></button>","copy":"W for whale. W for wave.","voice":"double-you for whale. whale. wave. Your turn!"},{"label":"X","model":"<button type=\"button\" class=\"ke-form\" data-say=\"box\"><span class=\"ke-art\" aria-hidden=\"true\">📦</span><span>bo<mark>x</mark></span></button><button type=\"button\" class=\"ke-form\" data-say=\"fox\"><span class=\"ke-art\" aria-hidden=\"true\">🦊</span><span>fo<mark>x</mark></span></button>","copy":"Box and fox. Listen at the end.","voice":"Hear X at the end of box. Box. Fox.Your turn!"},{"label":"Y","model":"<button type=\"button\" class=\"ke-form\" data-say=\"yarn\"><span class=\"ke-art\" aria-hidden=\"true\">🧶</span><span><mark>y</mark>arn</span></button><button type=\"button\" class=\"ke-form\" data-say=\"yellow\"><span class=\"ke-art\" aria-hidden=\"true\">🟡</span><span><mark>y</mark>ellow</span></button>","copy":"Y for yarn. Y for yellow.","voice":"why for yarn. yarn. yellow. Your turn!"},{"label":"Z","model":"<button type=\"button\" class=\"ke-form\" data-say=\"zebra\"><span class=\"ke-art\" aria-hidden=\"true\">🦓</span><span><mark>z</mark>ebra</span></button><button type=\"button\" class=\"ke-form\" data-say=\"zip\"><span class=\"ke-art\" aria-hidden=\"true\">🤐</span><span><mark>z</mark>ip</span></button>","copy":"Z for zebra. Z for zip.","voice":"zed for zebra. zebra. zip. Your turn!"}],"tag":"🔊"},{"id":"pairs","title":"Capital and small letters","group":"First steps","steps":[{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital ay\"><span class=\"ke-tile\">A</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small ay\"><span class=\"ke-tile\">a</span>Small</button>","copy":"This is capital A. This is small a.","voice":"This is capital ay. This is small ay."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital bee\"><span class=\"ke-tile\">B</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small bee\"><span class=\"ke-tile\">b</span>Small</button>","copy":"This is capital B. This is small b.","voice":"This is capital bee. This is small bee."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital see\"><span class=\"ke-tile\">C</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small see\"><span class=\"ke-tile\">c</span>Small</button>","copy":"This is capital C. This is small c.","voice":"This is capital see. This is small see."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital dee\"><span class=\"ke-tile\">D</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small dee\"><span class=\"ke-tile\">d</span>Small</button>","copy":"This is capital D. This is small d.","voice":"This is capital dee. This is small dee."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital ee\"><span class=\"ke-tile\">E</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small ee\"><span class=\"ke-tile\">e</span>Small</button>","copy":"This is capital E. This is small e.","voice":"This is capital ee. This is small ee."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital eff\"><span class=\"ke-tile\">F</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small eff\"><span class=\"ke-tile\">f</span>Small</button>","copy":"This is capital F. This is small f.","voice":"This is capital eff. This is small eff."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital gee\"><span class=\"ke-tile\">G</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small gee\"><span class=\"ke-tile\">g</span>Small</button>","copy":"This is capital G. This is small g.","voice":"This is capital gee. This is small gee."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital aitch\"><span class=\"ke-tile\">H</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small aitch\"><span class=\"ke-tile\">h</span>Small</button>","copy":"This is capital H. This is small h.","voice":"This is capital aitch. This is small aitch."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital eye\"><span class=\"ke-tile\">I</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small eye\"><span class=\"ke-tile\">i</span>Small</button>","copy":"This is capital I. This is small i.","voice":"This is capital eye. This is small eye."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital jay\"><span class=\"ke-tile\">J</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small jay\"><span class=\"ke-tile\">j</span>Small</button>","copy":"This is capital J. This is small j.","voice":"This is capital jay. This is small jay."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital kay\"><span class=\"ke-tile\">K</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small kay\"><span class=\"ke-tile\">k</span>Small</button>","copy":"This is capital K. This is small k.","voice":"This is capital kay. This is small kay."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital ell\"><span class=\"ke-tile\">L</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small ell\"><span class=\"ke-tile\">l</span>Small</button>","copy":"This is capital L. This is small l.","voice":"This is capital ell. This is small ell."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital em\"><span class=\"ke-tile\">M</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small em\"><span class=\"ke-tile\">m</span>Small</button>","copy":"This is capital M. This is small m.","voice":"This is capital em. This is small em."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital en\"><span class=\"ke-tile\">N</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small en\"><span class=\"ke-tile\">n</span>Small</button>","copy":"This is capital N. This is small n.","voice":"This is capital en. This is small en."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital oh\"><span class=\"ke-tile\">O</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small oh\"><span class=\"ke-tile\">o</span>Small</button>","copy":"This is capital O. This is small o.","voice":"This is capital oh. This is small oh."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital pee\"><span class=\"ke-tile\">P</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small pee\"><span class=\"ke-tile\">p</span>Small</button>","copy":"This is capital P. This is small p.","voice":"This is capital pee. This is small pee."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital cue\"><span class=\"ke-tile\">Q</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small cue\"><span class=\"ke-tile\">q</span>Small</button>","copy":"This is capital Q. This is small q.","voice":"This is capital cue. This is small cue."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital are\"><span class=\"ke-tile\">R</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small are\"><span class=\"ke-tile\">r</span>Small</button>","copy":"This is capital R. This is small r.","voice":"This is capital are. This is small are."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital ess\"><span class=\"ke-tile\">S</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small ess\"><span class=\"ke-tile\">s</span>Small</button>","copy":"This is capital S. This is small s.","voice":"This is capital ess. This is small ess."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital tee\"><span class=\"ke-tile\">T</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small tee\"><span class=\"ke-tile\">t</span>Small</button>","copy":"This is capital T. This is small t.","voice":"This is capital tee. This is small tee."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital you\"><span class=\"ke-tile\">U</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small you\"><span class=\"ke-tile\">u</span>Small</button>","copy":"This is capital U. This is small u.","voice":"This is capital you. This is small you."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital vee\"><span class=\"ke-tile\">V</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small vee\"><span class=\"ke-tile\">v</span>Small</button>","copy":"This is capital V. This is small v.","voice":"This is capital vee. This is small vee."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital double-you\"><span class=\"ke-tile\">W</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small double-you\"><span class=\"ke-tile\">w</span>Small</button>","copy":"This is capital W. This is small w.","voice":"This is capital double-you. This is small double-you."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital ex\"><span class=\"ke-tile\">X</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small ex\"><span class=\"ke-tile\">x</span>Small</button>","copy":"This is capital X. This is small x.","voice":"This is capital ex. This is small ex."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital why\"><span class=\"ke-tile\">Y</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small why\"><span class=\"ke-tile\">y</span>Small</button>","copy":"This is capital Y. This is small y.","voice":"This is capital why. This is small why."},{"label":"Big and small","model":"<button type=\"button\" class=\"ke-form\" data-say=\"Capital zed\"><span class=\"ke-tile\">Z</span>Capital</button><button type=\"button\" class=\"ke-form\" data-say=\"Small zed\"><span class=\"ke-tile\">z</span>Small</button>","copy":"This is capital Z. This is small z.","voice":"This is capital zed. This is small zed."}],"tag":"Aa"},{"id":"a","title":"A a","group":"Letters A to E","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital ay\"><span class=\"ke-tile\">A</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small ay\"><span class=\"ke-tile\">a</span><span>Small</span></button>","copy":"Capital A. Small a.","voice":"Capital ay. Small ay. Tap a letter."},{"label":"Say apple.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"apple\" aria-label=\"Hear apple\"><span class=\"ke-art\" aria-hidden=\"true\">🍎</span><span><mark>a</mark>pple</span></button>","copy":"A is for apple.","voice":"Listen. apple. Now you say it. apple."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"apple\" aria-label=\"Hear apple\"><span class=\"ke-art\" aria-hidden=\"true\">🍎</span><span><mark>a</mark>pple</span></button><button class=\"ke-example\" type=\"button\" data-say=\"ant\" aria-label=\"Hear ant\"><span class=\"ke-art\" aria-hidden=\"true\">🐜</span><span><mark>a</mark>nt</span></button><button class=\"ke-example\" type=\"button\" data-say=\"axe\" aria-label=\"Hear axe\"><span class=\"ke-art\" aria-hidden=\"true\">🪓</span><span><mark>a</mark>xe</span></button><button class=\"ke-example\" type=\"button\" data-say=\"alligator\" aria-label=\"Hear alligator\"><span class=\"ke-art\" aria-hidden=\"true\">🐊</span><span><mark>a</mark>lligator</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. apple. ant. axe. alligator."},{"label":"Trace A a.","model":"A a","copy":"Use your finger.","voice":"Use your finger. Trace big ay. Now trace small ay."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🍎</span>"},{"id":"b","title":"B b","group":"Letters A to E","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital bee\"><span class=\"ke-tile\">B</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small bee\"><span class=\"ke-tile\">b</span><span>Small</span></button>","copy":"Capital B. Small b.","voice":"Capital bee. Small bee. Tap a letter."},{"label":"Say ball.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"ball\" aria-label=\"Hear ball\"><span class=\"ke-art\" aria-hidden=\"true\">⚽</span><span><mark>b</mark>all</span></button>","copy":"B is for ball.","voice":"Listen. ball. Now you say it. ball."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"ball\" aria-label=\"Hear ball\"><span class=\"ke-art\" aria-hidden=\"true\">⚽</span><span><mark>b</mark>all</span></button><button class=\"ke-example\" type=\"button\" data-say=\"bear\" aria-label=\"Hear bear\"><span class=\"ke-art\" aria-hidden=\"true\">🐻</span><span><mark>b</mark>ear</span></button><button class=\"ke-example\" type=\"button\" data-say=\"bus\" aria-label=\"Hear bus\"><span class=\"ke-art\" aria-hidden=\"true\">🚌</span><span><mark>b</mark>us</span></button><button class=\"ke-example\" type=\"button\" data-say=\"boat\" aria-label=\"Hear boat\"><span class=\"ke-art\" aria-hidden=\"true\">🛶</span><span><mark>b</mark>oat</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. ball. bear. bus. boat."},{"label":"Trace B b.","model":"B b","copy":"Use your finger.","voice":"Use your finger. Trace big bee. Now trace small bee."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">⚽</span>"},{"id":"c","title":"C c","group":"Letters A to E","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital see\"><span class=\"ke-tile\">C</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small see\"><span class=\"ke-tile\">c</span><span>Small</span></button>","copy":"Capital C. Small c.","voice":"Capital see. Small see. Tap a letter."},{"label":"Say cat.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"cat\" aria-label=\"Hear cat\"><span class=\"ke-art\" aria-hidden=\"true\">🐱</span><span><mark>c</mark>at</span></button>","copy":"C is for cat.","voice":"Listen. cat. Now you say it. cat."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"cat\" aria-label=\"Hear cat\"><span class=\"ke-art\" aria-hidden=\"true\">🐱</span><span><mark>c</mark>at</span></button><button class=\"ke-example\" type=\"button\" data-say=\"car\" aria-label=\"Hear car\"><span class=\"ke-art\" aria-hidden=\"true\">🚗</span><span><mark>c</mark>ar</span></button><button class=\"ke-example\" type=\"button\" data-say=\"cup\" aria-label=\"Hear cup\"><span class=\"ke-art\" aria-hidden=\"true\">☕</span><span><mark>c</mark>up</span></button><button class=\"ke-example\" type=\"button\" data-say=\"cow\" aria-label=\"Hear cow\"><span class=\"ke-art\" aria-hidden=\"true\">🐄</span><span><mark>c</mark>ow</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. cat. car. cup. cow."},{"label":"Trace C c.","model":"C c","copy":"Use your finger.","voice":"Use your finger. Trace big see. Now trace small see."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🐱</span>"},{"id":"d","title":"D d","group":"Letters A to E","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital dee\"><span class=\"ke-tile\">D</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small dee\"><span class=\"ke-tile\">d</span><span>Small</span></button>","copy":"Capital D. Small d.","voice":"Capital dee. Small dee. Tap a letter."},{"label":"Say dog.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"dog\" aria-label=\"Hear dog\"><span class=\"ke-art\" aria-hidden=\"true\">🐶</span><span><mark>d</mark>og</span></button>","copy":"D is for dog.","voice":"Listen. dog. Now you say it. dog."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"dog\" aria-label=\"Hear dog\"><span class=\"ke-art\" aria-hidden=\"true\">🐶</span><span><mark>d</mark>og</span></button><button class=\"ke-example\" type=\"button\" data-say=\"duck\" aria-label=\"Hear duck\"><span class=\"ke-art\" aria-hidden=\"true\">🦆</span><span><mark>d</mark>uck</span></button><button class=\"ke-example\" type=\"button\" data-say=\"door\" aria-label=\"Hear door\"><span class=\"ke-art\" aria-hidden=\"true\">🚪</span><span><mark>d</mark>oor</span></button><button class=\"ke-example\" type=\"button\" data-say=\"drum\" aria-label=\"Hear drum\"><span class=\"ke-art\" aria-hidden=\"true\">🥁</span><span><mark>d</mark>rum</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. dog. duck. door. drum."},{"label":"Trace D d.","model":"D d","copy":"Use your finger.","voice":"Use your finger. Trace big dee. Now trace small dee."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🐶</span>"},{"id":"e","title":"E e","group":"Letters A to E","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital ee\"><span class=\"ke-tile\">E</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small ee\"><span class=\"ke-tile\">e</span><span>Small</span></button>","copy":"Capital E. Small e.","voice":"Capital ee. Small ee. Tap a letter."},{"label":"Say egg.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"egg\" aria-label=\"Hear egg\"><span class=\"ke-art\" aria-hidden=\"true\">🥚</span><span><mark>e</mark>gg</span></button>","copy":"E is for egg.","voice":"Listen. egg. Now you say it. egg."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"egg\" aria-label=\"Hear egg\"><span class=\"ke-art\" aria-hidden=\"true\">🥚</span><span><mark>e</mark>gg</span></button><button class=\"ke-example\" type=\"button\" data-say=\"elephant\" aria-label=\"Hear elephant\"><span class=\"ke-art\" aria-hidden=\"true\">🐘</span><span><mark>e</mark>lephant</span></button><button class=\"ke-example\" type=\"button\" data-say=\"envelope\" aria-label=\"Hear envelope\"><span class=\"ke-art\" aria-hidden=\"true\">✉️</span><span><mark>e</mark>nvelope</span></button><button class=\"ke-example\" type=\"button\" data-say=\"elf\" aria-label=\"Hear elf\"><span class=\"ke-art\" aria-hidden=\"true\">🧝</span><span><mark>e</mark>lf</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. egg. elephant. envelope. elf."},{"label":"Trace E e.","model":"E e","copy":"Use your finger.","voice":"Use your finger. Trace big ee. Now trace small ee."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🥚</span>"},{"id":"f","title":"F f","group":"Letters F to J","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital eff\"><span class=\"ke-tile\">F</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small eff\"><span class=\"ke-tile\">f</span><span>Small</span></button>","copy":"Capital F. Small f.","voice":"Capital eff. Small eff. Tap a letter."},{"label":"Say fish.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"fish\" aria-label=\"Hear fish\"><span class=\"ke-art\" aria-hidden=\"true\">🐟</span><span><mark>f</mark>ish</span></button>","copy":"F is for fish.","voice":"Listen. fish. Now you say it. fish."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"fish\" aria-label=\"Hear fish\"><span class=\"ke-art\" aria-hidden=\"true\">🐟</span><span><mark>f</mark>ish</span></button><button class=\"ke-example\" type=\"button\" data-say=\"frog\" aria-label=\"Hear frog\"><span class=\"ke-art\" aria-hidden=\"true\">🐸</span><span><mark>f</mark>rog</span></button><button class=\"ke-example\" type=\"button\" data-say=\"feather\" aria-label=\"Hear feather\"><span class=\"ke-art\" aria-hidden=\"true\">🪶</span><span><mark>f</mark>eather</span></button><button class=\"ke-example\" type=\"button\" data-say=\"fire\" aria-label=\"Hear fire\"><span class=\"ke-art\" aria-hidden=\"true\">🔥</span><span><mark>f</mark>ire</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. fish. frog. feather. fire."},{"label":"Trace F f.","model":"F f","copy":"Use your finger.","voice":"Use your finger. Trace big eff. Now trace small eff."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🐟</span>"},{"id":"g","title":"G g","group":"Letters F to J","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital gee\"><span class=\"ke-tile\">G</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small gee\"><span class=\"ke-tile\">g</span><span>Small</span></button>","copy":"Capital G. Small g.","voice":"Capital gee. Small gee. Tap a letter."},{"label":"Say goat.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"goat\" aria-label=\"Hear goat\"><span class=\"ke-art\" aria-hidden=\"true\">🐐</span><span><mark>g</mark>oat</span></button>","copy":"G is for goat.","voice":"Listen. goat. Now you say it. goat."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"goat\" aria-label=\"Hear goat\"><span class=\"ke-art\" aria-hidden=\"true\">🐐</span><span><mark>g</mark>oat</span></button><button class=\"ke-example\" type=\"button\" data-say=\"grapes\" aria-label=\"Hear grapes\"><span class=\"ke-art\" aria-hidden=\"true\">🍇</span><span><mark>g</mark>rapes</span></button><button class=\"ke-example\" type=\"button\" data-say=\"gift\" aria-label=\"Hear gift\"><span class=\"ke-art\" aria-hidden=\"true\">🎁</span><span><mark>g</mark>ift</span></button><button class=\"ke-example\" type=\"button\" data-say=\"gorilla\" aria-label=\"Hear gorilla\"><span class=\"ke-art\" aria-hidden=\"true\">🦍</span><span><mark>g</mark>orilla</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. goat. grapes. gift. gorilla."},{"label":"Trace G g.","model":"G g","copy":"Use your finger.","voice":"Use your finger. Trace big gee. Now trace small gee."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🐐</span>"},{"id":"h","title":"H h","group":"Letters F to J","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital aitch\"><span class=\"ke-tile\">H</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small aitch\"><span class=\"ke-tile\">h</span><span>Small</span></button>","copy":"Capital H. Small h.","voice":"Capital aitch. Small aitch. Tap a letter."},{"label":"Say hat.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"hat\" aria-label=\"Hear hat\"><span class=\"ke-art\" aria-hidden=\"true\">🎩</span><span><mark>h</mark>at</span></button>","copy":"H is for hat.","voice":"Listen. hat. Now you say it. hat."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"hat\" aria-label=\"Hear hat\"><span class=\"ke-art\" aria-hidden=\"true\">🎩</span><span><mark>h</mark>at</span></button><button class=\"ke-example\" type=\"button\" data-say=\"house\" aria-label=\"Hear house\"><span class=\"ke-art\" aria-hidden=\"true\">🏠</span><span><mark>h</mark>ouse</span></button><button class=\"ke-example\" type=\"button\" data-say=\"horse\" aria-label=\"Hear horse\"><span class=\"ke-art\" aria-hidden=\"true\">🐴</span><span><mark>h</mark>orse</span></button><button class=\"ke-example\" type=\"button\" data-say=\"heart\" aria-label=\"Hear heart\"><span class=\"ke-art\" aria-hidden=\"true\">❤️</span><span><mark>h</mark>eart</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. hat. house. horse. heart."},{"label":"Trace H h.","model":"H h","copy":"Use your finger.","voice":"Use your finger. Trace big aitch. Now trace small aitch."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🎩</span>"},{"id":"i","title":"I i","group":"Letters F to J","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital eye\"><span class=\"ke-tile\">I</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small eye\"><span class=\"ke-tile\">i</span><span>Small</span></button>","copy":"Capital I. Small i.","voice":"Capital eye. Small eye. Tap a letter."},{"label":"Say insect.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"insect\" aria-label=\"Hear insect\"><span class=\"ke-art\" aria-hidden=\"true\">🐛</span><span><mark>i</mark>nsect</span></button>","copy":"I is for insect.","voice":"Listen. insect. Now you say it. insect."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"insect\" aria-label=\"Hear insect\"><span class=\"ke-art\" aria-hidden=\"true\">🐛</span><span><mark>i</mark>nsect</span></button><button class=\"ke-example\" type=\"button\" data-say=\"inbox\" aria-label=\"Hear inbox\"><span class=\"ke-art\" aria-hidden=\"true\">📥</span><span><mark>i</mark>nbox</span></button><button class=\"ke-example\" type=\"button\" data-say=\"ink\" aria-label=\"Hear ink\"><span class=\"ke-art\" aria-hidden=\"true\">🖋️</span><span><mark>i</mark>nk</span></button><button class=\"ke-example\" type=\"button\" data-say=\"injury\" aria-label=\"Hear injury\"><span class=\"ke-art\" aria-hidden=\"true\">🩹</span><span><mark>i</mark>njury</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. insect. inbox. ink. injury."},{"label":"Trace I i.","model":"I i","copy":"Use your finger.","voice":"Use your finger. Trace big eye. Now trace small eye."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🐛</span>"},{"id":"j","title":"J j","group":"Letters F to J","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital jay\"><span class=\"ke-tile\">J</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small jay\"><span class=\"ke-tile\">j</span><span>Small</span></button>","copy":"Capital J. Small j.","voice":"Capital jay. Small jay. Tap a letter."},{"label":"Say jar.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"jar\" aria-label=\"Hear jar\"><span class=\"ke-art\" aria-hidden=\"true\">🫙</span><span><mark>j</mark>ar</span></button>","copy":"J is for jar.","voice":"Listen. jar. Now you say it. jar."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"jar\" aria-label=\"Hear jar\"><span class=\"ke-art\" aria-hidden=\"true\">🫙</span><span><mark>j</mark>ar</span></button><button class=\"ke-example\" type=\"button\" data-say=\"juice\" aria-label=\"Hear juice\"><span class=\"ke-art\" aria-hidden=\"true\">🧃</span><span><mark>j</mark>uice</span></button><button class=\"ke-example\" type=\"button\" data-say=\"jellyfish\" aria-label=\"Hear jellyfish\"><span class=\"ke-art\" aria-hidden=\"true\">🪼</span><span><mark>j</mark>ellyfish</span></button><button class=\"ke-example\" type=\"button\" data-say=\"jaguar\" aria-label=\"Hear jaguar\"><span class=\"ke-art\" aria-hidden=\"true\">🐆</span><span><mark>j</mark>aguar</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. jar. juice. jellyfish. jaguar."},{"label":"Trace J j.","model":"J j","copy":"Use your finger.","voice":"Use your finger. Trace big jay. Now trace small jay."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🫙</span>"},{"id":"k","title":"K k","group":"Letters K to N","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital kay\"><span class=\"ke-tile\">K</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small kay\"><span class=\"ke-tile\">k</span><span>Small</span></button>","copy":"Capital K. Small k.","voice":"Capital kay. Small kay. Tap a letter."},{"label":"Say key.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"key\" aria-label=\"Hear key\"><span class=\"ke-art\" aria-hidden=\"true\">🔑</span><span><mark>k</mark>ey</span></button>","copy":"K is for key.","voice":"Listen. key. Now you say it. key."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"key\" aria-label=\"Hear key\"><span class=\"ke-art\" aria-hidden=\"true\">🔑</span><span><mark>k</mark>ey</span></button><button class=\"ke-example\" type=\"button\" data-say=\"kite\" aria-label=\"Hear kite\"><span class=\"ke-art\" aria-hidden=\"true\">🪁</span><span><mark>k</mark>ite</span></button><button class=\"ke-example\" type=\"button\" data-say=\"koala\" aria-label=\"Hear koala\"><span class=\"ke-art\" aria-hidden=\"true\">🐨</span><span><mark>k</mark>oala</span></button><button class=\"ke-example\" type=\"button\" data-say=\"kangaroo\" aria-label=\"Hear kangaroo\"><span class=\"ke-art\" aria-hidden=\"true\">🦘</span><span><mark>k</mark>angaroo</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. key. kite. koala. kangaroo."},{"label":"Trace K k.","model":"K k","copy":"Use your finger.","voice":"Use your finger. Trace big kay. Now trace small kay."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🔑</span>"},{"id":"l","title":"L l","group":"Letters K to N","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital ell\"><span class=\"ke-tile\">L</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small ell\"><span class=\"ke-tile\">l</span><span>Small</span></button>","copy":"Capital L. Small l.","voice":"Capital ell. Small ell. Tap a letter."},{"label":"Say leaf.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"leaf\" aria-label=\"Hear leaf\"><span class=\"ke-art\" aria-hidden=\"true\">🍃</span><span><mark>l</mark>eaf</span></button>","copy":"L is for leaf.","voice":"Listen. leaf. Now you say it. leaf."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"leaf\" aria-label=\"Hear leaf\"><span class=\"ke-art\" aria-hidden=\"true\">🍃</span><span><mark>l</mark>eaf</span></button><button class=\"ke-example\" type=\"button\" data-say=\"lion\" aria-label=\"Hear lion\"><span class=\"ke-art\" aria-hidden=\"true\">🦁</span><span><mark>l</mark>ion</span></button><button class=\"ke-example\" type=\"button\" data-say=\"lemon\" aria-label=\"Hear lemon\"><span class=\"ke-art\" aria-hidden=\"true\">🍋</span><span><mark>l</mark>emon</span></button><button class=\"ke-example\" type=\"button\" data-say=\"lamp\" aria-label=\"Hear lamp\"><span class=\"ke-art\" aria-hidden=\"true\">💡</span><span><mark>l</mark>amp</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. leaf. lion. lemon. lamp."},{"label":"Trace L l.","model":"L l","copy":"Use your finger.","voice":"Use your finger. Trace big ell. Now trace small ell."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🍃</span>"},{"id":"m","title":"M m","group":"Letters K to N","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital em\"><span class=\"ke-tile\">M</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small em\"><span class=\"ke-tile\">m</span><span>Small</span></button>","copy":"Capital M. Small m.","voice":"Capital em. Small em. Tap a letter."},{"label":"Say moon.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"moon\" aria-label=\"Hear moon\"><span class=\"ke-art\" aria-hidden=\"true\">🌙</span><span><mark>m</mark>oon</span></button>","copy":"M is for moon.","voice":"Listen. moon. Now you say it. moon."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"moon\" aria-label=\"Hear moon\"><span class=\"ke-art\" aria-hidden=\"true\">🌙</span><span><mark>m</mark>oon</span></button><button class=\"ke-example\" type=\"button\" data-say=\"milk\" aria-label=\"Hear milk\"><span class=\"ke-art\" aria-hidden=\"true\">🥛</span><span><mark>m</mark>ilk</span></button><button class=\"ke-example\" type=\"button\" data-say=\"monkey\" aria-label=\"Hear monkey\"><span class=\"ke-art\" aria-hidden=\"true\">🐒</span><span><mark>m</mark>onkey</span></button><button class=\"ke-example\" type=\"button\" data-say=\"mouse\" aria-label=\"Hear mouse\"><span class=\"ke-art\" aria-hidden=\"true\">🐭</span><span><mark>m</mark>ouse</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. moon. milk. monkey. mouse."},{"label":"Trace M m.","model":"M m","copy":"Use your finger.","voice":"Use your finger. Trace big em. Now trace small em."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🌙</span>"},{"id":"n","title":"N n","group":"Letters K to N","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital en\"><span class=\"ke-tile\">N</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small en\"><span class=\"ke-tile\">n</span><span>Small</span></button>","copy":"Capital N. Small n.","voice":"Capital en. Small en. Tap a letter."},{"label":"Say nose.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"nose\" aria-label=\"Hear nose\"><span class=\"ke-art\" aria-hidden=\"true\">👃</span><span><mark>n</mark>ose</span></button>","copy":"N is for nose.","voice":"Listen. nose. Now you say it. nose."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"nose\" aria-label=\"Hear nose\"><span class=\"ke-art\" aria-hidden=\"true\">👃</span><span><mark>n</mark>ose</span></button><button class=\"ke-example\" type=\"button\" data-say=\"nest\" aria-label=\"Hear nest\"><span class=\"ke-art\" aria-hidden=\"true\">🪺</span><span><mark>n</mark>est</span></button><button class=\"ke-example\" type=\"button\" data-say=\"night\" aria-label=\"Hear night\"><span class=\"ke-art\" aria-hidden=\"true\">🌃</span><span><mark>n</mark>ight</span></button><button class=\"ke-example\" type=\"button\" data-say=\"nut\" aria-label=\"Hear nut\"><span class=\"ke-art\" aria-hidden=\"true\">🥜</span><span><mark>n</mark>ut</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. nose. nest. night. nut."},{"label":"Trace N n.","model":"N n","copy":"Use your finger.","voice":"Use your finger. Trace big en. Now trace small en."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">👃</span>"},{"id":"o","title":"O o","group":"Letters O to R","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital oh\"><span class=\"ke-tile\">O</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small oh\"><span class=\"ke-tile\">o</span><span>Small</span></button>","copy":"Capital O. Small o.","voice":"Capital oh. Small oh. Tap a letter."},{"label":"Say octopus.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"octopus\" aria-label=\"Hear octopus\"><span class=\"ke-art\" aria-hidden=\"true\">🐙</span><span><mark>o</mark>ctopus</span></button>","copy":"O is for octopus.","voice":"Listen. octopus. Now you say it. octopus."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"octopus\" aria-label=\"Hear octopus\"><span class=\"ke-art\" aria-hidden=\"true\">🐙</span><span><mark>o</mark>ctopus</span></button><button class=\"ke-example\" type=\"button\" data-say=\"otter\" aria-label=\"Hear otter\"><span class=\"ke-art\" aria-hidden=\"true\">🦦</span><span><mark>o</mark>tter</span></button><button class=\"ke-example\" type=\"button\" data-say=\"orange\" aria-label=\"Hear orange\"><span class=\"ke-art\" aria-hidden=\"true\">🍊</span><span><mark>o</mark>range</span></button><button class=\"ke-example\" type=\"button\" data-say=\"ox\" aria-label=\"Hear ox\"><span class=\"ke-art\" aria-hidden=\"true\">🐂</span><span><mark>o</mark>x</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. octopus. otter. orange. ox."},{"label":"Trace O o.","model":"O o","copy":"Use your finger.","voice":"Use your finger. Trace big oh. Now trace small oh."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🐙</span>"},{"id":"p","title":"P p","group":"Letters O to R","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital pee\"><span class=\"ke-tile\">P</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small pee\"><span class=\"ke-tile\">p</span><span>Small</span></button>","copy":"Capital P. Small p.","voice":"Capital pee. Small pee. Tap a letter."},{"label":"Say pig.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"pig\" aria-label=\"Hear pig\"><span class=\"ke-art\" aria-hidden=\"true\">🐷</span><span><mark>p</mark>ig</span></button>","copy":"P is for pig.","voice":"Listen. pig. Now you say it. pig."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"pig\" aria-label=\"Hear pig\"><span class=\"ke-art\" aria-hidden=\"true\">🐷</span><span><mark>p</mark>ig</span></button><button class=\"ke-example\" type=\"button\" data-say=\"pen\" aria-label=\"Hear pen\"><span class=\"ke-art\" aria-hidden=\"true\">🖊️</span><span><mark>p</mark>en</span></button><button class=\"ke-example\" type=\"button\" data-say=\"pear\" aria-label=\"Hear pear\"><span class=\"ke-art\" aria-hidden=\"true\">🍐</span><span><mark>p</mark>ear</span></button><button class=\"ke-example\" type=\"button\" data-say=\"parrot\" aria-label=\"Hear parrot\"><span class=\"ke-art\" aria-hidden=\"true\">🦜</span><span><mark>p</mark>arrot</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. pig. pen. pear. parrot."},{"label":"Trace P p.","model":"P p","copy":"Use your finger.","voice":"Use your finger. Trace big pee. Now trace small pee."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🐷</span>"},{"id":"q","title":"Q q","group":"Letters O to R","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital cue\"><span class=\"ke-tile\">Q</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small cue\"><span class=\"ke-tile\">q</span><span>Small</span></button>","copy":"Capital Q. Small q.","voice":"Capital cue. Small cue. Tap a letter."},{"label":"Say queen.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"queen\" aria-label=\"Hear queen\"><span class=\"ke-art\" aria-hidden=\"true\">👑</span><span><mark>qu</mark>een</span></button>","copy":"Queen starts with qu.","voice":"Listen. queen. Now you say it. queen."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"queen\" aria-label=\"Hear queen\"><span class=\"ke-art\" aria-hidden=\"true\">👑</span><span><mark>qu</mark>een</span></button><button class=\"ke-example\" type=\"button\" data-say=\"question\" aria-label=\"Hear question\"><span class=\"ke-art\" aria-hidden=\"true\">❓</span><span><mark>qu</mark>estion</span></button><button class=\"ke-example\" type=\"button\" data-say=\"quilt\" aria-label=\"Hear quilt\"><span class=\"ke-art\" aria-hidden=\"true\">🛏️</span><span><mark>qu</mark>ilt</span></button><button class=\"ke-example\" type=\"button\" data-say=\"quill\" aria-label=\"Hear quill\"><span class=\"ke-art\" aria-hidden=\"true\">🪶</span><span><mark>qu</mark>ill</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. queen. question. quilt. quill."},{"label":"Trace Q q.","model":"Q q","copy":"Use your finger.","voice":"Use your finger. Trace big cue. Now trace small cue."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">👑</span>"},{"id":"r","title":"R r","group":"Letters O to R","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital are\"><span class=\"ke-tile\">R</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small are\"><span class=\"ke-tile\">r</span><span>Small</span></button>","copy":"Capital R. Small r.","voice":"Capital are. Small are. Tap a letter."},{"label":"Say rabbit.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"rabbit\" aria-label=\"Hear rabbit\"><span class=\"ke-art\" aria-hidden=\"true\">🐇</span><span><mark>r</mark>abbit</span></button>","copy":"R is for rabbit.","voice":"Listen. rabbit. Now you say it. rabbit."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"rabbit\" aria-label=\"Hear rabbit\"><span class=\"ke-art\" aria-hidden=\"true\">🐇</span><span><mark>r</mark>abbit</span></button><button class=\"ke-example\" type=\"button\" data-say=\"rainbow\" aria-label=\"Hear rainbow\"><span class=\"ke-art\" aria-hidden=\"true\">🌈</span><span><mark>r</mark>ainbow</span></button><button class=\"ke-example\" type=\"button\" data-say=\"rocket\" aria-label=\"Hear rocket\"><span class=\"ke-art\" aria-hidden=\"true\">🚀</span><span><mark>r</mark>ocket</span></button><button class=\"ke-example\" type=\"button\" data-say=\"rose\" aria-label=\"Hear rose\"><span class=\"ke-art\" aria-hidden=\"true\">🌹</span><span><mark>r</mark>ose</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. rabbit. rainbow. rocket. rose."},{"label":"Trace R r.","model":"R r","copy":"Use your finger.","voice":"Use your finger. Trace big are. Now trace small are."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🐇</span>"},{"id":"s","title":"S s","group":"Letters S to V","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital ess\"><span class=\"ke-tile\">S</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small ess\"><span class=\"ke-tile\">s</span><span>Small</span></button>","copy":"Capital S. Small s.","voice":"Capital ess. Small ess. Tap a letter."},{"label":"Say sun.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"sun\" aria-label=\"Hear sun\"><span class=\"ke-art\" aria-hidden=\"true\">☀️</span><span><mark>s</mark>un</span></button>","copy":"S is for sun.","voice":"Listen. sun. Now you say it. sun."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"sun\" aria-label=\"Hear sun\"><span class=\"ke-art\" aria-hidden=\"true\">☀️</span><span><mark>s</mark>un</span></button><button class=\"ke-example\" type=\"button\" data-say=\"snake\" aria-label=\"Hear snake\"><span class=\"ke-art\" aria-hidden=\"true\">🐍</span><span><mark>s</mark>nake</span></button><button class=\"ke-example\" type=\"button\" data-say=\"star\" aria-label=\"Hear star\"><span class=\"ke-art\" aria-hidden=\"true\">⭐</span><span><mark>s</mark>tar</span></button><button class=\"ke-example\" type=\"button\" data-say=\"socks\" aria-label=\"Hear socks\"><span class=\"ke-art\" aria-hidden=\"true\">🧦</span><span><mark>s</mark>ocks</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. sun. snake. star. socks."},{"label":"Trace S s.","model":"S s","copy":"Use your finger.","voice":"Use your finger. Trace big ess. Now trace small ess."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">☀️</span>"},{"id":"t","title":"T t","group":"Letters S to V","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital tee\"><span class=\"ke-tile\">T</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small tee\"><span class=\"ke-tile\">t</span><span>Small</span></button>","copy":"Capital T. Small t.","voice":"Capital tee. Small tee. Tap a letter."},{"label":"Say tiger.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"tiger\" aria-label=\"Hear tiger\"><span class=\"ke-art\" aria-hidden=\"true\">🐯</span><span><mark>t</mark>iger</span></button>","copy":"T is for tiger.","voice":"Listen. tiger. Now you say it. tiger."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"tiger\" aria-label=\"Hear tiger\"><span class=\"ke-art\" aria-hidden=\"true\">🐯</span><span><mark>t</mark>iger</span></button><button class=\"ke-example\" type=\"button\" data-say=\"turtle\" aria-label=\"Hear turtle\"><span class=\"ke-art\" aria-hidden=\"true\">🐢</span><span><mark>t</mark>urtle</span></button><button class=\"ke-example\" type=\"button\" data-say=\"tomato\" aria-label=\"Hear tomato\"><span class=\"ke-art\" aria-hidden=\"true\">🍅</span><span><mark>t</mark>omato</span></button><button class=\"ke-example\" type=\"button\" data-say=\"train\" aria-label=\"Hear train\"><span class=\"ke-art\" aria-hidden=\"true\">🚂</span><span><mark>t</mark>rain</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. tiger. turtle. tomato. train."},{"label":"Trace T t.","model":"T t","copy":"Use your finger.","voice":"Use your finger. Trace big tee. Now trace small tee."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🐯</span>"},{"id":"u","title":"U u","group":"Letters S to V","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital you\"><span class=\"ke-tile\">U</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small you\"><span class=\"ke-tile\">u</span><span>Small</span></button>","copy":"Capital U. Small u.","voice":"Capital you. Small you. Tap a letter."},{"label":"Say umbrella.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"umbrella\" aria-label=\"Hear umbrella\"><span class=\"ke-art\" aria-hidden=\"true\">☂️</span><span><mark>u</mark>mbrella</span></button>","copy":"U is for umbrella.","voice":"Listen. umbrella. Now you say it. umbrella."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"umbrella\" aria-label=\"Hear umbrella\"><span class=\"ke-art\" aria-hidden=\"true\">☂️</span><span><mark>u</mark>mbrella</span></button><button class=\"ke-example\" type=\"button\" data-say=\"up\" aria-label=\"Hear up\"><span class=\"ke-art\" aria-hidden=\"true\">⬆️</span><span><mark>u</mark>p</span></button><button class=\"ke-example\" type=\"button\" data-say=\"unlock\" aria-label=\"Hear unlock\"><span class=\"ke-art\" aria-hidden=\"true\">🔓</span><span><mark>u</mark>nlock</span></button><button class=\"ke-example\" type=\"button\" data-say=\"uphill\" aria-label=\"Hear uphill\"><span class=\"ke-art\" aria-hidden=\"true\">🆙</span><span><mark>u</mark>phill</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. umbrella. up. unlock. uphill."},{"label":"Trace U u.","model":"U u","copy":"Use your finger.","voice":"Use your finger. Trace big you. Now trace small you."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">☂️</span>"},{"id":"v","title":"V v","group":"Letters S to V","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital vee\"><span class=\"ke-tile\">V</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small vee\"><span class=\"ke-tile\">v</span><span>Small</span></button>","copy":"Capital V. Small v.","voice":"Capital vee. Small vee. Tap a letter."},{"label":"Say violin.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"violin\" aria-label=\"Hear violin\"><span class=\"ke-art\" aria-hidden=\"true\">🎻</span><span><mark>v</mark>iolin</span></button>","copy":"V is for violin.","voice":"Listen. violin. Now you say it. violin."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"violin\" aria-label=\"Hear violin\"><span class=\"ke-art\" aria-hidden=\"true\">🎻</span><span><mark>v</mark>iolin</span></button><button class=\"ke-example\" type=\"button\" data-say=\"van\" aria-label=\"Hear van\"><span class=\"ke-art\" aria-hidden=\"true\">🚐</span><span><mark>v</mark>an</span></button><button class=\"ke-example\" type=\"button\" data-say=\"volcano\" aria-label=\"Hear volcano\"><span class=\"ke-art\" aria-hidden=\"true\">🌋</span><span><mark>v</mark>olcano</span></button><button class=\"ke-example\" type=\"button\" data-say=\"vase\" aria-label=\"Hear vase\"><span class=\"ke-art\" aria-hidden=\"true\">🏺</span><span><mark>v</mark>ase</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. violin. van. volcano. vase."},{"label":"Trace V v.","model":"V v","copy":"Use your finger.","voice":"Use your finger. Trace big vee. Now trace small vee."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🎻</span>"},{"id":"w","title":"W w","group":"Letters W to Z","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital double-you\"><span class=\"ke-tile\">W</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small double-you\"><span class=\"ke-tile\">w</span><span>Small</span></button>","copy":"Capital W. Small w.","voice":"Capital double-you. Small double-you. Tap a letter."},{"label":"Say whale.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"whale\" aria-label=\"Hear whale\"><span class=\"ke-art\" aria-hidden=\"true\">🐳</span><span><mark>w</mark>hale</span></button>","copy":"W is for whale.","voice":"Listen. whale. Now you say it. whale."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"whale\" aria-label=\"Hear whale\"><span class=\"ke-art\" aria-hidden=\"true\">🐳</span><span><mark>w</mark>hale</span></button><button class=\"ke-example\" type=\"button\" data-say=\"wave\" aria-label=\"Hear wave\"><span class=\"ke-art\" aria-hidden=\"true\">🌊</span><span><mark>w</mark>ave</span></button><button class=\"ke-example\" type=\"button\" data-say=\"watermelon\" aria-label=\"Hear watermelon\"><span class=\"ke-art\" aria-hidden=\"true\">🍉</span><span><mark>w</mark>atermelon</span></button><button class=\"ke-example\" type=\"button\" data-say=\"web\" aria-label=\"Hear web\"><span class=\"ke-art\" aria-hidden=\"true\">🕸️</span><span><mark>w</mark>eb</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. whale. wave. watermelon. web."},{"label":"Trace W w.","model":"W w","copy":"Use your finger.","voice":"Use your finger. Trace big double-you. Now trace small double-you."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🐳</span>"},{"id":"x","title":"X x","group":"Letters W to Z","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital ex\"><span class=\"ke-tile\">X</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small ex\"><span class=\"ke-tile\">x</span><span>Small</span></button>","copy":"Capital X. Small x.","voice":"Capital ex. Small ex. Tap a letter."},{"label":"Say box.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"box\" aria-label=\"Hear box\"><span class=\"ke-art\" aria-hidden=\"true\">📦</span><span>bo<mark>x</mark></span></button>","copy":"Box ends with x.","voice":"Listen. box. Now you say it. box."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"box\" aria-label=\"Hear box\"><span class=\"ke-art\" aria-hidden=\"true\">📦</span><span>bo<mark>x</mark></span></button><button class=\"ke-example\" type=\"button\" data-say=\"fox\" aria-label=\"Hear fox\"><span class=\"ke-art\" aria-hidden=\"true\">🦊</span><span>fo<mark>x</mark></span></button><button class=\"ke-example\" type=\"button\" data-say=\"six\" aria-label=\"Hear six\"><span class=\"ke-art\" aria-hidden=\"true\">6️⃣</span><span>si<mark>x</mark></span></button><button class=\"ke-example\" type=\"button\" data-say=\"mix\" aria-label=\"Hear mix\"><span class=\"ke-art\" aria-hidden=\"true\">🥣</span><span>mi<mark>x</mark></span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. box. fox. six. mix."},{"label":"Trace X x.","model":"X x","copy":"Use your finger.","voice":"Use your finger. Trace big ex. Now trace small ex."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">📦</span>"},{"id":"y","title":"Y y","group":"Letters W to Z","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital why\"><span class=\"ke-tile\">Y</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small why\"><span class=\"ke-tile\">y</span><span>Small</span></button>","copy":"Capital Y. Small y.","voice":"Capital why. Small why. Tap a letter."},{"label":"Say yarn.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"yarn\" aria-label=\"Hear yarn\"><span class=\"ke-art\" aria-hidden=\"true\">🧶</span><span><mark>y</mark>arn</span></button>","copy":"Y is for yarn.","voice":"Listen. yarn. Now you say it. yarn."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"yarn\" aria-label=\"Hear yarn\"><span class=\"ke-art\" aria-hidden=\"true\">🧶</span><span><mark>y</mark>arn</span></button><button class=\"ke-example\" type=\"button\" data-say=\"yellow\" aria-label=\"Hear yellow\"><span class=\"ke-art\" aria-hidden=\"true\">🟡</span><span><mark>y</mark>ellow</span></button><button class=\"ke-example\" type=\"button\" data-say=\"yo-yo\" aria-label=\"Hear yo-yo\"><span class=\"ke-art\" aria-hidden=\"true\">🪀</span><span><mark>y</mark>o-yo</span></button><button class=\"ke-example\" type=\"button\" data-say=\"yawn\" aria-label=\"Hear yawn\"><span class=\"ke-art\" aria-hidden=\"true\">🥱</span><span><mark>y</mark>awn</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. yarn. yellow. yo-yo. yawn."},{"label":"Trace Y y.","model":"Y y","copy":"Use your finger.","voice":"Use your finger. Trace big why. Now trace small why."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🧶</span>"},{"id":"z","title":"Z z","group":"Letters W to Z","steps":[{"label":"Tap a letter.","model":"<button class=\"ke-form\" type=\"button\" data-say=\"Capital zed\"><span class=\"ke-tile\">Z</span><span>Capital</span></button><button class=\"ke-form\" type=\"button\" data-say=\"Small zed\"><span class=\"ke-tile\">z</span><span>Small</span></button>","copy":"Capital Z. Small z.","voice":"Capital zed. Small zed. Tap a letter."},{"label":"Say zebra.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"zebra\" aria-label=\"Hear zebra\"><span class=\"ke-art\" aria-hidden=\"true\">🦓</span><span><mark>z</mark>ebra</span></button>","copy":"Z is for zebra.","voice":"Listen. zebra. Now you say it. zebra."},{"label":"Tap a picture.","model":"<button class=\"ke-example\" type=\"button\" data-say=\"zebra\" aria-label=\"Hear zebra\"><span class=\"ke-art\" aria-hidden=\"true\">🦓</span><span><mark>z</mark>ebra</span></button><button class=\"ke-example\" type=\"button\" data-say=\"zip\" aria-label=\"Hear zip\"><span class=\"ke-art\" aria-hidden=\"true\">🤐</span><span><mark>z</mark>ip</span></button><button class=\"ke-example\" type=\"button\" data-say=\"zero\" aria-label=\"Hear zero\"><span class=\"ke-art\" aria-hidden=\"true\">0️⃣</span><span><mark>z</mark>ero</span></button><button class=\"ke-example\" type=\"button\" data-say=\"zigzag\" aria-label=\"Hear zigzag\"><span class=\"ke-art\" aria-hidden=\"true\">🏁</span><span><mark>z</mark>igzag</span></button>","copy":"Say it with me.","voice":"Tap a picture. Say it with me. zebra. zip. zero. zigzag."},{"label":"Trace Z z.","model":"Z z","copy":"Use your finger.","voice":"Use your finger. Trace big zed. Now trace small zed."}],"tag":"<span class=\"ke-art\" aria-hidden=\"true\">🦓</span>"},{"id":"blend0","title":"Two-letter words","group":"Build words","steps":[{"label":"Slide and read","model":"<span class=\"ke-tile\">a</span><span class=\"ke-tile\">t</span>","copy":"Tap the arrow. Say the word.","voice":"Tap the arrow. Say at. Your turn."},{"label":"Slide and read","model":"<span class=\"ke-tile\">i</span><span class=\"ke-tile\">t</span>","copy":"Tap the arrow. Say the word.","voice":"Tap the arrow. Say it. Your turn."},{"label":"Slide and read","model":"<span class=\"ke-tile\">i</span><span class=\"ke-tile\">n</span>","copy":"Tap the arrow. Say the word.","voice":"Tap the arrow. Say in. Your turn."},{"label":"Slide and read","model":"<span class=\"ke-tile\">o</span><span class=\"ke-tile\">n</span>","copy":"Tap the arrow. Say the word.","voice":"Tap the arrow. Say on. Your turn."}],"tag":"🧩"},{"id":"blend1","title":"The -at family","group":"Build words","steps":[{"label":"c + at","model":"<span class=\"ke-tile\">c</span><span class=\"ke-tile\">a</span><span class=\"ke-tile\">t</span>","copy":"Say cat. Hear the ending.","voice":"Tap the arrow. Say cat. Your turn."},{"label":"b + at","model":"<span class=\"ke-tile\">b</span><span class=\"ke-tile\">a</span><span class=\"ke-tile\">t</span>","copy":"Say bat. Hear the ending.","voice":"Tap the arrow. Say bat. Your turn."},{"label":"m + at","model":"<span class=\"ke-tile\">m</span><span class=\"ke-tile\">a</span><span class=\"ke-tile\">t</span>","copy":"Say mat. Hear the ending.","voice":"Tap the arrow. Say mat. Your turn."},{"label":"h + at","model":"<span class=\"ke-tile\">h</span><span class=\"ke-tile\">a</span><span class=\"ke-tile\">t</span>","copy":"Say hat. Hear the ending.","voice":"Tap the arrow. Say hat. Your turn."}],"tag":"🧩"},{"id":"blend7","title":"The -an family","group":"Build words","steps":[{"label":"f + an","model":"<span class=\"ke-tile\">f</span><span class=\"ke-tile\">a</span><span class=\"ke-tile\">n</span>","copy":"Say fan. Hear the ending.","voice":"Tap the arrow. Say fan. Your turn."},{"label":"m + an","model":"<span class=\"ke-tile\">m</span><span class=\"ke-tile\">a</span><span class=\"ke-tile\">n</span>","copy":"Say man. Hear the ending.","voice":"Tap the arrow. Say man. Your turn."},{"label":"p + an","model":"<span class=\"ke-tile\">p</span><span class=\"ke-tile\">a</span><span class=\"ke-tile\">n</span>","copy":"Say pan. Hear the ending.","voice":"Tap the arrow. Say pan. Your turn."},{"label":"c + an","model":"<span class=\"ke-tile\">c</span><span class=\"ke-tile\">a</span><span class=\"ke-tile\">n</span>","copy":"Say can. Hear the ending.","voice":"Tap the arrow. Say can. Your turn."}],"tag":"🧩"},{"id":"blend3","title":"The -og family","group":"Build words","steps":[{"label":"d + og","model":"<span class=\"ke-tile\">d</span><span class=\"ke-tile\">o</span><span class=\"ke-tile\">g</span>","copy":"Say dog. Hear the ending.","voice":"Tap the arrow. Say dog. Your turn."},{"label":"l + og","model":"<span class=\"ke-tile\">l</span><span class=\"ke-tile\">o</span><span class=\"ke-tile\">g</span>","copy":"Say log. Hear the ending.","voice":"Tap the arrow. Say log. Your turn."},{"label":"f + og","model":"<span class=\"ke-tile\">f</span><span class=\"ke-tile\">o</span><span class=\"ke-tile\">g</span>","copy":"Say fog. Hear the ending.","voice":"Tap the arrow. Say fog. Your turn."},{"label":"j + og","model":"<span class=\"ke-tile\">j</span><span class=\"ke-tile\">o</span><span class=\"ke-tile\">g</span>","copy":"Say jog. Hear the ending.","voice":"Tap the arrow. Say jog. Your turn."}],"tag":"🧩"},{"id":"blend4","title":"The -ig family","group":"Build words","steps":[{"label":"p + ig","model":"<span class=\"ke-tile\">p</span><span class=\"ke-tile\">i</span><span class=\"ke-tile\">g</span>","copy":"Say pig. Hear the ending.","voice":"Tap the arrow. Say pig. Your turn."},{"label":"b + ig","model":"<span class=\"ke-tile\">b</span><span class=\"ke-tile\">i</span><span class=\"ke-tile\">g</span>","copy":"Say big. Hear the ending.","voice":"Tap the arrow. Say big. Your turn."},{"label":"d + ig","model":"<span class=\"ke-tile\">d</span><span class=\"ke-tile\">i</span><span class=\"ke-tile\">g</span>","copy":"Say dig. Hear the ending.","voice":"Tap the arrow. Say dig. Your turn."},{"label":"w + ig","model":"<span class=\"ke-tile\">w</span><span class=\"ke-tile\">i</span><span class=\"ke-tile\">g</span>","copy":"Say wig. Hear the ending.","voice":"Tap the arrow. Say wig. Your turn."}],"tag":"🧩"},{"id":"blend5","title":"The -en family","group":"Build words","steps":[{"label":"h + en","model":"<span class=\"ke-tile\">h</span><span class=\"ke-tile\">e</span><span class=\"ke-tile\">n</span>","copy":"Say hen. Hear the ending.","voice":"Tap the arrow. Say hen. Your turn."},{"label":"p + en","model":"<span class=\"ke-tile\">p</span><span class=\"ke-tile\">e</span><span class=\"ke-tile\">n</span>","copy":"Say pen. Hear the ending.","voice":"Tap the arrow. Say pen. Your turn."},{"label":"t + en","model":"<span class=\"ke-tile\">t</span><span class=\"ke-tile\">e</span><span class=\"ke-tile\">n</span>","copy":"Say ten. Hear the ending.","voice":"Tap the arrow. Say ten. Your turn."},{"label":"m + en","model":"<span class=\"ke-tile\">m</span><span class=\"ke-tile\">e</span><span class=\"ke-tile\">n</span>","copy":"Say men. Hear the ending.","voice":"Tap the arrow. Say men. Your turn."}],"tag":"🧩"},{"id":"blend6","title":"The -un family","group":"Build words","steps":[{"label":"s + un","model":"<span class=\"ke-tile\">s</span><span class=\"ke-tile\">u</span><span class=\"ke-tile\">n</span>","copy":"Say sun. Hear the ending.","voice":"Tap the arrow. Say sun. Your turn."},{"label":"f + un","model":"<span class=\"ke-tile\">f</span><span class=\"ke-tile\">u</span><span class=\"ke-tile\">n</span>","copy":"Say fun. Hear the ending.","voice":"Tap the arrow. Say fun. Your turn."},{"label":"r + un","model":"<span class=\"ke-tile\">r</span><span class=\"ke-tile\">u</span><span class=\"ke-tile\">n</span>","copy":"Say run. Hear the ending.","voice":"Tap the arrow. Say run. Your turn."},{"label":"b + un","model":"<span class=\"ke-tile\">b</span><span class=\"ke-tile\">u</span><span class=\"ke-tile\">n</span>","copy":"Say bun. Hear the ending.","voice":"Tap the arrow. Say bun. Your turn."}],"tag":"🧩"},{"id":"blend2","title":"Mixed words","group":"Build words","steps":[{"label":"Slide and read","model":"<span class=\"ke-tile\">c</span><span class=\"ke-tile\">a</span><span class=\"ke-tile\">t</span>","copy":"Tap the arrow. Say the word.","voice":"Tap the arrow. Say cat. Your turn."},{"label":"Slide and read","model":"<span class=\"ke-tile\">d</span><span class=\"ke-tile\">o</span><span class=\"ke-tile\">g</span>","copy":"Tap the arrow. Say the word.","voice":"Tap the arrow. Say dog. Your turn."},{"label":"Slide and read","model":"<span class=\"ke-tile\">c</span><span class=\"ke-tile\">o</span><span class=\"ke-tile\">t</span>","copy":"Tap the arrow. Say the word.","voice":"Tap the arrow. Say cot. Your turn."},{"label":"Slide and read","model":"<span class=\"ke-tile\">p</span><span class=\"ke-tile\">i</span><span class=\"ke-tile\">g</span>","copy":"Tap the arrow. Say the word.","voice":"Tap the arrow. Say pig. Your turn."}],"tag":"🧩"},{"id":"blend8","title":"More mixed words","group":"Build words","steps":[{"label":"Slide and read","model":"<span class=\"ke-tile\">c</span><span class=\"ke-tile\">u</span><span class=\"ke-tile\">p</span>","copy":"Tap the arrow. Say the word.","voice":"Tap the arrow. Say cup. Your turn."},{"label":"Slide and read","model":"<span class=\"ke-tile\">p</span><span class=\"ke-tile\">i</span><span class=\"ke-tile\">n</span>","copy":"Tap the arrow. Say the word.","voice":"Tap the arrow. Say pin. Your turn."},{"label":"Slide and read","model":"<span class=\"ke-tile\">r</span><span class=\"ke-tile\">e</span><span class=\"ke-tile\">d</span>","copy":"Tap the arrow. Say the word.","voice":"Tap the arrow. Say red. Your turn."},{"label":"Slide and read","model":"<span class=\"ke-tile\">j</span><span class=\"ke-tile\">a</span><span class=\"ke-tile\">m</span>","copy":"Tap the arrow. Say the word.","voice":"Tap the arrow. Say jam. Your turn."}],"tag":"🧩"},{"id":"pictures","title":"Picture words","group":"Reading together","steps":[{"label":"Read with me.","model":"<span>🚌</span><button type=\"button\" class=\"ke-form\" data-say=\"bus\">bus</button>","copy":"Tap the words.","voice":"bus Your turn."},{"label":"Read with me.","model":"<span>🌳</span><button type=\"button\" class=\"ke-form\" data-say=\"tree\">tree</button>","copy":"Tap the words.","voice":"tree Your turn."},{"label":"Read with me.","model":"<span>🧢</span><button type=\"button\" class=\"ke-form\" data-say=\"cap\">cap</button>","copy":"Tap the words.","voice":"cap Your turn."},{"label":"Read with me.","model":"<span>🛏️</span><button type=\"button\" class=\"ke-form\" data-say=\"bed\">bed</button>","copy":"Tap the words.","voice":"bed Your turn."},{"label":"Read with me.","model":"<span>⚽</span><button type=\"button\" class=\"ke-form\" data-say=\"ball\">ball</button>","copy":"Tap the words.","voice":"ball Your turn."},{"label":"Read with me.","model":"<span>🥛</span><button type=\"button\" class=\"ke-form\" data-say=\"milk\">milk</button>","copy":"Tap the words.","voice":"milk Your turn."}],"tag":"🐱"},{"id":"phrases","title":"Little phrases","group":"Reading together","steps":[{"label":"Read with me.","model":"<span>⭐</span><button type=\"button\" class=\"ke-form\" data-say=\"one star\">one star</button>","copy":"Tap the words.","voice":"one star Your turn."},{"label":"Read with me.","model":"<span>⭐⭐</span><button type=\"button\" class=\"ke-form\" data-say=\"two stars\">two stars</button>","copy":"Tap the words.","voice":"two stars Your turn."},{"label":"Read with me.","model":"<span>🍐</span><button type=\"button\" class=\"ke-form\" data-say=\"one pear\">one pear</button>","copy":"Tap the words.","voice":"one pear Your turn."},{"label":"Read with me.","model":"<span>🍐🍐</span><button type=\"button\" class=\"ke-form\" data-say=\"two pears\">two pears</button>","copy":"Tap the words.","voice":"two pears Your turn."},{"label":"Read with me.","model":"<span>🔑</span><button type=\"button\" class=\"ke-form\" data-say=\"one key\">one key</button>","copy":"Tap the words.","voice":"one key Your turn."},{"label":"Read with me.","model":"<span>🔑🔑</span><button type=\"button\" class=\"ke-form\" data-say=\"two keys\">two keys</button>","copy":"Tap the words.","voice":"two keys Your turn."}],"tag":"🍎"},{"id":"read","title":"I can read","group":"Reading together","steps":[{"label":"Read with me.","model":"<span>🌙</span><button type=\"button\" class=\"ke-form\" data-say=\"Look at the moon.\">Look at the moon.</button>","copy":"Tap the words.","voice":"Look at the moon. Your turn."},{"label":"Read with me.","model":"<span>🚗</span><button type=\"button\" class=\"ke-form\" data-say=\"Look at the car.\">Look at the car.</button>","copy":"Tap the words.","voice":"Look at the car. Your turn."},{"label":"Read with me.","model":"<span>🧦</span><button type=\"button\" class=\"ke-form\" data-say=\"Look at the socks.\">Look at the socks.</button>","copy":"Tap the words.","voice":"Look at the socks. Your turn."},{"label":"Read with me.","model":"<span>🪁</span><button type=\"button\" class=\"ke-form\" data-say=\"Look at the kite.\">Look at the kite.</button>","copy":"Tap the words.","voice":"Look at the kite. Your turn."},{"label":"Read with me.","model":"<span>🌸</span><button type=\"button\" class=\"ke-form\" data-say=\"Look at the flower.\">Look at the flower.</button>","copy":"Tap the words.","voice":"Look at the flower. Your turn."},{"label":"Read with me.","model":"<span>🚲</span><button type=\"button\" class=\"ke-form\" data-say=\"Look at the bike.\">Look at the bike.</button>","copy":"Tap the words.","voice":"Look at the bike. Your turn."}],"tag":"📖"},{"id":"ideas","title":"Sentences","group":"Words to messages","steps":[{"label":"Who?","model":"🐶 The dog","copy":"Say dog.","voice":"🐶 The dog. Say dog."},{"label":"What happens?","model":"The dog <mark>runs.</mark>","copy":"Run like a dog!","voice":"The dog runs.. Run like a dog!"},{"label":"Tap the words","model":"<mark>Sam</mark> <mark>can</mark> <mark>sit.</mark>","copy":"Tap each word.","voice":"Sam can sit.. Tap each word."},{"label":"Your turn","model":"The cat …","copy":"Say it. The cat sleeps.","voice":"The cat …. Say it. The cat sleeps."}],"tag":"💬"},{"id":"names","title":"Capital letters","group":"Words to messages","steps":[{"label":"Meet Sam","model":"<mark>S</mark>am","copy":"Sam is a name. Start it with a capital S.","voice":"Sam. Sam is a name. Start it with a capital S."},{"label":"Start a sentence","model":"<mark>T</mark>he cat sits.","copy":"Start with a big T.","voice":"The cat sits.. Start with a big T."},{"label":"Keep the capital","model":"<mark>W</mark>e see <mark>P</mark>ip.","copy":"Pip starts with a big P.","voice":"We see Pip.. Pip starts with a big P."},{"label":"A word for me","model":"Sam and <mark>I</mark> sit.","copy":"Always write the word I as a capital.","voice":"Sam and I sit.. Always write the word I as a capital."}],"tag":"🔠"},{"id":"dots","title":"Full stops","group":"Words to messages","steps":[{"label":"Find the dot","model":"Pip sits<mark>.</mark>","copy":"See the dot? That’s a full stop.","voice":"Pip sits.. See the dot? That’s a full stop."},{"label":"Find the full stop","model":"The pig runs<mark>.</mark>","copy":"Read to the last word. Put one dot after runs.","voice":"The pig runs.. Read to the last word. Put one dot after runs."},{"label":"Two ideas","model":"I run<mark>.</mark> I sit<mark>.</mark>","copy":"Tap the air when each idea ends.","voice":"I run. I sit.. Tap the air when each idea ends."},{"label":"Ask or tell","model":"Is it a cat?","copy":"A question gets a question mark. It is a cat gets a full stop.","voice":"Is it a cat?. A question gets a question mark. It is a cat gets a full stop."}],"tag":"🟠"},{"id":"write","title":"Early writing","group":"Words to messages","steps":[{"label":"Draw first","model":"☀️","copy":"Draw a sun. Tell someone about your picture.","voice":"☀️. Draw a sun. Tell someone about your picture."},{"label":"Give it a label","model":"sun","copy":"Say sun. Listen for each sound. Copy the letters one by one.","voice":"sun. Say sun. Listen for each sound. Copy the letters one by one."},{"label":"Make a message","model":"To Sam","copy":"Choose a friend. Write their name after To.","voice":"To Sam. Choose a friend. Write their name after To."},{"label":"Read it back","model":"I like you.","copy":"Copy the words. Leave a gap.","voice":"I like you.. Copy the words. Leave a gap."}],"tag":"✏️"}],"letters":{"a":["apple","ant","axe","alligator"],"b":["ball","bear","bus","boat"],"c":["cat","car","cup","cow"],"d":["dog","duck","door","drum"],"e":["egg","elephant","envelope","elf"],"f":["fish","frog","feather","fire"],"g":["goat","grapes","gift","gorilla"],"h":["hat","house","horse","heart"],"i":["insect","inbox","ink","injury"],"j":["jar","juice","jellyfish","jaguar"],"k":["key","kite","koala","kangaroo"],"l":["leaf","lion","lemon","lamp"],"m":["moon","milk","monkey","mouse"],"n":["nose","nest","night","nut"],"o":["octopus","otter","orange","ox"],"p":["pig","pen","pear","parrot"],"r":["rabbit","rainbow","rocket","rose"],"s":["sun","snake","star","socks"],"t":["tiger","turtle","tomato","train"],"u":["umbrella","up","unlock","uphill"],"v":["violin","van","volcano","vase"],"w":["whale","wave","watermelon","web"],"x":["box","fox","six","mix"],"y":["yarn","yellow","yo-yo","yawn"],"z":["zebra","zip","zero","zigzag"],"q":["queen","question","quilt","quill"]},"icons":{"mat":"🟫","pin":"📌","cot":"🛏️","hen":"🐔","red":"🔴","bat":"🦇","fan":"🪭","leg":"🦵","jam":"🫙","wet":"💦","run":"🏃","tap":"🚰","sit":"🪑","pan":"🍳","pat":"👋","sat":"🪑","at":"📍","apple":"🍎","ant":"🐜","axe":"🪓","alligator":"🐊","ball":"⚽","bear":"🐻","bus":"🚌","boat":"🛶","cat":"🐱","car":"🚗","cup":"☕","cow":"🐄","dog":"🐶","duck":"🦆","door":"🚪","drum":"🥁","egg":"🥚","elephant":"🐘","envelope":"✉️","elf":"🧝","fish":"🐟","frog":"🐸","feather":"🪶","fire":"🔥","goat":"🐐","grapes":"🍇","gift":"🎁","gorilla":"🦍","hat":"🎩","house":"🏠","horse":"🐴","heart":"❤️","insect":"🐛","inbox":"📥","ink":"🖋️","injury":"🩹","jar":"🫙","juice":"🧃","jellyfish":"🪼","jaguar":"🐆","key":"🔑","kite":"🪁","koala":"🐨","kangaroo":"🦘","leaf":"🍃","lion":"🦁","lemon":"🍋","lamp":"💡","moon":"🌙","milk":"🥛","monkey":"🐒","mouse":"🐭","nose":"👃","nest":"🪺","night":"🌃","nut":"🥜","octopus":"🐙","otter":"🦦","orange":"🍊","ox":"🐂","pig":"🐷","pen":"🖊️","pear":"🍐","parrot":"🦜","rabbit":"🐇","rainbow":"🌈","rocket":"🚀","rose":"🌹","sun":"☀️","snake":"🐍","star":"⭐","socks":"🧦","tiger":"🐯","turtle":"🐢","tomato":"🍅","train":"🚂","umbrella":"☂️","up":"⬆️","unlock":"🔓","uphill":"🆙","violin":"🎻","van":"🚐","volcano":"🌋","vase":"🏺","whale":"🐳","wave":"🌊","watermelon":"🍉","web":"🕸️","box":"📦","fox":"🦊","six":"6️⃣","mix":"🥣","yarn":"🧶","yellow":"🟡","yo-yo":"🪀","yawn":"🥱","zebra":"🦓","zip":"🤐","zero":"0️⃣","zigzag":"🏁","queen":"👑","question":"❓","quilt":"🛏️","quill":"🪶"},"blends":[[["at","it","in","on"],["at","it","in","on","at"]],[["cat","bat","mat","hat"],["cat","bat","mat","hat","cat"]],[["fan","man","pan","can"],["fan","man","pan","can","fan"]],[["dog","log","fog","jog"],["dog","log","fog","jog","dog"]],[["pig","big","dig","wig"],["pig","big","dig","wig","pig"]],[["hen","pen","ten","men"],["hen","pen","ten","men","hen"]],[["sun","fun","run","bun"],["sun","fun","run","bun","sun"]],[["cat","dog","cot","pig"],["cat","dog","cot","pig","cat"]],[["cup","pin","red","jam"],["cup","pin","red","jam","cup"]]],"blendIds":["blend0","blend1","blend7","blend3","blend4","blend5","blend6","blend2","blend8"],"alphabet":"abcdefghijklmnopqrstuvwxyz","letterNames":["ay","bee","see","dee","ee","eff","gee","aitch","eye","jay","kay","ell","em","en","oh","pee","cue","are","ess","tee","you","vee","double-you","ex","why","zed"],"intro":["abc","sounds","pairs"],"readingSets":[["pictures"],["phrases"],["read"]],"entry":["abc","blend0","ideas","names","dots","write"],"groups":["abcde","fghij","klmn","opqr","stuv","wxyz"]};const sayName=c=>letterNames[c.charCodeAt(0)-97];const shuffle=globalThis.AcornMaths?.shuffle||(a=>[...a].sort(()=>Math.random()-.5));
const topicFor = u => intro.includes(u.id) || u.id.length === 1 ? 0 :
    u.id.startsWith('blend') || u.id === 'pictures' ? 1 : Math.max(2,entry.indexOf(u.id));
  const unit =
    units.find((u) => u.id === query.get('unit')) || units.find((u) => u.id === entry[topic]) || units[0];
  const idx = units.indexOf(unit);
  function url(u, mode = hub ? 'explore' : 'learn') {
    const lesson = topicFor(u);
    return 'early-topic.html?year=K&subject=english&lesson=' + lesson + '&unit=' + u.id + '&mode=' + (mode==='learn'?'explore&section=examples':mode);
  }
  const link = (u, m, label) => '<a href="' + url(u, m) + '">' + label + '</a>';
  const speech = window.speechSynthesis;
  const prompts = new Map([
    [
      "Well done!",
      "assets/shared-voice/739a6e75bfe175.mp3"
    ],
    [
      "Tap next.",
      "assets/shared-voice/812d7335b5c437.mp3"
    ],
    [
      "Tap to see your score.",
      "assets/shared-voice/279b2fab1ee53a.mp3"
    ],
    [
      "Look at the picture. Listen to each choice. Tap the one that matches.",
      "assets/shared-voice/602df907ffcfcb.mp3"
    ],
    [
      "Say each sound from left to right. Choose the whole word.",
      "assets/shared-voice/98c2f5f8b5f192.mp3"
    ],
    [
      "Find the matching word.",
      "assets/shared-voice/8ced1ad21ac56f.mp3"
    ]
  ]);
  // Recorded A clips keep the letter name separate from the short vowel.
  const recordings = new Map([
    ['ay', 'name'], ['apple', 'apple'], ['ant', 'ant'],
    ['This is ay. Can you say ay?', 'intro'],
    ['Listen. apple. Now you say it. apple.', 'examples'],
    ['Short a', 'short'],
  ]);
  // One small audio pack per letter. Fetch only letters the learner visits.
  const packs = new Map();
  const packFor = c => {
    if (!packs.has(c)) {
      packs.set(c, fetch('assets/k-english/letters/' + c + '.json')
        .then(response => {
          if (!response.ok) throw new Error('Audio unavailable');
          return response.json();
        }).catch(() => { packs.delete(c); return null; }));
    }
    return packs.get(c);
  };
  const clips = new Map();
  for (const c of alphabet.slice(1)) {
    const [one,two] = letters[c];
    const name = sayName(c);
    clips.set(name, [c, 'name']);
    clips.set(one, [c, 'one']);
    clips.set(two, [c, 'two']);
    clips.set('Sound ' + c, [c, 'sound']);
    clips.set(units[0].steps[alphabet.indexOf(c)].voice, [c, 'intro']);
    clips.set(units.find(u => u.id === c).steps[1].voice, [c, 'examples']);
  }
  // Guided speech edited from Kyutai Pocket TTS (https://huggingface.co/kyutai/pocket-tts)
  // via https://huggingface.co/csukuangfj2/sherpa-onnx-pocket-tts-int8-2026-01-26
  // https://creativecommons.org/licenses/by/4.0/
  // Each track includes both readings and a six-second gap for the child.
  // The cue follows the audio clock so it also pauses when playback stalls.
  const repeatAt = {"a": 11.711, "b": 10.608, "c": 10.372, "d": 10.631, "e": 10.96, "f": 10.42, "g": 10.651, "h": 11.44, "i": 10.428, "j": 10.711, "k": 10.83, "l": 10.386, "m": 10.462, "n": 11.407, "o": 10.646, "p": 10.452, "q": 11.625, "r": 10.743, "s": 11.506, "t": 10.551, "u": 10.356, "v": 10.685, "w": 10.824, "x": 10.97, "y": 10.726, "z": 10.675};
  // Times in seconds for the end of each form, the retry cue and the second reading.
  const pairTimes = {
    a: [1.30208, 3.13908, 10.77729, 12.49592],
    b: [1.34104, 3.12337, 10.76158, 12.48021],
    c: [1.66787, 3.71321, 11.35142, 13.07004],
    d: [1.67583, 3.84746, 11.48567, 13.20429],
    e: [1.42158, 3.40154, 11.03975, 12.75837],
    f: [1.67, 3.84658, 11.48479, 13.20342],
    g: [1.31313, 3.21333, 10.85154, 12.57017],
    h: [1.42125, 3.3765, 11.01471, 12.73333],
    i: [1.326, 3.18892, 10.82713, 12.54575],
    j: [1.31204, 3.25896, 10.89717, 12.61579],
    k: [1.56283, 3.53975, 11.17796, 12.89658],
    l: [1.59325, 3.48608, 11.12429, 12.84292],
    m: [1.51054, 3.45458, 11.09279, 12.81142],
    n: [1.795, 3.75871, 11.39692, 13.11554],
    o: [1.58342, 3.56796, 11.20617, 12.92479],
    p: [1.42133, 3.47508, 11.11329, 12.83192],
    q: [1.78287, 3.91467, 11.55288, 13.2715],
    r: [1.45283, 3.48471, 11.12292, 12.84154],
    s: [1.43396, 3.42942, 11.06762, 12.78625],
    t: [1.28533, 3.38696, 11.02517, 12.74379],
    u: [1.3665, 3.69875, 11.33696, 13.05558],
    v: [1.57783, 3.53021, 11.16842, 12.88704],
    w: [1.60821, 3.7415, 11.37971, 13.09833],
    x: [1.32083, 3.40404, 11.04225, 12.76088],
    y: [1.39863, 3.56642, 11.20463, 12.92325],
    z: [1.46758, 3.60125, 11.23946, 12.95808],
  };
  const guided = new Map();
  for (const lesson of units.filter(u => u.id === 'pairs' || u.id === 'sounds')) {
    lesson.steps.forEach((step, i) => guided.set(step.voice, {
      letter: alphabet[i], pairs: lesson.id === 'pairs'
    }));
  }
  function markForm(index) {
    main.querySelectorAll('.ke-pairs .ke-form').forEach((form, i) =>
      form.classList.toggle('ke-speaking', index === i));
  }
  let activeClip, playId = 0;
  function playGuided({ letter, pairs, form }, id) {
    const cue = main.querySelector('.ke-sounds p strong');
    const reset = () => {
      if (cue) cue.textContent = 'You try!';
      if (pairs) markForm(-1);
    };
    const unavailable = () => {
      if (playId !== id) return;
      reset();
      const note = main.querySelector('.ke-notice');
      if (note) note.textContent = 'Tap Listen to try again.';
    };
    if (!window.Audio) return unavailable();
    const folder = pairs ? 'pairs' : 'repeat';
    const suffix = form === 0 ? '-capital' : form === 1 ? '-small' : '';
    const clip = new Audio('assets/k-english/' + folder + '/' + letter + suffix + '.mp3');
    activeClip = clip;
    const update = () => {
      if (playId !== id || !cue) return;
      if (suffix) {
        markForm(form);
        cue.textContent = 'Listen';
        return;
      }
      const time = clip.currentTime;
      const seconds = (pairs ? pairTimes[letter][2] : repeatAt[letter]) - time;
      if (pairs) {
        const [capitalEnd, smallEnd, , replay] = pairTimes[letter];
        const position = time >= replay ? time - replay : time;
        markForm(position < capitalEnd ? 0 :
          position >= capitalEnd + 0.78 && position < smallEnd ? 1 : -1);
      }
      const label = seconds > 6 ? 'Listen' : seconds > 0
        ? 'Now you try! · ' + Math.ceil(seconds)
        : 'Let’s try again!';
      if (cue.textContent !== label) cue.textContent = label;
    };
    clip.ontimeupdate = update;
    clip.onplaying = update;
    clip.onended = () => { if (playId === id) reset(); };
    clip.onerror = unavailable;
    clip.play().catch(unavailable);
  }
  let teacherContext,teacherSource;
  const teacherBuffers=new Map();
  async function readStep(bank,track,id){
    const [file,start,length]=track;
    const src='assets/guide-voice/'+bank.files[file];
    try{
      teacherContext??=new (window.AudioContext||window.webkitAudioContext)();
      await teacherContext.resume();
      if(!teacherBuffers.has(src))teacherBuffers.set(src,fetch(src).then(r=>{
        if(!r.ok)throw Error('Audio');
        return r.arrayBuffer();
      }).then(bytes=>teacherContext.decodeAudioData(bytes)));
      const buffer=await teacherBuffers.get(src);
      if(playId!==id)return;
      teacherSource=teacherContext.createBufferSource();
      teacherSource.buffer=buffer;
      teacherSource.connect(teacherContext.destination);
      teacherSource.start(teacherContext.currentTime+.05,start/1000,length/1000);
    }catch{
      teacherBuffers.delete(src);
      const note=main.querySelector('.ke-notice');
      if(note && playId===id)note.textContent='Tap Listen to try again.';
    }
  }
  function stopVoice() {
    if(teacherSource){teacherSource.stop();teacherSource=null;}
    ++playId;
    if (activeClip) {
      activeClip.pause();
      markForm(-1);
      const cue = main.querySelector('.ke-sounds p strong');
      if (cue) cue.textContent = 'You try!';
    }
    activeClip = null;
    speech?.cancel();
  }
  function speak(t, track = guided.get(t)) {
    stopVoice();
    const id = playId;
    if (track) {
      const note = main.querySelector('.ke-notice');
      if (note) note.textContent = '';
      return playGuided(track, id);
    }
    const bank=window.EarlyVoice;
    const clip=bank?.tracks[bank.ids['en:'+t]];
    if(clip)return readStep(bank,clip,id);
    const prompt = prompts.get(t);
    const file = recordings.get(t);
    const entry = clips.get(t);
    const fallback = () => {
      if (playId !== id) return;
      if (t === 'Short a') return deviceVoice('Listen to the start of apple. Apple.');
      if (entry && entry[1] === 'sound') {
        const [a,b] = letters[entry[0]];
        return deviceVoice((entry[0] === 'x' ? 'Listen at the end. ' : 'Listen at the start. ') + a + '. ' + b + '.');
      }
      deviceVoice(t);
    };
    if ((!prompt && !file && !entry) || !window.Audio) return fallback();
    const note = main.querySelector('.ke-notice');
    if (note) note.textContent = '';
    const play = src => {
      if (playId !== id) return;
      activeClip = new Audio(src);
      activeClip.play().catch(fallback);
    };
    if (prompt) return play(prompt);
    if (file) return play('assets/k-english/a/' + file + '.mp3');
    const [letter,key] = entry;
    packFor(letter).then(pack => {
      if (!pack?.[key]) return fallback();
      play('data:audio/mpeg;base64,' + pack[key]);
    });
  }
  function deviceVoice(t) {
    const note = main.querySelector('.ke-notice');
    const unavailable = () => {
      if (note) note.textContent = 'Sound is unavailable here. Ask a grown-up to read with you.';
    };
    if (!speech || !window.SpeechSynthesisUtterance) return unavailable();
    speech.cancel();
    const msg = new SpeechSynthesisUtterance(t);
    msg.lang = 'en-AU';
    msg.rate = 0.9;
    msg.onerror = (e) => {
      if (!['canceled', 'interrupted'].includes(e.error)) unavailable();
    };
    speech.speak(msg);
  }
  window.addEventListener('pagehide', stopVoice);
  const speaker = '<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg>';
  const listen = '<button type="button" class="ke-speak">' + speaker + 'Listen</button>';
  const notice = '<div class="ke-notice" role="status"></div>';
  const key = 'acorn.kindergarten.english.v3';
  // Session-only, anonymous results. No learner names or account records.
  let saved = {};
  try {
    const record = JSON.parse(sessionStorage.getItem(key));
    for (const { id } of units) {
      const v = record?.[id];
      if (Number.isInteger(v) && v >= 0 && v <= 5) saved[id] = v;
    }
  } catch {}
  main.dataset.fractionDisplay = 'off';
  if (hub) {
    const library = main.querySelector('#topics'),
      actions = main.querySelector('.maths-actions');
    if (!library || !actions) return;
    const next = units.find((u) => saved[u.id] !== 5) || units[0];
    actions.innerHTML =
      '<a class="maths-button maths-primary" href="' +
      url(next) +
      '">' +
      (next === units[0] ? 'Start here' : 'Continue') +
      ' · ' +
      next.title +
      '</a><a class="maths-button maths-secondary" href="#lessons">All lessons</a>';
    // Keep the original subject cards, artwork and practice strip.
    const topics = library.querySelector('.maths-topics');
    const strip = library.querySelector('.maths-practice');
    const cards = [...topics.querySelectorAll('a:not(#english-reading)')];
    cards.forEach((card, i) => {
      const first = units.find(u => u.id === entry[i]);
      if (first) card.href = url(first);
      if (i === 0) {
        card.querySelector('h3').textContent = 'My ABC';
        card.setAttribute('aria-label','My ABC. Meet letters A to Z.');
      }
    });
    topics.append(topics.querySelector('#english-reading'));
    strip.querySelector('h2').textContent = next.title;
    strip.querySelector('.maths-actions').innerHTML =
      ['practice', 'test'].map(m => '<a class="maths-button" href="' + url(next, m) + '">' +
        (m === 'test' ? 'Test' : 'Practice') + '</a>').join('');
    const path = document.createElement('details');
    path.className = 'ke ke-library';
    path.id = 'lessons';
    path.open = true;
    window.addEventListener('hashchange', () => { if (location.hash === '#lessons') path.open = true; });

    topics.after(path);
    path.innerHTML =
      '<summary>All ' + units.length + ' lessons</summary>' +
      listen +
      notice +
      [...new Set(units.map((u) => u.group))]
        .map(
          (g, i) =>
            '<section><h3>' +
            g +
            '</h3><div class="ke-grid">' +
            units
              .filter((u) => u.group === g)
              .map(
                (u) =>
                  '<a href="' +
                  url(u) +
                  '"><small>Lesson ' + (units.indexOf(u)+1) + '</small><span>' +
                  u.tag +
                  '</span><strong>' +
                  u.title +
                  '</strong><small>' +
                  (saved[u.id] != null
                    ? 'Best this visit · ' + saved[u.id] + ' of 5'
                    : u.id.startsWith('blend')
                      ? blends[blendIds.indexOf(u.id)][0].join(' · ')
                      : u.id.length === 1
                        ? letters[u.id][0]
                        : 'Learn together') +
                  '</small></a>',
              )
              .join('') +
            '</div></section>',
        )
        .join('');
    path.querySelector('button').onclick = () =>
      speak(
        'Tap a letter. Then try a word.',
      );
    return;
  }
  const canExplore = window.EnglishExplore && window.EnglishDiscoveries?.K.english[unit.id];
  const activitiesList = window.grammarLesson&&!canExplore?['practice','test']:['explore','practice','test'];
  const requested=query.get('mode');
  const mode = ['practice','test'].includes(requested)?requested:window.grammarLesson?(canExplore?'explore':'practice'):canExplore&&requested!=='learn'&&query.get('section')!=='examples'?'explore':'learn';
  const test = mode === 'test';
  const title =
    unit.id.length === 1
      ? 'Letter ' + unit.title
      : unit.title;
  document.title = title + ' | Kindergarten English | Acorn & Shine';
  main.className = 'ke ke-room';
  const practice = document.querySelector('header a[href="practice.html"]');
  if (practice) practice.href = url(unit, 'practice');
  main.innerHTML =
    '<section class="early-hero"><div><nav class="crumb ke-crumb" aria-label="Breadcrumb"><a href="learn.html?year=K">Kindergarten</a> / <a href="' +
    home +
    '#topics">English</a>' +
    (reading ? ' / <a href="' + book + '">Reading</a>' : '') +
    '</nav><div class="ke-head"><small>Lesson ' + (idx+1) + ' of ' + units.length + '</small><h1>' +
    title +
    '</h1><nav aria-label="Lesson activities">' +
    activitiesList
      .map(
        (m) =>
          '<a ' +
          ((m===mode||m==='explore'&&mode==='learn') ? 'aria-current="page"' : '') +
          ' href="' +
          url(unit, m) +
          '">' +
          m[0].toUpperCase() +
          m.slice(1) +
          '</a>',
      )
      .join('') +
    '</nav></div></div><img src="assets/english-homepages/K-' +
    topicFor(unit) +
    '.webp" alt=""></section><section class="ke-panel early-work" id="activity"></section>' +
    '<nav class="early-next" aria-label="Move between lessons">' +
    (idx ? link(units[idx - 1], mode === 'explore' ? mode : 'learn', '← ' + units[idx - 1].title) : '') +
    '<a href="' +
    home +
    '#lessons">All lessons</a>' +
    (units[idx + 1]
      ? link(units[idx + 1], mode === 'explore' ? mode : 'learn', 'Next · ' + units[idx + 1].title + ' →')
      : '<a href="' + book + '">Reading together →</a>') +
    '</nav>';
  const panel = main.querySelector('.ke-panel');
  if (unit.id === 'write') {
    const studio = document.createElement('a');
    studio.href = 'english-writing.html?grade=K';
    studio.textContent = 'Open writing studio →';
    main.querySelector('.early-next').prepend(studio);
  }
  const songs = [
    "<h3>Introduction</h3><p>Clap your hands, one, two, three,<br>Come and sing along with me!<br>Letters big and letters small,<br>Let’s have fun and learn them all!</p><h3>Verse 1</h3><p>A for apple, shiny red,<br>B for bear, asleep in bed.<br>C for cat, who says meow,<br>D for dog, who says bow-wow!<br><br>E for elephant, big and tall,<br>F for fish, so very small.<br>G for goat, who loves to play,<br>H for hat, hip hip hooray!</p><h3>Chorus</h3><p>A, B, C, sing with me,<br>Learning letters happily!<br>Clap your hands and touch your toes,<br>Watch how fast your acorn grows!</p><h3>Verse 2</h3><p>I for insect, on a leaf,<br>J for juice, a tasty treat.<br>K for kite, flying high,<br>L for lion, passing by.</p><h3>Verse 2 continued</h3><p>M for monkey, in a tree,<br>N for nest, can you see?<br>O for orange, round and sweet,<br>P for penguin, happy feet!</p><h3>Chorus</h3><p>A, B, C, sing with me,<br>Learning letters happily!<br>Clap your hands and touch your toes,<br>Watch how fast your acorn grows!</p><h3>Verse 3</h3><p>Q for queen, upon her chair,<br>R for rabbit, jumping there.<br>S for sun, shining bright,<br>T for tiger, orange stripes!<br><br>U for umbrella, in the rain,<br>V for van, down the lane.<br>W for whale, big and blue,<br>X in fox, peek-a-boo!<br><br>Y for yellow, like the sun,<br>Z for zebra, what great fun!</p><h3>Final chorus</h3><p>A, B, C, sing with me,<br>Look how clever we can be!<br>From A to Z, we shine so bright,<br>Acorn &amp; Shine, let’s get it right!</p>",
    "<h3>Introduction</h3><p>Little ears, listen well,<br>Every letter has a sound to tell!<br>Open your mouth and sing with me,<br>Let’s learn sounds from A to Z!</p><h3>Verse 1</h3><p>A says /æ/, /æ/, apple!<br>B says /b/, /b/, ball!<br>C says /k/, /k/, cat!<br>D says /d/, /d/, dog!<br><br>E says /e/, /e/, egg!<br>F says /f/, /f/, fish!<br>G says /ɡ/, /ɡ/, goat!<br>H says /h/, /h/, hat!</p><h3>Chorus</h3><p>Listen, listen, what do you hear?<br>Say the sounds, loud and clear!<br>Once again, now follow me,<br>Learning sounds is fun, you see!</p><h3>Verse 2</h3><p>I says /ɪ/, /ɪ/, insect!<br>J says /dʒ/, /dʒ/, jam!<br>K says /k/, /k/, kite!<br>L says /l/, /l/, lion!</p><h3>Verse 2 continued</h3><p>M says /m/, /m/, moon!<br>N says /n/, /n/, nest!<br>O says /ɒ/, /ɒ/, octopus!<br>P says /p/, /p/, pig!</p><h3>Chorus</h3><p>Listen, listen, what do you hear?<br>Say the sounds, loud and clear!<br>Once again, now follow me,<br>Learning sounds is fun, you see!</p><h3>Verse 3</h3><p>Q with U says /kw/, /kw/, queen!<br>R says /r/, /r/, rabbit!<br>S says /s/, /s/, sun!<br>T says /t/, /t/, tiger!<br><br>U says /ʌ/, /ʌ/, umbrella!<br>V says /v/, /v/, van!<br>W says /w/, /w/, whale!<br>X says /ks/, /ks/, in fox!<br><br>Y says /j/, /j/, yellow!<br>Z says /z/, /z/, zebra!</p><h3>Final chorus</h3><p>Now we know our letter sounds,<br>We can hear them all around!<br>Little acorns, grow and shine,<br>Let’s read words, one at a time!</p>",
    "<h3>Introduction</h3><p>Three little sounds sit in a row.<br>Shall we see which way they go?<br>Start on the left and slide with me.<br>What could those three sounds be?</p><h3>Verse 1   The cat</h3><p>/k/   /æ/   /t/   What’s that?<br>Cat, cat, a little cat!<br>/m/   /æ/   /t/   Where’s the cat?<br>On the mat, the mat, the mat!</p><h3>Chorus</h3><p>Tap, tap, tap, then slide!<br>Bring the sounds in side by side.<br>What’s the word? Now let me hear!<br>Say it once, loud and clear!</p><h3>Verse 2   The dog</h3><p>/d/   /ɒ/   /ɡ/   Who’s there?<br>Dog, dog, with curly hair!<br>/l/   /ɒ/   /ɡ/   Jump, little dog!<br>Up and over the big brown log!</p><h3>Chorus</h3><p>Tap, tap, tap, then slide!<br>Bring the sounds in side by side.<br>What’s the word? Now let me hear!<br>Say it once, loud and clear!</p><h3>Verse 3   The pig</h3><p>/p/   /ɪ/   /ɡ/   Who’s in the mud?<br>Pig, pig, with a splish and a thud!<br>/d/   /ɪ/   /ɡ/   What can pigs do?<br>Dig, dig, can you dig too?</p><h3>Your turn</h3><p>/k/   /æ/   /t/<br>Cat!<br>/m/   /æ/   /t/<br>Mat!<br>/d/   /ɒ/   /ɡ/<br>Dog!<br>/l/   /ɒ/   /ɡ/<br>Log!</p><h3>Final chorus</h3><p>Tap, tap, tap, then slide!<br>Three little sounds stand side by side.<br>I made a word! Did you hear?<br>I made a word, loud and clear!</p>",
    "<h3>Introduction</h3><p>Stretch up high, as tall as a tree.<br>Crouch down low, as small as a pea.<br>Big or small, we have a name.<br>Come and play the matching game!</p><h3>Verse 1   A to H</h3><p>Capital A, where are you?<br>Small a, I’m here with you!<br>B and b, C and c,<br>D and d, come dance with me!<br><br>E and e, F and f,<br>G and g, who’s left?<br>H and h, take a bow.<br>We’ve found all eight of you now!</p><h3>Chorus</h3><p>Big one, small one, find your two.<br>Hold them up so I can see you!<br>Do they have the same name?<br>Yes, they do! Let’s play again!</p><h3>Verse 2   I to P</h3><p>I and i, J and j,<br>K and k, come out to play!<br>L and l, M and m,<br>Can we find the two of them?</p><h3>Verse 2 continued</h3><p>N and n, O and o,<br>Round and round the O’s go!<br>P and p, look what I see,<br>A little p beside my knee!</p><h3>Chorus</h3><p>Big one, small one, find your two.<br>Hold them up so I can see you!<br>Do they have the same name?<br>Yes, they do! Let’s play again!</p><h3>Verse 3   Q to Z</h3><p>Q and q, R and r,<br>S and s, there you are!<br>T and t, U and u,<br>V and v, we see you too!<br><br>W and w, wave hello!<br>X and x, cross arms just so.<br>Y and y, Z and z,<br>Now we’ve matched from A to Z!</p><h3>Final chorus</h3><p>Big one, small one, side by side,<br>Some are tall and some are wide.<br>Same name, two ways to write.<br>Little acorns, shining bright!</p>",
    "<h3>Introduction</h3><p>Open the book. What can you see?<br>A little cat looking up at me.<br>Start on the left. Here we go!<br>Read with me, nice and slow.</p><h3>Verse 1   On the mat</h3><p>I see a cat.<br>I see a cat.<br>The cat can sit.<br>The cat can sit.<br>Where does she sit? Look at that!<br>The cat sits on the mat.</p><h3>Chorus</h3><p>Point to a word and move along.<br>Read it softly, sing it strong.<br>One more word and what do I see?<br>A little dot! Stop here with me.</p><h3>Verse 2   A visitor</h3><p>I see a dog.<br>I see a dog.<br>The dog can run.<br>The dog can run.<br>He runs to the mat. What will he do?<br>He sits on the mat too.</p><h3>Chorus</h3><p>Point to a word and move along.<br>Read it softly, sing it strong.<br>One more word and what do I see?<br>A little dot! Stop here with me.</p><h3>Verse 3   A little surprise</h3><p>I see a mouse.<br>I see a mouse.<br>The mouse is small.<br>The mouse is small.<br>Is there room for one more friend?<br>Yes! Come sit at the end.</p><h3>Read it together</h3><p>The cat sits.<br>The cat sits.<br>The dog sits.<br>The dog sits.<br>The mouse sits too.<br>Can I sit with you?</p><h3>Final chorus</h3><p>Point to a word and move along.<br>Now I can read our little song!<br>Close the book and smile at me.<br>I can read! Come read with me!</p>"
];
  const song = unit.id === 'abc' ? 0 :
    unit.id === 'pairs' ? 3 :
    unit.id === 'sounds' || unit.id.length === 1 ? 1 :
    blendIds.includes(unit.id) ? 2 :
    readingSets.some(([id]) => id === unit.id) ? 4 : undefined;
  const songNames = ['The ABC Song','The Phonics Song','Let’s Make Words','Big and Small Letters','I Can Read'];
  const related = units.filter(u => topicFor(u) === topicFor(unit));
  const choices = (related.length > 1 ? related : units.filter(u => u.group === unit.group))
    .map(u => ({ title: u.id.length === 1 ? u.id.toUpperCase() : u.title,
      href: url(u, mode), active: u === unit }));
  const activities = main.querySelector('.ke-head nav');
  if (canExplore) activities.firstElementChild.classList.add('ex-mode');
  const tools = window.lessonTools.mount(panel, [...activities.querySelectorAll('a')], choices,
    song === undefined ? null : { title:songNames[song], lyrics:songs[song], stop:stopVoice });
  activities.remove();
  const find = (s) => panel.querySelector(s);
  const button = (label, cls) => '<button type="button" class="' + cls + '">' + label + '</button>';
  const card = (n, total, label, model, body, voice) => {
    stopVoice();
    panel.innerHTML =
      '<article class="ke-demo"><div class="ke-bar"><span class="ke-group">' +
      unit.group +
      '</span><span class="ke-count">' +
      (n + 1) +
      ' of ' +
      total +
      '</span><progress aria-label="Lesson progress" max="' + total + '" value="' + (n + 1) + '"></progress>' +
      listen +
      '</div>' +
      notice +
      '<h2 tabindex="-1">' +
      label +
      '</h2><div class="ke-model">' +
      (model.includes('<mark>') && !model.includes('ke-art') ? '<span>' + model + '</span>' : model) +
      '</div><div class="ke-do">' + body + '</div></article>';
    const tiles = panel.querySelectorAll('.ke-model .ke-form, .ke-model .ke-example');
    if (tiles.length) {
      find('.ke-model').classList.add('ke-cards');
      tiles.forEach(tile => tile.insertAdjacentHTML('beforeend', '<span class="ke-icon" aria-hidden="true">' + speaker + '</span>'));
    }
    find('.ke-speak').onclick = () => speak(voice);
    panel.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
    if (n > 0 && (mode === 'learn' || find('.ke-choices'))) speak(voice);
    if (n > 0) {
      find('h2').focus({ preventScroll: true });
      find('.ke-demo').scrollIntoView({ block: 'nearest' });
    }
  };
  function trace() {
    const pad = find('canvas'),
      ctx = pad.getContext('2d');
    function reset() {
      ctx.clearRect(0, 0, 760, 275);
      ctx.font = 'bold 195px Arial';
      ctx.fillStyle = '#c4d6e4';
      ctx.textAlign = 'center';
      ctx.fillText(unit.title, 380, 204);
    }
    reset();
    find('.ke-clear').onclick = reset;
    function point(e) {
      const b = pad.getBoundingClientRect();
      return [((e.clientX - b.left) * 760) / b.width, ((e.clientY - b.top) * 275) / b.height];
    }
    pad.onpointerdown = (e) => {
      pad.setPointerCapture(e.pointerId);
      ctx.beginPath();
      ctx.moveTo(...point(e));
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#146462';
      ctx.lineCap = 'round';
    };
    pad.onpointermove = (e) => {
      if (pad.hasPointerCapture(e.pointerId)) {
        ctx.lineTo(...point(e));
        ctx.stroke();
      }
    };
    pad.onpointerup = (e) => {
      if (pad.hasPointerCapture(e.pointerId)) pad.releasePointerCapture(e.pointerId);
    };
  }
  function learn(i) {
    const s = unit.steps[i],
      tracing = unit.id.length === 1 && i === 3;
    card(
      i,
      unit.steps.length,
      s.label,
      tracing
        ? '<canvas width="760" height="275" aria-label="Finger tracing area for ' + unit.title + '"></canvas>'
        : s.model,
      '<p>' +
        s.copy +
        '</p>' +
        (tracing ? button('Clear tracing', 'ke-clear') : '') +
        (unit.id.startsWith('blend')
          ? button('→ Join the letters', 'ke-join') + '<div role="status" class="ke-whole"></div>'
          : '') +
        '<div class="ke-controls">' +
        (i ? button('← Back', 'ke-back') : '') +
        (i === unit.steps.length - 1
          ? link(unit, 'practice', 'Try practice →')
          : button('Next →', 'ke-next')) +
        '</div>',
      s.voice,
    );
    const letter = intro.includes(unit.id) ? alphabet[i] : unit.id.length === 1 ? unit.id : null;
    if (letter && letter !== 'a' && unit.id !== 'pairs') packFor(letter);
    if (unit.id === 'sounds' || (unit.id.length === 1 && i === 1)) {
      const controls = document.createElement('div');
      controls.className = 'ke-controls';
      controls.innerHTML = button(speaker + 'Name', 'ke-name') + button(speaker + 'Sound', 'ke-sound');
      const prompt = find('.ke-do p');
      prompt.before(controls);
      find('.ke-name').onclick = () => speak(sayName(letter));
      find('.ke-sound').onclick = () => speak(letter === 'a' ? 'Short a' : 'Sound ' + letter);
    }
    if (unit.id === 'sounds' || unit.id === 'pairs') {
      const demo = find('.ke-demo');
      const actions = find('.ke-do');
      const cue = document.createElement('strong');
      cue.textContent = 'You try!';
      actions.querySelector('p').prepend(cue);
      demo.classList.add('ke-sounds');
      if (unit.id === 'pairs') {
        demo.classList.add('ke-pairs');
        const p = actions.querySelector('p');
        p.replaceChildren(cue);
        p.insertAdjacentHTML('beforeend', 'This is capital <b>' + letter.toUpperCase() +
          '</b>. This is small <b>' + letter + '</b>.');
      }
      demo.append(...actions.children);
      actions.remove();
    }
    if (unit.id === 'ideas' && i === 2) {
      panel.querySelectorAll('mark').forEach(word => {
        const tap = document.createElement('button');
        tap.type = 'button';
        tap.textContent = word.textContent;
        tap.onclick = () => speak(tap.textContent);
        word.replaceWith(tap);
      });
    }
    if (intro.includes(unit.id)) {
      const jump = document.createElement('nav');
      jump.className = 'ke-jump';
      jump.setAttribute('aria-label','Pick a letter');
      [...alphabet].forEach((c,j) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = c.toUpperCase();
        if (j === i) b.setAttribute('aria-current','step');
        b.onclick = () => {
          learn(j);
          if (!j) speak(unit.steps[j].voice);
          find('.ke-demo').scrollIntoView({block:'start'});
        };
        jump.append(b);
      });
      panel.append(jump);
      if (unit.id === 'sounds') {
        const c = alphabet[i];
        const sound = 'æ b k d e f ɡ h ɪ dʒ k l m n ɒ p kw r s t ʌ v w ks j z'.split(' ')[i];
        const help = document.createElement('details');
        help.className = 'ke-help';
        help.innerHTML = '<summary>For grown-ups</summary><p>Say ' + letters[c][0] +
          '. Repeat the ' + (c === 'x' ? 'last two sounds' : c === 'q' ? 'first two sounds' : 'first sound') +
          ' /' + sound + '/. Let your child copy you. Keep it short, without adding “uh”.</p>';
        panel.append(help);
      }
      if ([4,9,13,17,21,25].includes(i)) {
        const target = alphabet[i-1], cap = target.toUpperCase();
        const quiz = document.createElement('div');
        quiz.className = 'ke-quick';
        const label = unit.id === 'pairs' ? 'Find small ' + cap : unit.id === 'sounds' ?
          'Find ' + letters[target][0] : 'Find ' + cap;
        const prompt = unit.id === 'sounds' ? label : 'Find ' + (unit.id === 'pairs' ? 'small ' : '') + sayName(target);
        quiz.innerHTML = button(speaker + label,'ke-ask') + '<div></div><div role="status"></div>';
        quiz.firstChild.onclick = () => speak(prompt);
        for (const c of shuffle([...alphabet.slice(i-2,i+1)])) {
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = unit.id === 'pairs' ? c : unit.id === 'sounds' ? icons[letters[c][0]] : c.toUpperCase();
          if (unit.id === 'sounds') b.setAttribute('aria-label',letters[c][0]);
          b.onclick = () => {
            const message = c === target ? 'Yes! Well done!' : 'Try again.';
            quiz.lastChild.textContent = message;
            speak(message);
          };
          quiz.children[1].append(b);
        }
        find('.ke-controls').before(quiz);
      }
    }
    if (unit.id === 'pairs') {
      panel.querySelectorAll('.ke-form').forEach((b, form) => {
        b.onclick = () => speak(b.dataset.say, { letter, pairs: true, form });
      });
    } else if (unit.id.length === 1 && i === 0) {
      panel.querySelectorAll('.ke-form').forEach(b => b.onclick = () => speak(sayName(letter)));
    }
    if (tracing) trace();
    if (find('.ke-join')) {
      const w = blends[blendIds.indexOf(unit.id)][0][i];
      const tiles = [...panel.querySelectorAll('.ke-tile')];
      find('.ke-join').onclick = () => {
        const target = find('.ke-whole');
        if (target.textContent) {
          speak(w);
          return;
        }
        tiles.forEach((tile, j) =>
          setTimeout(() => {
            if (!tile.isConnected) return;
            tile.classList.add('ke-lit');
          }, 420 * j),
        );
        setTimeout(() => {
          if (!target.isConnected || panel.hidden) return;
          target.textContent = w;
          speak(w);
        }, 420 * tiles.length);
      };
    }
    if (find('.ke-back')) find('.ke-back').onclick = () => learn(i - 1);
    if (find('.ke-next')) find('.ke-next').onclick = () => learn(i + 1);
    if (i === unit.steps.length - 1 && song !== undefined) {
      const sing = document.createElement('button');
      sing.type = 'button';
      sing.textContent = '♫ Sing & Learn';
      sing.onclick = () => {
        tools.open();
        tools.bar.scrollIntoView({block:'start'});
      };
      find('.ke-controls').append(sing);
    }
  }
  // The test changes examples and removes teaching hints until the review.
  let retryNow=false;
  try{
    retryNow=sessionStorage.getItem('year-retry')===location.pathname+location.search;
    if(retryNow)sessionStorage.removeItem('year-retry');
  }catch{}
  const account=test&&!reading?await YearTests.open('K','english','topic.'+unit.id,panel,retryNow):null;
  const list=(test||mode==='practice')?await acornDraw({kind:'k-english',topic:unit.id,test,seed:account?.seed}):[];
const mistakes = [];
  const choicesByItem=account?.draw(()=>list.map(q=>Array.from(q.answers).sort().map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(pair=>pair[1])));
  account?.attach(list.map((q,j)=>[q.prompt,choicesByItem[j]]));
  const picks=account?.saved?.answers.slice()||list.map(()=>null);
  const startAt=account?.saved?.position||0;
  picks.forEach((v,j)=>{
    if(v!=null)list[j].pick=choicesByItem[j][v];
  });
  function question(i) {
    if (i === list.length) return finish();
    const q = list[i],
      choices = choicesByItem?.[i]||shuffle(q.answers); account?.save(picks,i);
    let done = false,
      first = true;
    card(
      i,
      list.length,
      q.prompt,
      q.model,
      '<div class="ke-choices">' +
        choices
          .map(
            (a, j) =>
              '<div>' +
              button(a, 'ke-option') +
              (a.includes('ke-picture') ? button(speaker, 'ke-audio') : '') +
              '</div>',
          )
          .join('') +
        '</div><div class="ke-note" role="status"></div><div class="ke-controls"></div>',
      q.voice,
    );
    if (q.prompt === 'Listen. Fill the gap.') {
      const hint = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Grown-up reading prompt';
      hint.append(summary, document.createTextNode(q.voice));
      find('.ke-model').after(hint);
    }
    if (choices[0].includes('ke-picture')) {
      const order = choices.map((x) => x.split('</span>')[1]).join('. ');
      find('.ke-speak').onclick = () => speak(q.voice + ' ' + order + '.');
    }
    const options = [...panel.querySelectorAll('.ke-option')];
    if(!q.markId && !test && i%2){
      const word=v=>v.includes('ke-picture')?v.split('</span>').at(-1):v;
      window.ResponseLab?.attach(find('.ke-choices'),null,word(q.answers[0]),q.prompt,'grammar',
        {values:choices.map(word),selector:'.ke-option',retry:true});
    }
    options.forEach((b, j) => {
      if (!b.nextElementSibling) {
        const help = document.createElement('button');
        help.type = 'button';
        help.className = 'ke-audio';
        help.innerHTML = speaker;
        b.after(help);
      }
      if (b.nextElementSibling) {
        const text = b.lastChild.textContent;
        const spoken = /^[a-zA-Z]$/.test(text) && (unit.id.length === 1 || intro.includes(unit.id))
          ? (text === text.toUpperCase() ? 'Capital ' : 'Small ') + sayName(text.toLowerCase())
          : { '.': 'full stop', ',': 'comma', '?': 'question mark' }[text] || text;
        b.nextElementSibling.setAttribute('aria-label', 'Hear ' + spoken);
        b.nextElementSibling.onclick = () => speak(spoken);
      }
      b.onclick = async () => {
        if (done) return;
        q.pick=choices[j];picks[i]=j;account?.save(picks,i);
        if(!test&&!await acornMark(q,q.pick))return;
        const right = test || choices[j] === q.solution;
        if (first && !right) mistakes.push([q, choices[j]]);
        first = false;
        const note = find('.ke-note');
        if (!right && !test) {
          b.disabled = true;
          note.textContent = 'Try again. ' + q.why;
          speak(note.textContent);
          return;
        }
        done = true;
        options.forEach((o) => (o.disabled = true));
        b.classList.add('ke-picked');
        note.textContent = test ? 'Answer saved.' : 'Well done! ' + q.why;
        if (!test) speak(note.textContent);
        else speak(i === list.length - 1 ? 'Tap to see your score.' : 'Tap next.');
        find('.ke-controls').innerHTML = button(i === list.length - 1 ? 'See results' : 'Next →', 'ke-next');
        find('.ke-next').onclick = () => question(i + 1);
        find('.ke-next').focus({ preventScroll: true });
      };
    });
    if(account&&picks[i]!=null)options[picks[i]].click();
  }
  async function finish() {
    if(test){
      if(!await acornSubmit(list,list.map(q=>q.pick)))return;
      mistakes.length=0;
      for(const q of list)if(q.pick!==q.solution)mistakes.push([q,q.pick]);
    }
    const score = list.length - mistakes.length;account?.save(picks,list.length-1,score);
    if(!account?.complete&&window.grammarLesson)window.saveLanguageResult?.(test?'test':'practice',score,list.length);
    if (test && !window.saveLanguageResult) {
      saved[unit.id] = Math.max(saved[unit.id] || 0, score);
      try {
        sessionStorage.setItem(key, JSON.stringify(saved));
      } catch {}
    }
    const summary = test
      ? 'You got ' + score + ' out of five.'
      : 'You finished all five. ' + score + ' right on your first try.';
    card(
      4,
      5,
      test ? 'Test complete' : 'Practice complete',
      '⭐ ' + score + ' / 5',
      '<p>' +
        summary +
        '</p>' +
        (mistakes.length
          ? '<h3>Try these again</h3>' +
            mistakes
              .map(
                ([q, selected]) =>
                  '<article><strong>' +
                  q.prompt +
                  '</strong><div>' +
                  q.model +
                  '</div>You chose ' +
                  selected +
                  ' · Answer <b>' +
                  q.solution +
                  '</b><p>' +
                  q.why +
                  '</p>' +
                  button(speaker + 'Hear why', 'ke-why') +
                  '</article>',
              )
              .join('')
          : '<p>You did it! Try the next lesson.</p>') +
        '<div class="ke-controls">' +
        (window.grammarLesson ? link(unit,'explore','Review notes') : link(unit, 'learn', 'Review examples')) +
        link(unit, 'practice', 'More practice') +
        link(unit, 'test', test ? 'Retry test' : 'Take the test') +
        '</div>',
      summary + (mistakes.length ? ' Let’s try those again.' : ' Great work!'),
    );
    panel.querySelectorAll('.ke-why').forEach((b, i) => (b.onclick = () => speak(mistakes[i][0].why)));
    if (units[idx + 1]) find('.ke-controls').insertAdjacentHTML('beforeend',
      link(units[idx + 1], mode === 'explore' ? mode : 'learn', 'Next · ' + units[idx + 1].title + ' →'));
    speak(summary);
  }
  if (mode === 'explore') window.EnglishExplore.show(panel,'K','english',unit.id,()=>location.assign(url(unit,window.grammarLesson?'practice':'learn')),false,window.grammarLesson?'Start practice →':'Worked examples →');
  else if (mode === 'learn') {if(canExplore){const back=document.createElement('a');back.href=url(unit,'explore');back.textContent='← Topic notes';panel.before(back);}learn(0);}
  else if(account?.complete){
    await finish();
    const retry=panel.querySelector('.ke-controls a[href*="mode=test"]');
    if(retry)retry.onclick=async e=>{
      e.preventDefault();sessionStorage.setItem('year-retry',location.pathname+location.search);location.reload();
    };
  }else question(startAt);
})();




