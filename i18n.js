/* Mahavir Khakhra Gruh Udyog — Bilingual ENG / GUJ (ગુજરાતી) Toggle */
(function () {
  var STORAGE_KEY = "mk_lang";

  var GU_STRINGS = {
  "page.title.index": "મહાવીર ખાખરા ગૃહ ઉદ્યોગ | જામનગરમાં ઘરે બનાવેલા ખાખરા, ગુજરાત",
  "page.title.about": "અમારા વિશે અને વારસો | મહાવીર ખાખરા ગૃહ ઉદ્યોગ, જામનગર",
  "page.title.menu": "ખાખરા મેનુ કાર્ડ અને ભાવ | મહાવીર ખાખરા ગૃહ ઉદ્યોગ, જામનગર",
  "page.title.process": "બનાવવાની રીત અને ગુણવત્તા | 99% ઘઉંના ઘરે બનાવેલા ખાખરા, જામનગર",
  "page.title.contact": "સંપર્ક અને મુલાકાત | મહાવીર ખાખરા ગૃહ ઉદ્યોગ, જામનગર (361001)",
  "page.title.privacy": "ગોપનીયતા નીતિ | મહાવીર ખાખરા ગૃહ ઉદ્યોગ, જામનગર",
  "page.title.404": "પેજ મળ્યું નથી (404) | મહાવીર ખાખરા ગૃહ ઉદ્યોગ",
  "page.title.offline": "ઓફલાઇન | મહાવીર ખાખરા ગૃહ ઉદ્યોગ",
  "skip.main": "મુખ્ય સામગ્રી પર જાઓ",
  "aria.langSwitch": "ભાષા પસંદ કરો",
  "aria.primaryNav": "મુખ્ય મેનુ",
  "aria.breadcrumb": "પેજનો માર્ગ",
  "brand.wordmark": "મહાવીર ખાખરા",
  "brand.subtitle": "ગૃહ ઉદ્યોગ • જામનગર",
  "brand.subtitleFull": "ગૃહ ઉદ્યોગ • જામનગર, ગુજરાત",
  "nav.home": "હોમ",
  "nav.about": "અમારા વિશે",
  "nav.aboutFull": "અમારા વિશે અને વારસો",
  "nav.menu": "મેનુ કાર્ડ",
  "nav.menuFull": "ખાખરા મેનુ કાર્ડ",
  "nav.process": "બનાવવાની રીત",
  "nav.processFull": "બનાવવાની રીત અને ગુણવત્તા",
  "nav.contact": "સંપર્ક",
  "nav.contactFull": "સંપર્ક અને મુલાકાત",
  "nav.privacy": "ગોપનીયતા નીતિ",
  "nav.exploreMenu": "મેનુ જુઓ <span>&rarr;</span>",
  "footer.bio": "<strong>સ્વ. જિતેન્દ્ર ફૂલચંદભાઈ સંઘવી</strong>ના પ્રેરણાદાયી મૂલ્યો, શુદ્ધતા અને અસલ સ્વાદને આગળ ધપાવી રહ્યા છીએ.",
  "footer.exploreHeading": "જુઓ",
  "footer.contactHeading": "સંપર્ક અને સરનામું",
  "footer.abhayLabel": "અભય સંઘવી:",
  "footer.hirenLabel": "હિરેન સંઘવી:",
  "footer.address": "પહેલો માળ, ભુવા ની ડેલી, રતન બાઈ મસ્જિદ પાસે, કમલ જ્વેલર શોરૂમની પાછળ, જામનગર, ગુજરાત &mdash; 361001",
  "footer.disclaimer": "આ ફક્ત માહિતીપ્રદ વેબસાઇટ અને ડિજિટલ મેનુ કાર્ડ છે. ઓનલાઇન ખરીદી કે શોપિંગ કાર્ટ ઉપલબ્ધ નથી.",
  "footer.rights": "મહાવીર ખાખરા ગૃહ ઉદ્યોગ. સર્વ હક સુરક્ષિત.",
  "footer.madeByPrefix": "નિર્માણ:",
  "footer.makerName": "ધૈર્ય સંઘવી",
  "flavor.biscuit.name": "બિસ્કિટ ખાખરા",
  "flavor.biscuit.homeDesc": "સવારની ચા કે મુસાફરી માટે કરકરા, હળવા બિસ્કિટ સ્વાદના 99% ઘઉંના ખાખરા.",
  "flavor.biscuit.menuDesc": "કરકરા, હળવા બિસ્કિટ સ્વાદના આખા ઘઉંના ખાખરા — સવારની ચા કે મુસાફરીના નાસ્તા માટે ઉત્તમ.",
  "flavor.masala.name": "મસાલા ખાખરા",
  "flavor.masala.homeDesc": "ઘરે બનાવેલા મસાલા અને 99% ઘઉંમાંથી તૈયાર કરેલો પરંપરાગત સ્વાદિષ્ટ મસાલા સ્વાદ.",
  "flavor.masala.menuDesc": "સંતુલિત ઘરેલુ મસાલા અને 99% ઘઉંમાંથી તૈયાર કરેલા પરંપરાગત સ્વાદિષ્ટ ગુજરાતી મસાલા ખાખરા.",
  "flavor.methi.name": "મેથી ખાખરા",
  "flavor.methi.homeDesc": "મીઠી સુગંધ અને કરકરા સ્વાદ માટે પાતળા વણીને ધીમા તાપે શેકેલા ક્લાસિક મેથી ખાખરા.",
  "flavor.methi.menuDesc": "સરસ સુગંધ અને કરકરા સ્વાદ માટે પાતળા વણીને ધીમા તાપે શેકેલા ક્લાસિક મેથી ખાખરા.",
  "flavor.adu.name": "આદુ મરચાં ખાખરા",
  "flavor.adu.homeDesc": "અસલ ગુજરાતી ચટાકેદાર સ્વાદ સાથે કરકરા આદુ અને લીલા મરચાંના ખાખરા.",
  "flavor.adu.menuDesc": "તાજા ગુજરાતી ચટાકા સાથે કરકરા આદુ અને લીલા મરચાંના ખાખરા.",
  "flavor.zeera.name": "જીરા ખાખરા",
  "flavor.zeera.homeDesc": "રોજિંદા નાસ્તા માટે ધીમા તાપે શેકેલા સુગંધિત જીરાવાળા ઘઉંના ખાખરા.",
  "flavor.zeera.menuDesc": "રોજિંદા કરકરા સ્વાદ માટે ધીમા તાપે શેકેલા સુગંધિત જીરાવાળા આખા ઘઉંના ખાખરા.",
  "flavor.garlic.name": "લસણ ખાખરા",
  "flavor.garlic.homeDesc": "99% ઘઉં સાથે ધીમા તાપે શેકેલા સ્વાદિષ્ટ લસણ ખાખરા.",
  "flavor.garlic.menuDesc": "99% ઘઉં સાથે યોગ્ય તાપે શેકેલા સ્વાદિષ્ટ લસણ ખાખરા.",
  "intro.hint": "ખોલવા માટે નીચે સ્ક્રોલ કરો ↓",
  "intro.skip": "છોડો",
  "intro.skipAria": "શરૂઆતનું એનિમેશન છોડો",
  "home.hero.eyebrow": "<span>&#10022;</span> પરંપરાગત ગુજરાતી વારસો &bull; જામનગર",
  "home.hero.title": "હાથે શેકેલા ખાખરા, <br class=\"hero-title-br\" /><span class=\"hero-title-accent\">પરિવારના વારસા સાથે જોડાયેલા.</span>",
  "home.hero.subtitle": "<strong>મહાવીર ખાખરા ગૃહ ઉદ્યોગ</strong>માં આપનું સ્વાગત છે — <strong>જામનગર, ગુજરાત</strong>નું એક પરંપરાગત રસોડું, જ્યાં <strong>સ્વ. જિતેન્દ્ર ફૂલચંદભાઈ સંઘવી</strong>ના આશીર્વાદ અને ધીરજ સાથે કરકરા, પાતળા અને 99% ઘઉંના ખાખરા શેકવામાં આવે છે.",
  "home.hero.ctaMenu": "સંપૂર્ણ મેનુ કાર્ડ જુઓ <span>&rarr;</span>",
  "home.hero.ctaStory": "અમારી વાર્તા અને વારસો",
  "home.hero.installApp": "એપ ઇન્સ્ટોલ કરો &#8595;",
  "home.stat.varieties": "ખાખરાની વેરાયટી",
  "home.stat.wheat": "ઘઉં",
  "home.stat.experience": "વર્ષોનો અનુભવ",
  "home.quick.eyebrow": "&#10022; સીધી પૂછપરછ &bull; હમણાં કોલ કરો",
  "home.quick.abhay": "અભય સંઘવી",
  "home.quick.hiren": "હિરેન સંઘવી",
  "home.hero.fallbackKicker": "&#10022; જામનગર &bull; ગુજરાત &#10022;",
  "home.hero.fallbackTitle": "મહાવીર<br />ખાખરા",
  "home.hero.fallbackSub": "ગૃહ ઉદ્યોગ",
  "home.hero.badge": "પ્રિઝર્વેટિવ્સ વગર &bull; શુદ્ધ મસાલા",
  "home.ticker.aria": "મહાવીર ખાખરાની ખાસિયતો",
  "home.ticker.dotsAria": "ખાસ સંદેશ પસંદ કરો",
  "home.ticker.pauseAria": "ફરતી લાઇન થોભાવો",
  "home.ticker.resumeAria": "ફરતી લાઇન ફરી શરૂ કરો",
  "home.heritage.eyebrow": "&#10022; અમારો પાયો &#10022;",
  "home.heritage.quote": "&ldquo;સાચી સામગ્રી, ધીમા તાપે શેકવાની રીત અને ઘરના રસોડાની ઉષ્મા &mdash; ક્યારેય ઉતાવળ નહીં, ક્યારેય બાંધછોડ નહીં.&rdquo;",
  "home.heritage.memory": "પવિત્ર સ્મૃતિમાં &bull; <span class=\"heritage-memorial-name\">સ્વ. જિતેન્દ્ર ફૂલચંદભાઈ સંઘવી</span>",
  "home.heritage.cta": "વારસાની શ્રદ્ધાંજલિ વાંચો <span>&#8599;</span>",
  "home.std.eyebrow": "&#10022; પરિવારો અમને કેમ પસંદ કરે છે",
  "home.std.title": "પરંપરાગત ધોરણો, સાચું મૂલ્ય",
  "home.std.link": "સંપૂર્ણ મેનુ કાર્ડ જુઓ &rarr;",
  "home.std.intro": "<strong>મહાવીર ખાખરા ગૃહ ઉદ્યોગ</strong>માં દરેક બેચ જામનગરની જૂની અને વિશ્વસનીય ઘરગથ્થુ રીત પ્રમાણે બને છે &mdash; શુદ્ધ સામગ્રી, સ્વચ્છ તૈયારી અને દરેક વખતે એકસરખી સોનેરી કરકરાશ, કોઈપણ શોર્ટકટ વગર.",
  "home.std.1.title": "99% ઘઉં",
  "home.std.1.text": "કણક ફક્ત આખા ઘઉંના લોટમાંથી જ બાંધવામાં આવે છે, મેંદાનો બિલકુલ ઉપયોગ નથી — જેથી દરેક ખાખરામાં પૌષ્ટિક અને ઘર જેવો સ્વાદ મળે.",
  "home.std.2.title": "શુદ્ધ પરંપરાગત મસાલા",
  "home.std.2.text": "કોઈપણ કૃત્રિમ રંગ કે પ્રિઝર્વેટિવ્સ વગર પસંદગીના મસાલાનું સંતુલિત મિશ્રણ વપરાય છે, જેથી કુદરતી સુગંધ જળવાઈ રહે.",
  "home.std.3.title": "પાતળું વણવું અને ધીમા તાપે શેકવું",
  "home.std.3.text": "દરેક ખાખરો એકસરખો પાતળો વણીને યોગ્ય તાપે ધીરજપૂર્વક દબાવીને શેકવામાં આવે છે, જેથી તે હળવો અને કરકરો બને.",
  "home.std.4.title": "કુદરતી ઠંડક અને સ્વચ્છ પેકિંગ",
  "home.std.4.text": "તાજા શેકેલા ખાખરાને કુદરતી રીતે ઠંડા થવા દઈને સ્વચ્છ રીતે સીલ કરવામાં આવે છે, જેથી ઘરે લાંબા સમય સુધી કરકરાશ જળવાઈ રહે.",
  "home.std.5.title": "તાજા નાના બેચની કાળજી",
  "home.std.5.text": "જામનગરમાં નાના બેચમાં જ તૈયાર કરવામાં આવે છે, જેથી મોટી ફેક્ટરીના સ્ટોકને બદલે એકસરખી જાડાઈ, શેક અને સ્વાદ મળે.",
  "home.std.6.title": "સીધી પારિવારિક સેવા",
  "home.std.6.text": "કોઈ વચેટિયા કે ઓટોમેટેડ ચેકઆઉટ નથી &mdash; ઘરગથ્થુ કે બલ્ક પૂછપરછ માટે સીધા અભય સંઘવી અથવા હિરેન સંઘવી સાથે વાત કરો.",
  "home.packs.note": "બધા પેક જામનગરમાં 99% આખા ઘઉંમાંથી તૈયાર થાય છે. દરેક વેરાયટીના ચોક્કસ ભાવ માટે મેનુ કાર્ડ જુઓ.",
  "home.packs.btn": "પ્રિન્ટ કરવા યોગ્ય મેનુ ખોલો <span>&rarr;</span>",
  "home.mom.eyebrow": "&#10022; રોજિંદો ગુજરાતી સ્વાદ",
  "home.mom.title": "દિવસના દરેક સમય માટે અનુકૂળ",
  "home.mom.1.tag": "સવાર",
  "home.mom.1.title": "ગરમ ચાનો સાથી",
  "home.mom.1.text": "હળવી અને સુખદ સવારની શરૂઆત માટે ગરમ ગુજરાતી ચા, મસાલા દૂધ કે કોફી સાથે કરકરા ખાખરા માણો.",
  "home.mom.2.tag": "બપોર",
  "home.mom.2.title": "ઓફિસ અને સ્કૂલ ટિફિન",
  "home.mom.2.text": "સ્વચ્છ, સૂકા અને લંચબોક્સમાં મૂકવામાં સહેલા &mdash; વ્યસ્ત બપોર માટે વિશ્વસનીય અને સ્વાદિષ્ટ નાસ્તો.",
  "home.mom.3.tag": "મુસાફરીમાં",
  "home.mom.3.title": "પ્રવાસ માટે ઉત્તમ નાસ્તો",
  "home.mom.3.text": "ધીમા તાપે શેકેલા ખાખરા ટ્રેન, કારની મુસાફરી કે પરિવારની મુલાકાતે જતી વખતે બેગમાં સહેલાઈથી રહી શકે છે.",
  "home.mom.4.tag": "સાંજ",
  "home.mom.4.title": "પરિવાર સાથે માણો",
  "home.mom.4.text": "જ્યારે સગાંવહાલાં કે પાડોશીઓ આવે ત્યારે ઘરના ઘી, અથાણું, તાજા દહીં કે ચટણી સાથે પીરસો.",
  "home.storageTip": "<strong>તાજગીની ટીપ:</strong> ખુલ્લું પેક ભેજથી દૂર ઠંડી, સૂકી અને હવાચુસ્ત ડબીમાં રાખો, જેથી ખાખરાની હળવી કરકરાશ જળવાઈ રહે.",
  "home.flavors.eyebrow": "&#10022; જામનગરથી તાજા",
  "home.flavors.title": "ઘરે બનાવેલા અમારા 6 ખાખરાના સ્વાદ",
  "home.flavors.sub": "99% ઘઉં &mdash; નાના બેચમાં તૈયાર અને 500 ગ્રામ તથા 1 કિલોના પેકમાં ઉપલબ્ધ.",
  "home.flavors.btn": "સંપૂર્ણ પ્રિન્ટેબલ મેનુ &rarr;",
  "home.flavors.badge": "500g &bull; 1kg",
  "home.flavors.price130": "500g &#8377;130 &bull; 1kg &#8377;260",
  "home.flavors.price150": "500g &#8377;150 &bull; 1kg &#8377;300",
  "home.faq.eyebrow": "&#10022; ઝડપી જવાબો",
  "home.faq.title": "વારંવાર પૂછાતા પ્રશ્નો",
  "home.faq.q1": "કયા પેક સાઇઝ અને ભાવ ઉપલબ્ધ છે?",
  "home.faq.a1": "બધી 6 વેરાયટી <strong>500 ગ્રામ</strong> અને <strong>1 કિલો</strong> પેકમાં ઉપલબ્ધ છે. બિસ્કિટ, મસાલા અને મેથી <strong>&#8377;130 (500g) / &#8377;260 (1kg)</strong> છે. આદુ મરચાં, જીરા અને લસણ <strong>&#8377;150 (500g) / &#8377;300 (1kg)</strong> છે.",
  "home.faq.q2": "તાજા બેચ કે મોટા પારિવારિક ઓર્ડર માટે કેવી રીતે પૂછપરછ કરવી?",
  "home.faq.a2": "અભય સંઘવી (<a href=\"tel:+919428125019\" style=\"color:#b85d19;font-weight:600;\">94281 25019</a>) અથવા હિરેન સંઘવી (<a href=\"tel:+919428127368\" style=\"color:#b85d19;font-weight:600;\">94281 27368</a>) પર કોલ કરો, <a href=\"/contact\" style=\"color:#b85d19;font-weight:600;\">સંપર્ક અને મુલાકાત</a> પેજ પર સંદેશ મોકલો અથવા સોમ&ndash;શનિ, સવારે 11:00&ndash;સાંજે 8:00 (IST) દરમિયાન મુલાકાત લો.",
  "home.faq.q3": "શું મેંદો કે કૃત્રિમ પ્રિઝર્વેટિવ્સનો ઉપયોગ થાય છે?",
  "home.faq.a3": "ના &mdash; દરેક બેચ <strong>99% આખા ઘઉંના લોટ</strong> અને શુદ્ધ પરંપરાગત મસાલામાંથી કૃત્રિમ રંગો કે પ્રિઝર્વેટિવ્સ વગર બનાવવામાં આવે છે.",
  "home.faq.q4": "મહાવીર ખાખરા ગૃહ ઉદ્યોગ ક્યાં આવેલું છે?",
  "home.faq.a4": "પહેલો માળ, ભુવા ની ડેલી, રતન બાઈ મસ્જિદ પાસે, કમલ જ્વેલર શોરૂમની પાછળ, જામનગર, ગુજરાત &mdash; 361001. રવિવાર: બંધ / પૂર્વ મુલાકાત મુજબ.",
  "home.order.eyebrow": "&#10022; સરળ સીધી પૂછપરછ",
  "home.order.title": "તાજા બેચ, બસ એક કોલ દૂર",
  "home.order.sub": "આ વેબસાઇટ ફક્ત માહિતી માટે અને ડિજિટલ મેનુ કાર્ડ તરીકે છે; અહીં શોપિંગ કાર્ટ કે ઓનલાઇન ચેકઆઉટ નથી. તાજી ઉપલબ્ધતા અને પારિવારિક પેકની પૂછપરછ માટે જામનગરમાં અમારા પરિવારનો સીધો સંપર્ક કરો.",
  "home.step.1.kicker": "પગલું 01",
  "home.step.1.title": "મેનુ કાર્ડ જુઓ",
  "home.step.1.text": "પ્રિન્ટ કરવા યોગ્ય મેનુ કાર્ડ પેજ પર ઉપલબ્ધ વેરાયટી, 500g અને 1kg વજન તથા INR ભાવ જુઓ.",
  "home.step.1.link": "મેનુ કાર્ડ જુઓ <span>&rarr;</span>",
  "home.step.2.kicker": "પગલું 02",
  "home.step.2.title": "કોલ કરો અથવા સંદેશ મોકલો",
  "home.step.2.text": "તાજો બેચ ક્યારે તૈયાર છે તે જાણવા અભય સંઘવી (94281 25019) અથવા હિરેન સંઘવી (94281 27368) પર કોલ કરો અથવા ઇમેઇલ મોકલો.",
  "home.step.2.link": "સંપર્ક ફોર્મ પર જાઓ <span>&rarr;</span>",
  "home.step.3.kicker": "પગલું 03",
  "home.step.3.title": "જામનગરથી તાજા ખાખરા લો",
  "home.step.3.text": "કામકાજના સમય દરમિયાન ભુવા ની ડેલી ખાતે આવીને સ્વચ્છ રીતે પેક કરેલા ઘરે બનાવેલા તાજા ખાખરા મેળવો.",
  "home.step.3.link": "મેપમાં ખોલો <span>&#8599;</span>",
  "home.visit.eyebrow": "&#10022; અમારા ગૃહ ઉદ્યોગની મુલાકાત લો",
  "home.visit.title": "મહાવીર ખાખરા ગૃહ ઉદ્યોગ, જામનગર",
  "home.visit.address": "પહેલો માળ, ભુવા ની ડેલી, રતન બાઈ મસ્જિદ પાસે,<br />કમલ જ્વેલર શોરૂમની પાછળ, જામનગર, ગુજરાત &mdash; 361001",
  "home.visit.hours": "<strong>સમય:</strong> સોમવાર &ndash; શનિવાર, સવારે 11:00 &ndash; સાંજે 8:00 IST &bull; રવિવાર: બંધ / પૂર્વ મુલાકાત મુજબ",
  "home.visit.callBtn": "&#9742; કોલ કરો 94281 25019",
  "home.visit.processBtn": "અમારી 6-પગલાની રીત જુઓ &rarr;",
  "about.hero.eyebrow": "&#10022; અમારો વારસો અને વાર્તા",
  "about.hero.title": "ધીરજથી બનાવેલા, <br /><span class=\"page-title-accent\">પેઢીઓના માર્ગદર્શન સાથે.</span>",
  "about.hero.desc": "જામનગર, ગુજરાતના હૃદયમાં આવેલું મહાવીર ખાખરા ગૃહ ઉદ્યોગ સાદગી અને શુદ્ધતાનું પ્રતીક છે &mdash; ગુજરાતી પરિવારોને હંમેશા ગમે તેવા કરકરા અને પૌષ્ટિક ઘરે બનાવેલા ખાખરા.",
  "about.tribute.eyebrow": "&#10022; પવિત્ર શ્રદ્ધાંજલિ &bull; અમારા સ્થાપક &#10022;",
  "about.tribute.title": "સ્વ. જિતેન્દ્ર ફૂલચંદભાઈ સંઘવી <br>&amp; <br> સ્વ. હિનાબેન જિતેન્દ્રભાઈ સંઘવી",
  "about.tribute.role": "સ્થાપક &bull; પ્રેરણાસ્ત્રોત &bull; મહાવીર ખાખરા ગૃહ ઉદ્યોગ",
  "about.tribute.p1": "દરેક ઉત્તમ પારિવારિક રસોડાની શરૂઆત એવી વ્યક્તિથી થાય છે જે અડગ નિષ્ઠા અને પ્રામાણિકતાથી કામ કરવામાં વિશ્વાસ રાખે. મહાવીર ખાખરા ગૃહ ઉદ્યોગનો એ મજબૂત પાયો <strong>સ્વ. જિતેન્દ્ર ફૂલચંદભાઈ સંઘવી</strong>એ નાખ્યો હતો.",
  "about.tribute.p2": "તેમનો વિચાર સરળ છતાં શાશ્વત હતો: દરેક પરિવારને એ જ શુદ્ધતા, સ્વચ્છતા અને શેકેલો કરકરો સ્વાદ આપવો જે આપણે પોતાના ઘરના ભોજન ટેબલ પર પીરસીએ. તેમણે શોર્ટકટ કરતાં ગુણવત્તાને, જથ્થા કરતાં પ્રેમને અને મોટા દાવાઓ કરતાં સાચા વિશ્વાસને મહત્વ આપ્યું.",
  "about.tribute.quote": "&ldquo;ભલે તેઓ આજે આપણી વચ્ચે નથી, પરંતુ તેમના સંસ્કારો ઘઉંના દરેક દાણામાં, દરેક મસાલાના મિશ્રણમાં અને દરેક શેકેલા ખાખરામાં જીવંત છે.&rdquo;",
  "about.pillar.1.label": "સ્તંભ 1",
  "about.pillar.1.title": "શુદ્ધતા પ્રથમ",
  "about.pillar.1.text": "99% ઘઉં અને કાળજીપૂર્વક પસંદ કરેલા ભારતીય મસાલા &mdash; કૃત્રિમ રંગો કે પ્રિઝર્વેટિવ્સ વગર.",
  "about.pillar.2.label": "સ્તંભ 2",
  "about.pillar.2.title": "હાથે શેકવાની કળા",
  "about.pillar.2.text": "દરેક ખાખરો કાગળ જેવો પાતળો વણીને યોગ્ય તાપે ધીમે ધીમે દબાવીને શેકાય છે, જેથી તેનો ખાસ સોનેરી કરકરો સ્વાદ અને મીઠી સુગંધ મળે.",
  "about.pillar.3.label": "સ્તંભ 3",
  "about.pillar.3.title": "જામનગરના મૂળિયાં",
  "about.pillar.3.text": "જામનગર, ગુજરાતમાં રતન બાઈ મસ્જિદ પાસે ગર્વભેર સ્થિત — ઘરે બનાવેલા ગુજરાતી નાસ્તાને ચાહતા પરિવારો, મુસાફરો અને વડીલોની સેવામાં.",
  "about.cta": "ખાખરા મેનુ કાર્ડ જુઓ <span>&rarr;</span>",
  "menu.hero.eyebrow": "&#10022; ફક્ત માહિતીપ્રદ &bull; પ્રિન્ટ કરી શકાય તેવું મેનુ &#10022;",
  "menu.hero.title": "અમારું ખાખરા મેનુ કાર્ડ",
  "menu.hero.desc": "જામનગરમાં હાથે શેકેલા ઘરે બનાવેલા બધા 6 ખાખરાના સ્વાદ, પેક વજન અને ભાવ સાથે જુઓ: <strong>500g &bull; 1kg</strong>.",
  "menu.printBtn": "<span>&#9113;</span> મેનુ કાર્ડ ડાઉનલોડ / પ્રિન્ટ કરો",
  "menu.filtersAria": "ભાવ મુજબ ખાખરાના સ્વાદ પસંદ કરો",
  "menu.filter.all": "બધી વેરાયટી (6)",
  "menu.filter.130": "&#8377;130 &ndash; &#8377;260 શ્રેણી (3)",
  "menu.filter.150": "&#8377;150 &ndash; &#8377;300 શ્રેણી (3)",
  "menu.sheet.title": "મહાવીર ખાખરા ગૃહ ઉદ્યોગ",
  "menu.sheet.sub": "જામનગર, ગુજરાત &bull; અસલ ઘરે બનાવેલા ખાખરા",
  "menu.sheet.contacts": "અભય સંઘવી: <a href=\"tel:+919428125019\">94281 25019</a> <span class=\"menu-contact-sep\">&bull;</span> હિરેન સંઘવી: <a href=\"tel:+919428127368\">94281 27368</a>",
  "menu.legend.wheat": "<span class=\"menu-legend-dot\">&#10022;</span>99% ઘઉં",
  "menu.legend.packs": "<span class=\"menu-legend-dot\">&#10022;</span>500g &bull; 1kg પેક",
  "menu.card.available": "ઉપલબ્ધ",
  "menu.card.photoHint": "&#10022; ફોટો માટે જગ્યા",
  "menu.card.wheatPill": "99% ઘઉં",
  "menu.card.weightLabel": "વજન અને ભાવ",
  "menu.card.unitHeader": "₹ / પેક",
  "menu.card.packUnit": "પેક",
  "menu.card.familyUnit": "ફેમિલી",
  "menu.card.inquireBtn": "પૂછપરછ &rarr;",
  "menu.footer.note": "બધી વેરાયટી તાજા બેચમાં તૈયાર થાય છે &bull; પેક સાઇઝ: <strong>500g / 1kg</strong> &bull; સીધી પૂછપરછ પર કસ્ટમ ફેમિલી ઓર્ડર ઉપલબ્ધ.",
  "menu.footer.phones": "<strong>અભય સંઘવી:</strong> 94281 25019 &nbsp;|&nbsp; <strong>હિરેન સંઘવી:</strong> 94281 27368",
  "menu.footer.legacy": "mahavirkhakhra.vercel.app &bull; સ્વ. જિતેન્દ્ર ફૂલચંદભાઈ સંઘવીનો વારસો",
  "process.hero.eyebrow": "&#10022; રસોડાની કારીગરી",
  "process.hero.title": "અમારી બનાવવાની રીત અને ગુણવત્તા",
  "process.hero.desc": "દરેક કરકરા કોળિયાની શરૂઆત તવી ગરમ થાય તે પહેલાં જ થઈ જાય છે. જામનગરમાં મહાવીર ખાખરા ગૃહ ઉદ્યોગના ઘરે બનાવેલા ખાખરા પાછળના છ કાળજીભર્યા પગલાં જાણો.",
  "process.s1.title": "ઘરે બનાવેલા ખાખરા",
  "process.s1.text": "અમારા ખાખરા પરંપરાગત ગુજરાતી ઘરના રસોડાની કાળજી, સ્વાદ અને વિશ્વસનીય રીતોથી તૈયાર કરવામાં આવે છે.",
  "process.s2.title": "99% ઘઉં",
  "process.s2.text": "રોજિંદા પૌષ્ટિક અને પરંપરાગત ખાખરા માટે 99% આખા ઘઉંમાંથી બનાવવામાં આવે છે.",
  "process.s3.title": "અનાજ અને મસાલાની પસંદગી",
  "process.s3.text": "બિસ્કિટ, મસાલા, મેથી, આદુ મરચાં, જીરા અને લસણ ખાખરા માટે ઉત્તમ ઘઉં અને પસંદગીના શુદ્ધ મસાલા લેવામાં આવે છે.",
  "process.s4.title": "પરંપરાગત રીતે કણક બાંધવી",
  "process.s4.text": "દરેક સ્વાદ માટે સ્વચ્છ ધોરણો જાળવીને સંતુલિત પ્રમાણમાં કણક બાંધવામાં અને મસાલા મેળવવામાં આવે છે.",
  "process.s5.title": "પાતળું વણવું અને ધીમા તાપે શેકવું",
  "process.s5.text": "દરેક ખાખરો એકસરખો પાતળો વણીને ધીમા તાપે સતત દબાવીને શેકાય છે, જેથી ભેજ નીકળી જાય અને હળવી સોનેરી કરકરાશ મળે.",
  "process.s6.title": "કુદરતી ઠંડક અને સ્વચ્છ પેકિંગ",
  "process.s6.text": "તાજા શેકેલા ખાખરાની કરકરાશ જાળવવા કુદરતી રીતે ઠંડા થવા દઈને 500g અને 1kg પેકમાં કાળજીપૂર્વક સીલ કરવામાં આવે છે.",
  "process.cta": "તાજા બેચ વિશે પૂછપરછ કરો <span>&rarr;</span>",
  "contact.hero.eyebrow": "&#10022; અમારી સાથે જોડાઓ",
  "contact.hero.title": "સંપર્ક અને મુલાકાત",
  "contact.hero.desc": "આ ઓનલાઇન ચેકઆઉટ વગરની માહિતીપ્રદ વેબસાઇટ છે. જામનગરમાં તાજા બેચ અથવા પારિવારિક બલ્ક ઓર્ડર માટે સીધો સંપર્ક કરો.",
  "contact.visit.label": "અમારા ગૃહ ઉદ્યોગની મુલાકાત લો",
  "contact.visit.title": "જામનગર, ગુજરાત",
  "contact.visit.address": "મહાવીર ખાખરા ગૃહ ઉદ્યોગ<br />પહેલો માળ, ભુવા ની ડેલી<br />રતન બાઈ મસ્જિદ પાસે<br />કમલ જ્વેલર શોરૂમની પાછળ<br />જામનગર, ગુજરાત &mdash; 361001",
  "contact.visit.mapsBtn": "મેપમાં રસ્તો ખોલો <span>&#8599;</span>",
  "contact.direct.label": "સીધી પૂછપરછ",
  "contact.direct.whatsappLabel": "વોટ્સએપ:",
  "contact.direct.whatsappBtn": "વોટ્સએપ પર સંદેશ મોકલો &rarr;",
  "contact.direct.emailLabel": "ઇમેઇલ:",
  "contact.direct.instaLabel": "ઇન્સ્ટાગ્રામ:",
  "contact.direct.instaBtn": "ઇન્સ્ટાગ્રામ પર જોડાઓ!",
  "contact.direct.webLabel": "વેબસાઇટ:",
  "contact.hours.label": "સમય",
  "contact.hours.monSat": "<strong>સોમવાર &ndash; શનિવાર:</strong> સવારે 11:00 &ndash; સાંજે 8:00 IST",
  "contact.hours.sun": "<strong>રવિવાર:</strong> બંધ / પૂર્વ મુલાકાત મુજબ",
  "contact.form.title": "સંદેશ / પૂછપરછ મોકલો",
  "contact.form.desc": "સબમિટ કરવાથી તમારી ઇમેઇલ એપ ખુલશે અને પૂછપરછ dhairya23012009@gmail.com પર મોકલાશે.",
  "contact.form.nameLabel": "તમારું નામ",
  "contact.form.namePh": "દા.ત., રમેશભાઈ પટેલ",
  "contact.form.phoneLabel": "ફોન નંબર",
  "contact.form.phonePh": "+91 94281 XXXXX",
  "contact.form.emailLabel": "તમારો ઇમેઇલ",
  "contact.form.emailPh": "name@example.com",
  "contact.form.varietyLabel": "પસંદગીના ખાખરાની વેરાયટી",
  "contact.form.varietyPh": "દા.ત., બિસ્કિટ, મસાલા, આદુ મરચાં (500g)",
  "contact.form.msgLabel": "સંદેશ",
  "contact.form.msgPh": "અમે આપની શું મદદ કરી શકીએ તે લખો...",
  "contact.form.submitBtn": "પૂછપરછ મોકલો <span>&rarr;</span>",
  "privacy.hero.eyebrow": "&#10022; પારદર્શિતા અને વિશ્વાસ",
  "privacy.hero.title": "ગોપનીયતા નીતિ",
  "privacy.hero.sub": "છેલ્લો સુધારો: 25 ડિસેમ્બર, 2026 &bull; આ નીતિ mahavirkhakhra.vercel.app અને તેના મોબાઇલ એપ (PWA / Android TWA / APK) સ્વરૂપને લાગુ પડે છે.",
  "privacy.s1.title": "1. ફક્ત માહિતીપ્રદ વેબસાઇટ",
  "privacy.s1.text": "મહાવીર ખાખરા ગૃહ ઉદ્યોગ <strong>mahavirkhakhra.vercel.app</strong> ને ફક્ત માહિતીપ્રદ ઓળખ અને ડિજિટલ મેનુ કાર્ડ તરીકે ચલાવે છે. અમે ઓનલાઇન ચેકઆઉટ, પેમેન્ટ પ્રોસેસિંગ, યુઝર એકાઉન્ટ કે જાહેરાત ટ્રેકર્સ ચલાવતા નથી.",
  "privacy.s2.title": "2. તમે સ્વેચ્છાએ શેર કરેલી માહિતી",
  "privacy.s2.text": "<a href=\"/contact\" style=\"color:#b85d19;font-weight:600;\">સંપર્ક અને મુલાકાત</a> પેજ પરનું ફોર્મ તમારા ફોન કે કમ્પ્યુટરની ઇમેઇલ એપ ખોલીને <a href=\"mailto:dhairya23012009@gmail.com\" style=\"color:#b85d19;font-weight:600;\">dhairya23012009@gmail.com</a> પર સંદેશ મોકલે છે. ફોન અને વોટ્સએપ લિંક્સ સીધી તમારી ડાયલર કે વોટ્સએપ એપ ખોલે છે. આ વેબસાઇટ કોઈ ડેટાબેઝમાં ફોર્મની વિગતો સાચવતી નથી. તમે મોકલેલી માહિતી (જેમાં જામનગર ₹20 લોકલ ડિલિવરી કે ટ્રાન્સપોર્ટ આધારિત અન્ય શહેરની ડિલિવરી માટે આપેલું સરનામું અથવા શહેરની વિગત સામેલ છે) નો ઉપયોગ ફક્ત તમારી ખાખરા પૂછપરછનો જવાબ આપવા અને પિકઅપ કે ડિલિવરીની વ્યવસ્થા કરવા માટે જ થાય છે.",
  "privacy.s3.title": "3. સ્થાનિક સ્ટોરેજ, ઓફલાઇન કેશિંગ અને એપ નોટિફિકેશન",
  "privacy.s3.text": "જ્યારે તમે આ વેબસાઇટ Progressive Web App (PWA) કે Android Trusted Web Activity (TWA / APK) તરીકે ઇન્સ્ટોલ અથવા ઉપયોગ કરો છો, ત્યારે લોકલ સર્વિસ વર્કર ઓફલાઇન સૂચના પેજ (<code>offline.html</code>) અને મૂળભૂત સ્ટેટિક ફાઇલો (સ્ટાઇલ, સ્ક્રિપ્ટ, આઇકન, નોટિફિકેશન બેજ અને વેબ મેનિફેસ્ટ) તમારા બ્રાઉઝર અથવા એપ કેશમાં સાચવે છે, જેથી ઇન્ટરનેટ ન હોય ત્યારે ઓફલાઇન સ્ક્રીન બતાવી શકાય. ફક્ત તમારા ડિવાઇસ પર જ: <code>mk_lang</code> (<code>localStorage</code>) તમારી <code>ENG</code> / <code>GUJ</code> ભાષા પસંદગી માટે, <code>mk_intro_seen</code> (<code>localStorage</code> / <code>sessionStorage</code>) જેથી પહેલી મુલાકાતનું સ્વાગત એનિમેશન એક જ વાર ચાલે, અને <code>mk_welcome_shown</code> (<code>sessionStorage</code>) જેથી એપ ખોલતી વખતે સ્વાગત બેનર દર વખતે ફક્ત એક જ વાર દેખાય તે માટે સાચવવામાં આવે છે. જો તમે &ldquo;એલર્ટ ચાલુ કરો&rdquo; પર ટેપ કરીને મંજૂરી આપો, તો એપ અમારા લોગો સાથે સ્થાનિક સ્વાગત નોટિફિકેશન બતાવે છે; અમે કોઈ રિમોટ પુશ ટ્રેકિંગ સર્વર વાપરતા નથી. આ વેબસાઇટ GPS/લોકેશન, કેમેરા અને માઇક્રોફોન પરમિશન બ્લોક રાખે છે (<code>Permissions-Policy</code>) અને બેકગ્રાઉન્ડ કે અંતર આધારિત ટ્રેકિંગ કરતી નથી.",
  "privacy.s4.title": "4. થર્ડ-પાર્ટી સેવાઓ અને લિંક્સ",
  "privacy.s4.text": "પેજ પર ફોન્ટ્સ Google Fonts પરથી લોડ થાય છે અને Google Maps, Instagram તથા WhatsApp ની બહારની લિંક્સ છે. તે સેવાઓ વાપરતી વખતે તેમની પોતાની ગોપનીયતા નીતિ લાગુ પડે છે. અમારું હોસ્ટિંગ પ્રોવાઇડર (Vercel) સુરક્ષા અને વિશ્વસનીયતા માટે સામાન્ય સર્વર લોગ (જેમ કે IP એડ્રેસ અને બ્રાઉઝરની વિગત) રાખી શકે છે, જેમાં આ સાઇટ પરથી વૈકલ્પિક Android APK ડાઉનલોડ કરવાનો પણ સમાવેશ થાય છે. કૃપા કરીને અમારા <a href=\"/terms\" style=\"color:#b85d19;font-weight:600;\">નિયમો અને શરતો</a> પણ વાંચો.",
  "privacy.s5.title": "5. અમારો સંપર્ક કરો",
  "privacy.s5.text": "મહાવીર ખાખરા ગૃહ ઉદ્યોગ<br />પહેલો માળ, ભુવા ની ડેલી, રતન બાઈ મસ્જિદ પાસે, કમલ જ્વેલર શોરૂમની પાછળ, જામનગર, ગુજરાત &mdash; 361001, ભારત<br />ફોન: <a href=\"tel:+919428125019\" style=\"color:#b85d19;font-weight:600;\">+91 94281 25019</a> (અભય સંઘવી) / <a href=\"tel:+919428127368\" style=\"color:#b85d19;font-weight:600;\">+91 94281 27368</a> (હિરેન સંઘવી)<br />ઇમેઇલ: <a href=\"mailto:dhairya23012009@gmail.com\" style=\"color:#b85d19;font-weight:600;\">dhairya23012009@gmail.com</a>",
  "e404.eyebrow": "&#10022; ભૂલ 404",
  "e404.title": "પેજ મળ્યું નથી",
  "e404.desc": "તમે ખોલેલી લિંક કદાચ બદલાઈ ગઈ છે અથવા ખોટી લખાઈ છે. નીચેથી અમારા ઘરે બનાવેલા ખાખરાના સ્વાદ જુઓ અથવા હોમ પેજ પર પાછા જાઓ.",
  "e404.homeBtn": "હોમ પર જાઓ <span>&rarr;</span>",
  "e404.menuBtn": "મેનુ કાર્ડ જુઓ",
  "off.eyebrow": "&#10022; ઇન્ટરનેટ કનેક્શન નથી",
  "off.title": "તમે અત્યારે ઓફલાઇન છો",
  "off.desc": "ઇન્ટરનેટ કનેક્શન મળ્યું નથી. કૃપા કરીને તમારું Wi-Fi અથવા મોબાઇલ ડેટા તપાસો અને ફરી પ્રયાસ કરો. તમે નીચેથી જામનગરમાં અમારા પરિવારના રસોડે સીધો કોલ કરી શકો છો.",
  "off.retryBtn": "ફરી પ્રયાસ કરો",
  "off.callBtn": "કોલ કરો 94281 25019",
  "off.stillOffline": "હજી પણ ઓફલાઇન છે — કૃપા કરીને Wi-Fi અથવા મોબાઇલ ડેટા ચાલુ કરો.",
  "aria.bottomNav": "નીચેનું નેવિગેશન",
  "bnav.home": "હોમ",
  "bnav.menu": "મેનુ કાર્ડ",
  "bnav.process": "બનાવવાની રીત અને ગુણવત્તા",
  "bnav.contact": "સંપર્ક અને મુલાકાત",
  "bnav.about": "અમારા વિશે અને વારસો",
  "hinstall.aria": "Android એપ (APK) ઇન્સ્ટોલ કરો",
  "hinstall.label": "ઇન્સ્ટોલ",
  "hinstall.modalTitle": "મહાવીર ખાખરા એપ ઇન્સ્ટોલ કરો",
  "hinstall.modalIntro": "ઝડપી મેનુ અને સંપર્ક માટે તમારા ફોનની હોમ સ્ક્રીન પર મહાવીર ખાખરા ઉમેરો.",
  "hinstall.androidTitle": "Android (Chrome બ્રાઉઝર)",
  "hinstall.androidStep": "ઉપર જમણી બાજુના મેનુ (⋮) પર ટેપ કરો અને 'Install app' અથવા 'Add to Home screen' પસંદ કરો.",
  "hinstall.iosTitle": "iPhone / iPad (Safari બ્રાઉઝર)",
  "hinstall.iosStep": "Share બટન પર ટેપ કરો અને 'Add to Home Screen' પસંદ કરો.",
  "hinstall.apkNote": "સીધી APK ફાઇલ અપલોડ થયા પછી, આ બટન પર ટેપ કરવાથી APK સીધું ડાઉનલોડ થશે.",
  "hinstall.closeBtn": "સમજાઈ ગયું",
  "hinstall.closeAria": "ઇન્સ્ટોલ સૂચનાઓ બંધ કરો",
  "page.title.terms": "નિયમો અને શરતો | મહાવીર ખાખરા ગૃહ ઉદ્યોગ, જામનગર",
  "nav.terms": "નિયમો અને શરતો",
  "terms.hero.eyebrow": "&#10022; સરળ અને સ્પષ્ટ",
  "terms.hero.title": "નિયમો અને શરતો",
  "terms.hero.sub": "છેલ્લો સુધારો: 25 ડિસેમ્બર, 2026 &bull; આ નિયમો mahavirkhakhra.vercel.app અને તેના મોબાઇલ એપ (PWA / Android TWA / APK) સ્વરૂપને લાગુ પડે છે.",
  "terms.s1.title": "1. ફક્ત માહિતીપ્રદ હેતુ",
  "terms.s1.text": "<strong>mahavirkhakhra.vercel.app</strong> નો ઉપયોગ કરીને તમે આ સરળ નિયમો સાથે સહમત થાઓ છો. આ વેબસાઇટ જામનગર, ગુજરાતના મહાવીર ખાખરા ગૃહ ઉદ્યોગ માટે ફક્ત માહિતીપ્રદ ઓળખ અને ડિજિટલ મેનુ કાર્ડ છે. અહીં યુઝર એકાઉન્ટ, શોપિંગ કાર્ટ, ઓનલાઇન ચેકઆઉટ કે ઓટોમેટેડ પેમેન્ટની સુવિધા નથી.",
  "terms.s2.title": "2. મેનુ વિગતો, ભાવ અને ઉપલબ્ધતા",
  "terms.s2.text": "<a href=\"/menu\" style=\"color:#b85d19;font-weight:600;\">મેનુ કાર્ડ</a> પર દર્શાવેલા સ્વાદ, પેક વજન (500g અને 1kg) અને INR ભાવ સંદર્ભ માટે છે અને સામગ્રી કે બેચ મુજબ બદલાઈ શકે છે. પિકઅપ અથવા ડિલિવરી પહેલાં હાલના ભાવ, તાજા બેચની ઉપલબ્ધતા અને પારિવારિક બલ્ક ઓર્ડરના સમયની ખાતરી ફોન, વોટ્સએપ, ઇમેઇલ અથવા રૂબરૂ કરો. <strong>ડિલિવરી ચાર્જ:</strong> જામનગરમાં ડિલિવરી માટે ₹20 અલગથી લાગશે. અન્ય શહેરોમાં ડિલિવરી માટે ચાર્જ ટ્રાન્સપોર્ટ પર આધારિત રહેશે.",
  "terms.s3.title": "3. સામગ્રી અને એલર્જી અંગે સૂચના",
  "terms.s3.text": "અમારા ખાખરા આખા ઘઉંના લોટ (જેમાં ગ્લુટેન હોય છે) અને પરંપરાગત મસાલામાંથી એક જ પારિવારિક રસોડામાં તૈયાર થાય છે, જ્યાં લસણ અને તીખી વેરાયટી પણ બને છે. જો તમને કોઈ ખોરાકની એલર્જી, ગ્લુટેન પ્રત્યે સંવેદનશીલતા અથવા ખાસ આહાર નિયમો (જેમ કે જૈન / લસણ વગર) હોય, તો ઓર્ડર આપતાં પહેલાં અમારા પરિવાર સાથે સીધી ખાતરી કરી લો.",
  "terms.s4.title": "4. વૈકલ્પિક વેબ એપ (PWA), Android APK અને સ્વાગત નોટિફિકેશન",
  "terms.s4.text": "આ સાઇટને હોમ સ્ક્રીન પર ઉમેરવી કે વૈકલ્પિક Android APK ડાઉનલોડ કરવું સંપૂર્ણપણે તમારી પસંદગી છે. સત્તાવાર એપ પેકેજ ફક્ત <strong>mahavirkhakhra.vercel.app</strong> અથવા અમારા પરિવાર પાસેથી જ ડાઉનલોડ કરો. ઇન્સ્ટોલ કરેલી એપ ખોલતાં દર વખતે એક જ વાર અમારા લોગો સાથે ટૂંકું ઇન-એપ સ્વાગત બેનર દેખાય છે (કોઈ પરમિશનની જરૂર નથી). વૈકલ્પિક Android સ્ટેટસ-બાર સ્વાગત નોટિફિકેશન ફક્ત તમે મંજૂરી આપ્યા પછી જ સ્થાનિક રીતે બતાવવામાં આવે છે, તે તમારા ડિવાઇસ સેટિંગ્સ પર આધાર રાખે છે અને દરેક ડિવાઇસ પર ફરજિયાત દેખાય તેની ખાતરી નથી. અમે બેકગ્રાઉન્ડ GPS/લોકેશન ટ્રેકિંગ કે માર્કેટિંગ પુશ એલર્ટ મોકલતા નથી. ઇન્ટરનેટ બંધ હોય ત્યારે એપ જૂના મેનુને બદલે ઓફલાઇન સૂચના સ્ક્રીન બતાવે છે, જેથી જૂના ભાવ કે ઉપલબ્ધતા પર આધાર ન રાખવો પડે.",
  "terms.s5.title": "5. બ્રાન્ડ સામગ્રી અને યોગ્ય ઉપયોગ",
  "terms.s5.text": "મહાવીર ખાખરા ગૃહ ઉદ્યોગનું નામ, લોગો, ખાખરાના ફોટો, મેનુ ડિઝાઇન અને લખાણ બ્રાન્ડની માલિકીના છે. તમે અંગત કે પારિવારિક ઉપયોગ માટે મેનુ કાર્ડ જોઈ, લિંક શેર કરી અને પ્રિન્ટ કરી શકો છો. મંજૂરી વગર અમારા ફોટો કે બ્રાન્ડિંગનો વ્યાવસાયિક ઉપયોગ, નકલ કે ફેરફાર ન કરો.",
  "terms.s6.title": "6. બહારની લિંક્સ અને ઉપલબ્ધતા",
  "terms.s6.text": "Google Maps, Instagram, WhatsApp અને તમારી ઇમેઇલ કે ફોન એપની લિંક્સ તૃતીય-પક્ષ સેવાઓ ખોલે છે, જે તેમના પોતાના નિયમો હેઠળ ચાલે છે. અમે માહિતી સાચી અને ઉપલબ્ધ રાખવાનો પ્રયાસ કરીએ છીએ, પરંતુ વેબસાઇટ &ldquo;જેમ છે તેમ&rdquo; ધોરણે આપવામાં આવે છે.",
  "terms.s7.title": "7. ફેરફારો, લાગુ કાયદો અને સંપર્ક",
  "terms.s7.text": "મેનુ, વેબસાઇટ કે એપની સુવિધાઓ બદલાતાં અમે આ નિયમોમાં સુધારો કરી શકીએ છીએ; સુધારેલી તારીખ આ પેજની ટોચ પર દેખાશે. આ નિયમો ભારતના લાગુ કાયદા હેઠળ રહેશે. કોઈપણ પ્રશ્ન માટે અમારી <a href=\"/privacy\" style=\"color:#b85d19;font-weight:600;\">ગોપનીયતા નીતિ</a> જુઓ અથવા સીધો સંપર્ક કરો:<br />મહાવીર ખાખરા ગૃહ ઉદ્યોગ<br />પહેલો માળ, ભુવા ની ડેલી, રતન બાઈ મસ્જિદ પાસે, કમલ જ્વેલર શોરૂમની પાછળ, જામનગર, ગુજરાત &mdash; 361001, ભારત<br />ફોન: <a href=\"tel:+919428125019\" style=\"color:#b85d19;font-weight:600;\">+91 94281 25019</a> (અભય સંઘવી) / <a href=\"tel:+919428127368\" style=\"color:#b85d19;font-weight:600;\">+91 94281 27368</a> (હિરેન સંઘવી)<br />ઇમેઇલ: <a href=\"mailto:dhairya23012009@gmail.com\" style=\"color:#b85d19;font-weight:600;\">dhairya23012009@gmail.com</a>",
  "welcome.meta": "મહાવીર ખાખરા • સ્વાગત છે",
  "welcome.title": "મહાવીર ખાખરામાં આપનું સ્વાગત છે!",
  "welcome.sysTitle": "મહાવીર ખાખરા ગૃહ ઉદ્યોગમાં આપનું સ્વાગત છે!",
  "welcome.body": "જામનગરના તાજા 99% ઘઉંના ગુજરાતી ખાખરા.",
  "welcome.allowBtn": "એલર્ટ ચાલુ કરો",
  "welcome.closeAria": "સ્વાગત સૂચના બંધ કરો",
  "privacy.s3.stepsTitle": "નોટિફિકેશન બંધ કરવા અથવા સ્થાનિક ડેટા સાફ કરવાની રીત",
  "privacy.s3.step1": "<strong>Android એપ / APK (નોટિફિકેશન):</strong> <em>Settings &rarr; Apps &rarr; Mahavir Khakhra &rarr; Notifications</em> ખોલીને નોટિફિકેશન બંધ કરો.",
  "privacy.s3.step2": "<strong>બ્રાઉઝર (નોટિફિકેશન):</strong> એડ્રેસ બારની બાજુમાં સાઇટ-ઇન્ફો આઇકન પર ટેપ કરો &rarr; <em>Permissions / Site settings &rarr; Notifications</em> &rarr; <em>Block</em> પસંદ કરો.",
  "privacy.s3.step3": "<strong>કેશ અને સેવ કરેલી પસંદગીઓ સાફ કરો:</strong> Android પર <em>Settings &rarr; Apps &rarr; Mahavir Khakhra &rarr; Storage &amp; cache &rarr; Clear storage / Clear cache</em> કરો. Chrome માં <em>Site settings &rarr; Delete &amp; reset</em> ખોલો (આથી ભાષા, એનિમેશન અને ઓફલાઇન ફાઇલો રીસેટ થશે).",
  "terms.s4.stepsTitle": "એપ, APK અને એલર્ટ સુરક્ષિત રીતે વાપરવાના પગલાં",
  "terms.s4.step1": "<strong>પગલું 1 &mdash; સત્તાવાર સ્ત્રોતથી ઇન્સ્ટોલ કરો:</strong> બ્રાઉઝરના <em>Install app / Add to Home screen</em> વિકલ્પનો ઉપયોગ કરો અથવા સત્તાવાર APK ફક્ત <strong>mahavirkhakhra.vercel.app</strong> પરથી જ ડાઉનલોડ કરો. સીધી APK ફાઇલ માટે Android એક વખત બ્રાઉઝરથી ઇન્સ્ટોલ કરવાની મંજૂરી માંગી શકે છે.",
  "terms.s4.step2": "<strong>પગલું 2 &mdash; વૈકલ્પિક સ્વાગત એલર્ટ:</strong> જો તમને અમારા લોગો સાથે સ્થાનિક સ્ટેટસ-બાર સ્વાગત નોટિફિકેશન જોઈતું હોય તો જ બેનરમાં <em>એલર્ટ ચાલુ કરો</em> પર ટેપ કરો. તમે તેને છોડીને સામાન્ય રીતે એપ વાપરી શકો છો.",
  "terms.s4.step3": "<strong>પગલું 3 &mdash; ગમે ત્યારે બંધ કરો અથવા દૂર કરો:</strong> ડિવાઇસ કે બ્રાઉઝર સેટિંગ્સમાંથી ગમે ત્યારે નોટિફિકેશન બંધ કરો અથવા ડેટા સાફ કરો (વિગતવાર પગલાં માટે અમારી <a href=\"/privacy\" style=\"color:#b85d19;font-weight:600;\">ગોપનીયતા નીતિ</a> જુઓ), અથવા સામાન્ય રીતે એપ અનઇન્સ્ટોલ કરો.",
  "menu.shareBtn": "<svg viewBox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><line x1=\"8.59\" y1=\"13.51\" x2=\"15.42\" y2=\"17.49\"/><line x1=\"15.41\" y1=\"6.51\" x2=\"8.59\" y2=\"10.49\"/></svg><span>મેનુ શેર કરો</span>",
  "wa.builder.eyebrow": "✦ ઝડપી વોટ્સએપ પૂછપરછ",
  "wa.builder.title": "તમારી પૂછપરછ યાદી બનાવો",
  "wa.builder.sub": "નીચેથી પેક સાઇઝ અને સંખ્યા પસંદ કરો અને સીધી વોટ્સએપ પર યાદી મોકલો. ઓનલાઇન પેમેન્ટની જરૂર નથી.",
  "wa.builder.estLabel": "અંદાજિત કુલ:",
  "wa.builder.clear": "સાફ કરો",
  "wa.builder.send": "વોટ્સએપ પર યાદી મોકલો →",
  "contact.copyAddr": "સરનામું કોપી કરો",
  "contact.copied": "કોપી થઈ ગયું!",
  "status.open": "અત્યારે ખુલ્લું છે",
  "status.closed": "અત્યારે બંધ છે",
  "wa.builder.deliveryNote": "<strong>ડિલિવરી ચાર્જ:</strong> જામનગરમાં ડિલિવરી માટે ₹20 અલગથી લેવામાં આવશે. અન્ય શહેર માટે ડિલિવરી ચાર્જ ટ્રાન્સપોર્ટ પર આધારિત રહેશે."
};

  var GU_TICKER_LINES = [
  "અસલ ઘરે બનાવેલા ગુજરાતી ખાખરા — 99% આખા ઘઉંમાંથી તૈયાર.",
  "શુદ્ધ પરંપરાગત મસાલાથી બનાવેલા, કૃત્રિમ રંગો કે પ્રિઝર્વેટિવ્સ વગર.",
  "રોજિંદા ઘર અને પરિવાર માટે 500g અને 1kg પેકમાં તાજા બેચ.",
  "સ્વ. જિતેન્દ્ર ફૂલચંદભાઈ સંઘવીની શુદ્ધતા અને પારિવારિક વારસાને આગળ ધપાવી રહ્યા છીએ.",
  "₹130 થી ₹300 સુધીના સ્પષ્ટ INR ભાવ — અમારું પ્રિન્ટેબલ મેનુ કાર્ડ ગમે ત્યારે જુઓ.",
  "સોમવાર થી શનિવાર, સવારે 11:00 – સાંજે 8:00 (IST) ભુવા ની ડેલી, જામનગર ખાતે ખુલ્લું.",
  "માહિતીપ્રદ વેબસાઇટ — અભય સંઘવી (94281 25019) અથવા હિરેન સંઘવી (94281 27368) પર કોલ કરો.",
  "પારિવારિક કે બલ્ક ઓર્ડર માટે જામનગરમાં ફોન, ઇમેઇલ અથવા રૂબરૂ સીધો સંપર્ક કરો."
];

  var GU_MENU_FILTER = {
  "All": [
    "ખાખરાના સ્વાદ",
    "હાથે શેકેલા બધા 6 સ્વાદ — પેક વજન અને ભાવ એક નજરે સરખાવો."
  ],
  "130": [
    "₹130 – ₹260 શ્રેણી",
    "₹130 (500g) • ₹260 (1kg) ભાવ ધરાવતા સ્વાદ બતાવી રહ્યા છીએ."
  ],
  "150": [
    "₹150 – ₹300 શ્રેણી",
    "₹150 (500g) • ₹300 (1kg) ભાવ ધરાવતા સ્વાદ બતાવી રહ્યા છીએ."
  ]
};

  var GU_FLAVOR_MAP = {
  "Biscuit Khakhra": "બિસ્કિટ ખાખરા",
  "Masala Khakhra": "મસાલા ખાખરા",
  "Methi Khakhra": "મેથી ખાખરા",
  "Adu Marcha Khakhra": "આદુ મરચાં ખાખરા",
  "Zeera Khakhra": "જીરા ખાખરા",
  "Garlic Khakhra": "લસણ ખાખરા"
};

  var EN_MENU_FILTER = {
    All: ["Khakhra Flavors", "All 6 hand-roasted flavors \u2014 compare pack weights and prices at a glance."],
    "130": ["\u20b9130 \u2013 \u20b9260 Range", "Showing flavors priced \u20b9130 (500g) \u2022 \u20b9260 (1kg)."],
    "150": ["\u20b9150 \u2013 \u20b9300 Range", "Showing flavors priced \u20b9150 (500g) \u2022 \u20b9300 (1kg)."]
  };

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get("lang");
      if (q === "gu" || q === "en") {
        localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "gu" || saved === "en") return saved;
    } catch (e) {}
    return "en";
  }

  function getPageKey() {
    if (document.body && document.body.getAttribute("data-page")) {
      return document.body.getAttribute("data-page");
    }
    var path = (window.location.pathname || "/").toLowerCase();
    var file = path.split("/").pop() || "index.html";
    file = file.replace(/\.html$/, "");
    if (!file || file === "index") return "index";
    if (["about", "menu", "process", "contact", "privacy", "terms", "404", "offline"].indexOf(file) !== -1) {
      return file;
    }
    return "index";
  }

  var originalTitle = document.title;
  var currentLang = detectInitialLang();

  function captureOriginals() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el.dataset.enText === undefined) el.dataset.enText = el.textContent;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      if (el.dataset.enHtml === undefined) el.dataset.enHtml = el.innerHTML;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      if (el.dataset.enPlaceholder === undefined) {
        el.dataset.enPlaceholder = el.getAttribute("placeholder") || "";
      }
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      if (el.dataset.enAria === undefined) {
        el.dataset.enAria = el.getAttribute("aria-label") || "";
      }
    });
  }

  function syncToggleButtons(lang) {
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function applyLang(lang, shouldPersist) {
    if (lang !== "gu" && lang !== "en") lang = "en";
    currentLang = lang;
    captureOriginals();

    document.documentElement.lang = lang === "gu" ? "gu" : "en-IN";
    document.documentElement.setAttribute("data-lang", lang);

    if (shouldPersist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }

    var titleKey = "page.title." + getPageKey();
    if (lang === "gu" && GU_STRINGS[titleKey]) {
      document.title = GU_STRINGS[titleKey];
    } else {
      document.title = originalTitle;
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (lang === "gu" && GU_STRINGS[key] !== undefined) {
        el.textContent = GU_STRINGS[key];
      } else if (el.dataset.enText !== undefined) {
        el.textContent = el.dataset.enText;
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (lang === "gu" && GU_STRINGS[key] !== undefined) {
        el.innerHTML = GU_STRINGS[key];
      } else if (el.dataset.enHtml !== undefined) {
        el.innerHTML = el.dataset.enHtml;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (lang === "gu" && GU_STRINGS[key] !== undefined) {
        el.setAttribute("placeholder", GU_STRINGS[key]);
      } else if (el.dataset.enPlaceholder !== undefined) {
        el.setAttribute("placeholder", el.dataset.enPlaceholder);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (lang === "gu" && GU_STRINGS[key] !== undefined) {
        el.setAttribute("aria-label", GU_STRINGS[key]);
      } else if (el.dataset.enAria !== undefined) {
        el.setAttribute("aria-label", el.dataset.enAria);
      }
    });

    var varietyInput = document.getElementById("variety");
    if (varietyInput) {
      var params = new URLSearchParams(window.location.search);
      var fParam = params.get("flavor");
      if (fParam) {
        var enVal = fParam + " (500g / 1kg)";
        var guVal = (GU_FLAVOR_MAP[fParam] || fParam) + " (500g / 1kg)";
        if (!varietyInput.value || varietyInput.value === enVal || varietyInput.value === guVal) {
          varietyInput.value = lang === "gu" ? guVal : enVal;
        }
      }
    }

    syncToggleButtons(lang);

    try {
      document.dispatchEvent(new CustomEvent("mk:langchange", { detail: { lang: lang } }));
    } catch (e) {}
  }

  window.MK_I18N = {
    getLang: function () { return currentLang; },
    setLang: function (lang) { applyLang(lang, true); },
    t: function (key, fallback) {
      if (currentLang === "gu" && GU_STRINGS[key] !== undefined) return GU_STRINGS[key];
      return fallback !== undefined ? fallback : key;
    },
    getTickerLines: function () {
      return currentLang === "gu" ? GU_TICKER_LINES : null;
    },
    getMenuFilterCopy: function (tier) {
      return currentLang === "gu" ? GU_MENU_FILTER[tier] : EN_MENU_FILTER[tier];
    },
    getFlavorLabel: function (enName) {
      return currentLang === "gu" ? (GU_FLAVOR_MAP[enName] || enName) : enName;
    }
  };

  function bindButtons() {
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-set-lang");
        if (target && target !== currentLang) {
          applyLang(target, true);
        }
      });
    });
  }

  function init() {
    bindButtons();
    applyLang(currentLang, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
