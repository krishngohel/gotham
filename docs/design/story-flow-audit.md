# Story flow audit

This is the result of a read of the whole campaign in play order, Bruce days included. The owner's
complaint was that the story does not make sense or flow. The problems below are grouped by
night, worst first, with the step ids involved. **Fixed** means the text was changed on branch
`pol/story`. **Left** means the problem was noted but not changed, with the reason. No step id
was renamed or removed, and no `next` link was changed. The plot itself is in `story-bible.md`.

## Across the campaign

1. **Fixed. The season broke on a single night.** Night Five said "July" six times: the
   `n5Recap` caption, the day fallback, `n5Start`, the `n5Siphon` interrupt, the `n5Ribbon`
   Kerr line and the `n5ToPlant` nudge. Night Six is the next evening. Night Seven, the evening
   after that, is "the first snow" and Kerr says "Polo. In November." Night Five is now a freak
   frost in the mildest week of the autumn.
2. **Fixed. The Bruce days played out of order.** The clinic opening scene, where Bruce meets
   Ines and Tommy and sees the wired jaw, sat in the day4 slot. That slot plays after Night Four,
   which already contains Bruce's visit to the same bed (`n4ClinicVisit`). The slots are swapped
   in `src/bruce/days.js`: day3 is now the clinic and day4 the press conference. `n4ClinicVisit`
   now greets Bruce as a returning visitor.
3. **Fixed. The gala played twice.** Slot day7 fell back to the Foundation "dome" gala
   ("The last gala") on the morning after Night Seven's Planetarium gala had funded the dome.
   Day7 now repeats the press conference, retitled "Where was Wayne?".
4. **Fixed. Two choice headlines could never appear.** `CHOICE_HEADLINES` keyed `n6.date`,
   but the date call lives in Night Seven (`n7.date`), and its text said the date was at a
   conservatory instead of a restaurant. `n4.ostrow` waited for the value `brazen`, but a
   dilemma saves `bruce` or `batman`, and its text described Bruce at a crime scene when the
   scene is Batman. Both now use the real keys and values and describe what happened.
5. **Fixed. The mask colour changed between nights.** Sionis's men wear black masks on Nights
   Four and Five and on the `blackMask` gang model. Night Six (`n6ToDrop`) and Night Eight (the
   `n8Arson` evidence) called them white. Both now say black.
6. **Fixed. Headlines contradicted the story.** The n2 headline said every diamond was
   accounted for, but the diamonds were recut. The n3 headline described a charity trivia
   evening, but the night held a gala and a live riddle show. The n7 headline counted eleven fuel
   trucks against the story's seven tankers. The n9 headline said "a fortnight" for a story of
   nine nights.
7. **Left. The mission shapes repeat.** Nearly every mission is a reach, a silent predator
   room, a case board and a chase that ends "ram it three times". That is a design and pacing
   question for the mission designers, not a text fix.

## Night One

1. **Fixed. Neon Row had no link to the mission before it.** `toNeon` opened with "Cargo is
   safe. Now the airwaves", ignoring the paymaster's list of every job tonight that m1Watch had
   just won (`watchChase`). Gordon now says Oracle has the list and the next job on it is the
   airwaves.
2. **Fixed. Ace Chemicals had a stale reason.** `toAce` said "every television just went to
   static", but the broadcast had died two missions earlier (`relayKill`), followed by the tape
   chase (`tapeChase`). It now follows from the tape: the engineer is home and the tape van smells
   of Ace.
3. **Fixed. The rig comic got ahead of the story.** `rewardRig` showed "The broadcast is dead",
   and the next step (`feedTrace`) found the picture still up. The caption now says "should be
   dead".
4. **Fixed. The van count was wrong.** In `toDrive`, Nightwing said "you have stopped two and
   you are standing on the third". The player has stopped three vans by then.
5. **Fixed. Two different crews.** In `toTower`, "the news crew" could be confused with the
   Joker's own camera crew from m1Market. The hostages are now a TV crew found in the funhouse
   cellar.
6. **Left. Two band shells.** Night One's bandshell (`n1ShellEntry`, by Lakeshore Drive) and
   Night Two's (`n2ShellEntry`, inside Robinson Park) read as different places, so neither was
   changed.

## Night Two

1. **Fixed. A line referred to a call the player had not had.** In `shellPhone`, Oracle said the
   paymaster "was bidding against you", and Alfred was "glad of the watercolour of the duck". The
   auction call and the duck only come later, in `n2DriveSouth`. Oracle now says he is bidding
   tonight, and Alfred warns that the auction house will ring.
2. **Fixed. The detour had no reason.** `crowneTalk` names the pumping station, then the night
   goes to the glasshouse first (`toGlasshouse`). Oracle now says Vass cannot wait and the
   station can.
3. **Fixed. Bruce had no reason to be at the Lounge.** The `n2GuestIn` card now says the ledger's
   buyers drink there.
4. **Fixed. The day's appointments clashed with the Bruce day.** The appointments said 20:00 at
   the Grand Kane, but the Bruce day before this night is the Manor gala. The context now lists
   the gala, then the auction by telephone.
5. **Left. "Somebody else got here first" is not answered within Night Two.** The `n2Twist`
   comic and the green question mark in `n2Wrap` are paid off by Night Three. That is a
   deliberate cliffhanger.

