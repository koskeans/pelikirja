# Football Glossary

Concept-keyed multilingual football dictionary for Pelikirja.

**Conventions:**
- `Key`: Stable, language-neutral `kebab-case` identifier for the football concept.
- Language columns use ISO 639-1 codes (`en`, `fi`, ...).
- The **first term** in each language cell is the **canonical team term**. Additional comma-separated terms are accepted synonyms or pitch-side aliases.

---

## 1. Formations & Positions (Dutch Numbering)

| Key | `en` | `fi` | Context |
| :--- | :--- | :--- | :--- |
| `base-framing` | base framing | perusraamit | Team-level baseline setup (audience, formations, numbering) |
| `base-formation` | base formation | perusmuoto | Default team shape (4-2-3-1) |
| `high-press-formation` | high-press formation | korkean prässin muoto | Pressing shape (3-2-3-2) |
| `dutch-numbering` | Dutch position numbers | hollantilaiset numerot | Numbering system: 1 GK, 5 LB, 4 LCB, 3 RCB, 2 RB, 6/8 pivot, 11 LW, 10 AM, 7 RW, 9 ST |
| `goalkeeper` | goalkeeper, GK (`#1`) | maalivahti (`1`) | Position #1 |
| `right-back` | right-back, RB (`#2`) | oikea laitapakki (`2`) | Position #2 |
| `right-center-back` | right center-back, RCB (`#3`) | oikea toppari (`3`) | Position #3 |
| `left-center-back` | left center-back, LCB (`#4`) | vasen toppari (`4`) | Position #4 |
| `left-back` | left-back, LB (`#5`) | vasen laitapakki (`5`) | Position #5 |
| `center-back` | center-back, CB | toppari, keskuspuolustaja | Central defender (#3, #4) |
| `fullback` | fullback, FB | laitapakki, pakki | Wide defender (#2, #5) |
| `holding-midfielder` | holding midfielder, #6 | kutospaikka, pohjapelaaja (`6`) | Deep central midfielder (#6) |
| `central-midfielder` | central midfielder, #8 | kasipaikka (`8`) | Box-to-box / second pivot midfielder (#8) |
| `double-pivot` | double pivot (`#6` & `#8`) | tuplapohja (`6` ja `8`) | Two holding/central midfielders operating together |
| `attacking-midfielder` | attacking midfielder, #10 | kymppipaikka (`10`) | Central playmaker between opponent midfield and defense (#10) |
| `right-winger` | right winger, RW (`#7`) | oikea laituri (`7`) | Position #7 |
| `left-winger` | left winger, LW (`#11`) | vasen laituri (`11`) | Position #11 |
| `winger` | winger | laituri, laita | Wide attacker (#7, #11) |
| `striker` | striker, center-forward, #9 | kärki, keskushyökkääjä, ysipaikka (`9`) | Central forward (#9) |
| `back-four` | back four | neljän linja, puolustuslinja | Four-defender line (`5-4-3-2`) |

---

## 2. Pitch Zones, Channels & Spacing

| Key | `en` | `fi` | Context |
| :--- | :--- | :--- | :--- |
| `center` | center, central lane | keskusta | Central vertical corridor of the pitch |
| `half-space` | half-space | välikaista | Vertical channel between the center and the wide lane |
| `wide-lane` | wide lane, touchline corridor | laitakaista, laita | Outermost vertical corridor near the touchline |
| `pocket` | pocket | tasku | Space surrounded by 4 opponents between lines |
| `front-pocket` | front pocket | etutasku | Just behind the line to be bypassed with space behind the back to turn |
| `back-pocket` | back pocket, close to the next line | takatasku, lähellä seuraavaa linjaa | Deep inside the pocket with tight pressure behind the back; play one-touch instead of turning |
| `ten-pocket` | #10 pocket | 10-tasku | Central pocket in front of the opponent's/own back line |
| `space-in-behind` | space in behind | selusta | Space behind the defensive line |
| `between-the-lines` | between the lines | linjojen väli | Horizontal space between two opponent lines (e.g., midfield and defense) |
| `gap` | gap | väli | Opening between two defenders in the same line |
| `passing-lane` | passing lane | syöttölinja | Unobstructed path for a pass between two teammates |
| `cover-shadow` | cover shadow | syöttövarjo | Area behind a pressing defender where a pass is blocked |
| `penalty-box` | penalty box, box | boksi, rangaistusalue | 18-yard penalty area |
| `goalpost` | goalpost | maalitolppa | Upright post of the goal |
| `near-post` | near post | etutolppa | Goalpost closer to the ball |
| `far-post` | far post | takatolppa | Goalpost farther from the ball |
| `conga-line` | conga line | possujuna | Undesired vertical stacking of two consecutive players in the same lane |
| `width` | width | leveys | Horizontal stretch across the pitch |
| `depth` | depth | syvyys | Vertical stretch from back to front |
| `horizontal-compactness` | horizontal compactness | leveyssuuntainen tiiviys | Narrow horizontal spacing when defending |
| `vertical-compactness` | vertical compactness | syvyyssuuntainen tiiviys | Short distance between defensive lines |

---

## 3. Superiority Concepts

| Key | `en` | `fi` | Context |
| :--- | :--- | :--- | :--- |
| `superiority-concepts` | superiority concepts | edun käsitteet | Framework of four advantage types used to break opponent lines |
| `numerical-superiority` | numerical superiority | määrällinen etu, ylivoima | More own players than opponents in a zone (e.g., `4v2`, `5v3`, `2v1`) |
| `positional-superiority` | positional superiority | positionaalinen etu | Better positioning relative to opponent lines (between/behind lines, open body shape, open lanes) |
| `dynamic-superiority` | dynamic superiority | dynaaminen etu, vauhtietu | Moving at speed into space against a stationary or poorly oriented defender |
| `qualitative-superiority` | qualitative superiority | laadullinen etu | `1v1` mismatch in skill, pace, or physicality |
| `overload` | overload | ylivoima, painopisteen ylivoima | Deliberate numerical superiority created in one area of the pitch |
| `isolation-1v1` | 1v1 isolation | 1v1-eristäminen | Isolating a skilled attacker in a `1v1` duel with space |

---

## 4. Ball Actions, Passing & Movement

| Key | `en` | `fi` | Context |
| :--- | :--- | :--- | :--- |
| `scanning` | scanning | skannaus | Checking surroundings over the shoulder before receiving |
| `continuous-scanning` | continuous scanning | jatkuva skannaus | Ongoing awareness so the player knows their pocket situation before the ball arrives |
| `open-body-shape` | open body shape | avoin peliasento, avoin asento | Body angled to see both the ball and the space ahead |
| `half-turn` | half-turn | puolikäännös | Receiving side-on to turn forward in one movement |
| `turning` | turning | kääntyminen | Rotating with the ball to face the opponent's goal |
| `carrying` | carrying, dribbling | kuljettaminen, kuljetus | Moving forward with the ball at feet |
| `driving-into-space` | driving into empty space | tyhjään tilaan kuljettaminen | Carrying into open space to draw a defender and engage the next line |
| `engaging-next-line` | engaging the next line | seuraavan linjan haastaminen | Driving at or threatening the next defensive line to force a defender to step out |
| `fixing-defender` | fixing a defender, pinning | puolustajan sitominen | Drawing or holding a defender so a teammate becomes free |
| `line-breaking-pass` | line-breaking pass | linjan murtava syöttö | Forward pass that bypasses an opponent line |
| `one-touch-layoff` | one-touch lay-off | yhden kosketuksen seinä, yhdellä kosketuksella | Single-touch set pass to a forward-facing support player / third man |
| `bounce-pass` | bounce pass, wall pass | käyttöpallo, seinäsyöttö | Short return pass from a player dropped into the line to draw defenders tighter and open space elsewhere |
| `third-man` | third man | kolmas pelaaja | Forward-facing player who receives the lay-off from a teammate unreachable directly |
| `third-man-run` | third-man run | kolmannen pelaajan liike | Timed run by the third player to receive the bounce/lay-off in stride |
| `support-run` | support run | tukiliike | Movement to offer a close, forward-facing passing option |
| `support-run-sharpness` | sharpness of the support run | tukiliikkeen terävyys | Speed, timing, and decisiveness of the supporting run |
| `center-of-the-game` | center of the game | pelin keskus | Active ball zone where 1st/2nd/3rd attacking and defending roles operate |
| `first-attacker` | 1st attacker, ball carrier | 1. hyökkääjä, pallollinen | Player in possession deciding to drive, pass, take on 1v1, or finish |
| `second-attacker` | 2nd attacker, supporting player | 2. hyökkääjä, tuki pallolliselle | Player providing immediate passing support to the ball carrier |
| `forms-of-support` | forms of support for the ball carrier | pallollisen pelaajan tuen eri muodot | Opening passing lanes wide/laterally, forward (between lines/pockets), and underneath/behind the ball |
| `third-attacker` | 3rd attacker | 3. hyökkääjä | Far/deep attacker creating width, depth in behind, third-man runs, box occupation, or rest-defense |
| `forward-play` | forward play | eteenpäin pelaaminen | Immediately progressing upward once facing forward |
| `player-movement` | player movement | liikkuminen | Creating superiority off the ball by moving into space or pockets |
| `dropping-into-line` | dropping into the line to be bypassed | valuminen ohitettavaan linjaan | Moving down into the opponent line to receive and bounce back |
| `run-in-behind` | movement in behind, run in behind | liike linjan taakse, pystyjuoksu | Off-the-ball run behind the opponent's defensive line |
| `winger-fullback-rotation` | winger–fullback rotation | laituri–pakki-rotaatio | Complementary width/half-space interchange between winger and fullback |
| `take-on-1v1` | 1v1 take-on | 1v1-haasto | Directly beating an opponent in a 1v1 duel |
| `change-of-pace` | change of pace | rytminvaihto | Sudden acceleration or tempo shift to beat a defender |
| `switch-of-play` | switch of play | painopisteen vaihto | Moving the ball from one side of the pitch to the opposite side |
| `overlap` | overlap | taustakierto | Run around the outside of the ball carrier |
| `underlap` | underlap | sisäkierto | Run on the inside (half-space) of the wide ball carrier |

---

## 5. Phases of Play: Build-up, Progression & Scoring

| Key | `en` | `fi` | Context |
| :--- | :--- | :--- | :--- |
| `game-principles` | game principles | pelin periaatteet | Core tactical rules guiding every phase of play |
| `build-up` | build-up | pelin avaaminen, avauspelaaminen | Playing out from the back against the first pressing line (e.g., `4v2`, `5v3`) |
| `progression` | progression | eteneminen | Advancing the ball past opponent lines toward the final third |
| `pocket-play` | pocket play | taskupeli | Moving into pockets and combining in/around pockets |
| `moving-into-pockets` | moving into pockets and playing in pockets | taskuihin liikkuminen ja taskussa pelaaminen | Priority teaching concept for breaking lines |
| `final-third` | final third | hyökkäyskolmannes | Attacking third of the pitch |
| `scoring` | scoring, finishing | maalinteko | Creating and converting chances in the final third |
| `getting-into-box` | getting inside the penalty box | boksiin sisään pääseminen | Primary attacking objective in the final third |
| `box-occupation` | box occupation | boksitäyttö | Committing 4–5 attackers into dangerous zones inside the penalty box |
| `cross` | cross | keskitys | Ball delivered from wide into the penalty box |
| `cut-back` | cut-back | syöttö takaviistoon | Low angled pass pulled back from the byline toward penalty spot/edge of box |
| `shot-on-target` | shot on target | laukaus maalia kohti | Finish directed inside the frame of the goal |
| `rest-defense` | rest-defense | suojaus pallon alla, kenttätasapaino | Defensive structure maintained behind the ball while attacking |
| `plus-one-behind-ball` | +1 extra player behind the ball | yksi pelaaja enemmän alhaalla | Rest-defense rule keeping one more defender than the opponent's highest attackers |
| `protect-ten-pocket` | protecting the #10 pocket | 10-taskun suojaaminen | Denying the opponent's central counter-attacking pocket behind our midfield |

---

## 6. Defending & Pressing

| Key | `en` | `fi` | Context |
| :--- | :--- | :--- | :--- |
| `defending` | defending | puolustaminen | Out-of-possession organization and actions |
| `high-press` | high press | korkea prässi | Aggressive pressing high up the pitch (in 3-2-3-2) |
| `pressing-trigger` | pressing trigger | prässin laukaisija | Cue that initiates the collective press (e.g., pass to fullback, poor touch) |
| `pressing-trap` | pressing trap | prässiloukku | Designed zone where the team invites a pass and springs a press |
| `wide-trap` | wide trap | laitaloukku | Pressing trap near the touchline using the sideline as an extra defender |
| `curved-press` | curved press | kaareva prässi | Angled pressing run that uses cover shadow to block the central pass |
| `forcing-wide` | forcing play wide | laitaan ohjaaminen | Directing the ball carrier away from the center toward the touchline |
| `tucking-inside` | tucking inside | kaventaminen | Far-side winger or defender narrowing into the half-space (or goalpost) |
| `far-winger-tuck` | far-side winger tucks into half-space or to the goalpost | laita kaventaa välikaistalle, tai jopa maalitolpalle asti | Team horizontal compactness rule |
| `winning-the-ball` | winning the ball | riistäminen, riistää | First defensive priority: actively regaining possession |
| `denying-in-behind` | denying passes in behind | selustaan pelaamisen estäminen, estää selustaan pelaaminen | Second defensive priority: preventing balls behind the back line |
| `closing-the-gate` | closing the "gate" | "portin" sulkeminen, toppari sulkee "portin" | Center-back positioning between the cross trajectory and the goal |
| `covering` | covering | paikkaaminen, paikkaa | `#6`/`#8` dropping to cover center when a center-back steps out |
| `goal-side` | goal-side (between opponent and goal) | pelaajan ja maalin välissä | Core 1v1 and box defending positioning rule |
| `goal-player-ball-triangle` | goal–player–ball triangle | maali–pelaaja–pallo-kolmio | Controlling defender's positioning seeing both the ball and the marked attacker while staying goal-side |
| `first-defender` | 1st defender, pressing defender | 1. puolustaja, paine | Nearest defender applying pressure, forcing wide, and blocking central lanes with cover shadow |
| `second-defender` | 2nd defender, covering defender | 2. puolustaja, tuki, varmistus | Supporting defender behind the 1st defender closing passing lanes and covering if beaten |
| `controlling-defender` | 3rd defender, controlling defender | 3. puolustaja, kontrolloiva rooli | Far/deep defender providing balance, marking, and controlling space in behind in the goal–player–ball triangle |
| `marking` | marking | vartiointi | Tracking and staying tight to an assigned opponent |
| `zonal-defending` | zonal defending | aluepuolustaminen | Defending spaces and passing lanes rather than pure man-marking |
| `tracking-a-run` | tracking a run | juoksun seuraaminen | Matching an opponent's off-the-ball run toward goal |

---

## 7. Transitions

| Key | `en` | `fi` | Context |
| :--- | :--- | :--- | :--- |
| `transitions` | transitions | tilanteenvaihdot | Moments immediately after possession changes |
| `negative-transition` | negative transition, loss of possession | pallonmenetys, tilanteenvaihto puolustamiseen | Transition from attack to defense immediately upon losing the ball |
| `positive-transition` | positive transition, winning possession | pallonriisto, tilanteenvaihto hyökkäämiseen | Transition from defense to attack immediately upon winning the ball |
| `counter-pressing` | counter-pressing | vastaprässi | Immediate high-intensity press right after losing the ball |
| `five-second-rule` | 5-second rule | 5 s sääntö | Counter-press aggressively for 5 seconds upon losing the ball |
| `progress-first-transition` | progress first by passing or carrying | eteneminen syöttämällä tai kuljettamalla ensin | Primary option in positive transition |
| `retaining-possession` | retaining possession | pallon säilyttäminen | Secondary option in positive transition when immediate progression is blocked |
| `counter-attack` | counter-attack | vastahyökkäys | Fast vertical attack against an unorganized opponent |
| `recovery-run` | recovery run | paluujuoksu | Sprint back into defensive shape when the counter-press is beaten |

---

## 8. Team Coaching Phrases & Mantras

| Key | `en` | `fi` | Context |
| :--- | :--- | :--- | :--- |
| `mantra-no-conga-line` | "No conga line" | "Ei possujunaa" | Never place two consecutive players in the same vertical lane |
| `mantra-enter-box-boldly` | "Enter the box boldly" | "Boksiin pitää mennä röyhkeästi" | Attackers must commit assertively into scoring areas |
| `mantra-shots-on-target` | "Shots on target can go in. Shots off target cannot." | "Maalia kohti menevät voi mennä sisään. Ohi menevät ei." | Finishing mindset cue for youth players |
| `mantra-two-nearest` | "2 nearest immediately" | "2 lähintä heti" | Immediate counter-pressing cue upon losing possession |
| `mantra-cbs-stay-central` | "Center-backs stay central as long as possible" | "Topparit pysyvät keskellä niin pitkään kuin mahdollista" | Box and 1v1 defensive discipline for center-backs |

---

## 9. Training & Drill Terms

| Key | `en` | `fi` | Context |
| :--- | :--- | :--- | :--- |
| `warmup` | warmup | alkulämmittely | Opening activation and ball-familiarization phase of a training session |
| `passing` | passing | syöttäminen | Technical and tactical passing theme or practice focus |
| `cone` | cone | tötsä | Pitch marker used to define grid boundaries, gates, or passing stations |
| `joker` | joker, neutral player | jokeri, neutraali pelaaja | Neutral player who plays with the team in possession to create numerical superiority |
| `mini-goal` | mini-goal | pienmaali | Small target goal used in small-sided games and transition drills |
| `passing-circuit` | passing circuit | syöttökierto | Structured multi-step passing and movement sequence around stations |
| `rondo` | rondo | rondo, pallonhallintaneliö | Small-area possession exercise with numerical superiority against pressing defenders |
| `small-sided-game` | small-sided game, SSG | pienpeli | Game-realistic reduced-pitch match format with goals or target zones |
| `positional-game` | positional game | pelipaikkakohtainen hallintapeli | Possession game structured by pitch zones and team positional roles |
| `learning-objective` | learning objective | oppimistavoite | Specific tactical or technical behavior players should learn in a drill |
| `coaching-key-points` | coaching key points | valmentajan avainasiat | Concise pitch-side cues the coach observes and reinforces during a drill |
| `drill-flow` | drill flow | harjoitteen kulku | Step-by-step execution sequence of how a drill runs on the pitch |
| `variation` | variation | variaatio | Alternative rule, constraint, or setup adaptation of an existing canonical drill |
| `drill-progression` | drill progression | progressio | Step-up in difficulty, pressure, or game realism inside a drill (distinct from tactical `progression` = *eteneminen*) |
| `absence-adaptation` | absence adaptation | poissaolosovitus | Pre-planned player-count adjustment when players are sick, injured, or absent |
| `period-plan` | period plan | jaksosuunnitelma | Multi-week training block plan drilling into a season theme with weekly steps |
| `session-plan` | session plan | harjoitussuunnitelma | Single training session plan with timing, drills, splits, and key coaching cues |