## Night Three

1. **Fixed. One branch referred to a card it never saw.** `toCityHall` began "The last box had
   a card in it", but the gala branch (`n3Gala`, `next: toCityHall`) never sees a box. It also
   repeated a stale "Train is safe" two missions after the train. It now points to the steps
   directly.
2. **Fixed. A line referred to something never stated.** In `toStudio`, Alfred mentioned "the
   plates' address", but nothing had said that the plates (`cityHallPuzzle`) spelled out an
   address. Oracle now says so first.
3. **Fixed. Two bonus rounds.** The Ferris wheel (`wheelRun`) and the studio (`toStudio`) were
   both called a "bonus round". The studio is now "audience participation".
4. **Fixed. Lark changed place without explanation.** `studioTail` leaves the producer inside the
   Gazette, and `toTheatre` puts her on the Marquee roof. She now left by the back stairs.
5. **Fixed in part. The lobby was announced four times.** `cipher`, `n3VanScan`, `archMap` and
   `lightScan` all say "the lobby". `lightScan` now says "no more errands: the tower is next".
   The others stay because each adds a new clue.

## Night Four

1. **Fixed. Ostrow appeared with no introduction.** In `n4Ostrow`, she now arrives as Major
   Crimes and "has been asking Gordon about you".
2. **Fixed. Batman knew too much.** In the same step, Batman named "the doctor on the Stack"
   before the Sexton's ledger (`n4SextonCase`) leads there. He now points her at the Park Row
   kitchen and the broker Pike.
3. **Fixed. The geography was wrong.** `n4ToStack` said "Back to the Narrows" from the burial
   ground on the island's south tip. It now says north up the island.
4. **Fixed. The clinic had two names.** The day context called it the "Park Row clinic". Every
   other mention says the Narrows clinic.
5. **Left. The night is long.** Eighteen missions with three detours before the Stack: the
   ambulance, the cordon and the lab. The bridges between them hold.

## Night Five

1. **Fixed. The season** (see "Across the campaign", item 1).
2. **Fixed. The roundhouse opened on a stale beat.** `n5ToRoundhouse` said "The van came from the
   roundhouse" and Gordon said "Van's stopped", but the reefer chase was five missions earlier.
   It now comes from the reefer driver talking and from Rask's schedule (`n5RimeBook`).
3. **Fixed. The same ribbon decision came twice.** The silo call `n5.ribbon` let the player
   "Send Lucius" to cut the ribbon, then the dilemma `n5Dilemma` offered the ribbon again.
   The call now asks Lucius to stand by, and the dilemma decides.
4. **Fixed. The twist re-revealed a known payer.** The `n5Twist` comic revealed "a company
   with a black mask on its letterhead", already shown at the end of Night Four. It now links
   the payer to the doctor.
5. **Fixed. A repeated beat went unremarked.** In `n5Choice`, people are locked in a reefer
   again, after the drivers in m5Freight. Alfred now says so.

## Night Six

1. **Fixed.** `n6ToBoathouse` named "the seed truck" before anyone had seen it.
2. **Fixed.** In `n6ToDrop`, white masks became black masks.
3. **Fixed.** In `n6Home`, the way home now goes up the hill from the Wayne plot. In
   `n6Orchids`, the orchids now show the snips where Ivy took her cuttings, matching the
   `n6Twist` comic.
4. **Left. The retainer's logic is thin.** Sionis paid Ivy to keep Bruce "at home" on a night he
   was hosting a party at home anyway. The point is that Sionis watched what Bruce did when
   trouble started, and the case board (`n6RetainerBoard`) says that.

## Night Seven

1. **Fixed.** In `n7Clerk`, Pryce said "You skipped your own gala", which is wrong if the player
   chose to give the speech. She now says "left early".
2. **Fixed.** In `n7ToLounge`, the Penguin's "cold storage business" was confusable with Sionis
   Cold Holdings. It is now a refrigerated fleet.
3. **Fixed.** Two board steps came back to back (`n7LoungeBoard`, then `n7Board` at the west
   bridge). The second now says why: Alfred fits the fireproof lining there.

## Night Eight

1. **Fixed.** In `n8Arson`, the ransom list's total "is exactly the instalment Stone was carrying
   in that case", but that case is only found two missions later (`n8Case`). The list now just
   shows that someone needs cash, on Wolf Point notepaper.
2. **Fixed.** The `n8Arson` mask colour (see "Across the campaign", item 5).
3. **Left. Ostrow's lines do not change with earlier choices.** Her N8 lines assume she found
   only footprints before, whatever the player chose in N4 and N6. Branching them would need new
   life tests.

## Night Nine

1. **Fixed.** `n9ToGate` said "Across the causeway" after `n9ToDock` had already put Batman on
   the island lawn.
2. **Fixed.** In the `endExposed` comic, Ostrow said "I have known for three weeks" in a nine-night
   story. She now dates it to the night they shot at her car (`n8Ambush`).
3. **Left.** The order of the night's acts is busy (pier, ballroom, funhouse, van, Ace, signal,
   bus, parade, Arkham), but every step is bridged, and the running order case board
   (`n9Programme`) puts it in sequence on purpose.

## Villain files

All ten were read against the nights and nothing needed changing.
