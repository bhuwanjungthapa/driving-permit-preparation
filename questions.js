/* Ohio Permit (TIPIC) Mock Exam — question bank
 * Source: Ohio Driver Manual (BMV HSY 7607 10/25). Page numbers are the manual's printed page numbers.
 * A few questions marked "ORC" come from the Ohio Revised Code rather than the manual.
 *
 * Text question format:
 *   q(id, category, questionText | [variant phrasings], correctAnswer, [distractors (3 or more)], explanation, page, extra)
 *   extra = { img: 'file name in images/', last: 'answer that must stay last (e.g. All of the above)' }
 * Each retry picks a random phrasing, a random 3 of the distractors and a new answer order.
 */

const CAT = {
  LIC: "Licensing & Permit",
  F1: "Temporary Resident (F-1)",
  SIG: "Signs & Signals",
  ROW: "Right-of-Way & Turns",
  SPD: "Speed & Following Distance",
  LANE: "Lanes, Passing & Markings",
  PARK: "Parking",
  SHARE: "Sharing the Road",
  ALC: "Alcohol, Drugs & Penalties",
  DIST: "Distracted Driving",
  SAFE: "Vehicle & Safety Equipment",
  COND: "Night, Weather & Work Zones",
  EMER: "Emergencies & Crashes",
};

const BANK = [];
function q(id, c, text, a, d, e, p, extra = {}) {
  BANK.push({ id, c, text, a, d, e, p, ...extra });
}

/* ───────────────────────── LICENSING & PERMIT ───────────────────────── */
q("lic1", CAT.LIC, ["How many questions are on the Ohio knowledge test?", "The Ohio knowledge test has how many multiple-choice questions?"],
  "40", ["25", "30", "50", "35", "20"], "The knowledge test is 40 multiple-choice questions.", 1);
q("lic2", CAT.LIC, ["What score do you need to pass the Ohio knowledge test?", "What passing rate is required on the knowledge test?"],
  "75%", ["70%", "80%", "85%", "65%", "90%"], "You need 75% to pass, which is 30 of 40 questions.", 1);
q("lic3", CAT.LIC, "On the 40-question knowledge test, how many must you answer correctly to pass?",
  "30", ["28", "32", "35", "25", "36"], "75% of 40 = 30 correct answers.", 1);
q("lic4", CAT.LIC, ["If you fail the knowledge test, how long must you wait before retesting?", "After failing the knowledge test, you can retest after:"],
  "One day", ["One week", "Two days", "30 days", "Six months", "14 days"], "You must wait one day. There is no limit on attempts, but only one test per day.", 1);
q("lic5", CAT.LIC, "How many attempts are allowed when taking the knowledge test ONLINE through BMV Online Services?",
  "Two attempts in a six-month period", ["Unlimited, one per day", "One attempt per year", "Three attempts per month", "Five attempts in total"],
  "Online: two attempts in six months. In person at a Driver Exam Station or select Deputy Registrars: unlimited, one per day.", 1);
q("lic6", CAT.LIC, ["After passing the vision screening and knowledge test, you must buy your TIPIC within:", "How long do you have to purchase your TIPIC after passing the knowledge test?"],
  "60 days", ["30 days", "90 days", "14 days", "6 months", "1 year"], "Visit a Deputy Registrar License Agency within 60 days to purchase the TIPIC.", 2);
q("lic7", CAT.LIC, "What happens if you do NOT purchase your TIPIC within 60 days of passing the knowledge test?",
  "You must start over with the vision screening and knowledge test", ["You only pay a late fee", "You only redo the vision screening", "Nothing — the result never expires", "You must take a driver education course first"],
  "If a TIPIC isn't purchased within 60 days, you start over with vision screening and the knowledge test.", 2);
q("lic8", CAT.LIC, "What is the minimum age to take the vision screening and knowledge test in Ohio?",
  "15 years and 6 months", ["15 years", "16 years", "14 years and 6 months", "17 years"], "At 15 years 6 months you meet the minimum age.", 1);
q("lic9", CAT.LIC, ["A permit (TIPIC) holder age 18 or older may practice driving only when accompanied by:", "If you are 18+ with a TIPIC, who must be with you when you drive?"],
  "A licensed driver age 21 or older", ["Any licensed driver age 18 or older", "Any adult passenger, licensed or not", "No one, as long as it is daylight", "A licensed driver age 25 or older"],
  "Age 18 and over: practice driving only if accompanied by a licensed driver age 21 or older.", 2);
q("lic10", CAT.LIC, "With a TIPIC, the total number of people in the vehicle may not exceed:",
  "The number of safety belts installed in the vehicle", ["Four people", "Two people", "Five people", "The number of seats, belts or not"],
  "For all TIPIC holders, occupants cannot exceed the number of safety belts installed.", 2);
q("lic11", CAT.LIC, ["While driving with a TIPIC, use of a mobile electronic device is:", "A permit holder of any age wants to use a phone hands-free while driving. This is:"],
  "Prohibited", ["Allowed if hands-free", "Allowed only at red lights", "Allowed for GPS and calls", "Allowed if the supervising driver approves"],
  "TIPIC restriction (all ages): use of any mobile electronic device is prohibited while driving.", 2);
q("lic12", CAT.LIC, "Which is TRUE about the adult supervising a TIPIC holder in the front passenger seat?",
  "They must not be intoxicated", ["They may have had a drink if they are over 21", "They may sit in the back seat", "They do not need to hold a license", "They may sleep if it is a long trip"],
  "The eligible adult in the front passenger seat shall not be intoxicated.", 2);
q("lic13", CAT.LIC, "When driving with a temporary instruction permit, you must:",
  "Carry the TIPIC at all times", ["Keep a copy at home", "Carry it only on highways", "Carry it only after dark", "Show it only at the driving test"],
  "Drivers must carry the TIPIC at all times when driving.", 2);
q("lic14", CAT.LIC, "A 16- or 17-year-old permit holder wants to drive between midnight and 6 a.m. Who must be with them?",
  "A parent, guardian, or custodian who holds a valid license", ["Any licensed driver age 21+", "Any friend age 18+", "No one — the permit allows it", "A licensed driving instructor only"],
  "Age 16–17: from midnight to 6 a.m. the driver must be accompanied by a parent, guardian, or custodian with a valid license.", 2);
q("lic15", CAT.LIC, ["Drivers under age 21 must complete a driver education course with:", "Ohio driver education (under 21) requires:"],
  "24 hours of classroom/online instruction and 8 hours of driving", ["8 hours of classroom and 24 hours of driving", "4 hours of classroom and 4 hours of driving", "50 hours of classroom only", "12 hours of classroom and 12 hours of driving"],
  "Driver ed = 24 hours classroom or online + 8 hours behind the wheel at a licensed driver training school.", 3);
q("lic16", CAT.LIC, ["How many practice hours must new drivers log, and how many at night?", "The driving log requires:"],
  "50 hours, with at least 10 at night", ["40 hours, with at least 10 at night", "50 hours, with at least 5 at night", "24 hours, with at least 8 at night", "60 hours, with at least 15 at night"],
  "Complete and log 50 hours of driving, with at least 10 hours of night driving.", 3);
q("lic17", CAT.LIC, "Drivers under age 18 must hold their TIPIC for at least:",
  "Six months", ["14 days", "30 days", "One year", "90 days"], "Hold the TIPIC for at least six months (under age 18 only).", 3);
q("lic18", CAT.LIC, "How many Ohio Driver Licenses or ID cards may one Ohio resident hold at a time?",
  "Only one", ["Two — one license and one ID", "As many as they want", "Two, if one is a CDL"], "An Ohio resident may hold only one Driver License or ID card at a time; an ID card is canceled when a TIPIC is issued.", 2);
q("lic19", CAT.LIC, "If you are under age 21, your Ohio Driver License expires:",
  "On your 21st birthday", ["After 4 years", "After 8 years", "On your 18th birthday", "After 2 years"], "Under-21 licenses expire on the 21st birthday and must be renewed in person.", 47);
q("lic20", CAT.LIC, "What is the grace period for renewing an expired Ohio Driver License?",
  "There is no grace period", ["30 days", "60 days", "6 months", "7 days"], "There is no grace period; driving on an expired license risks a citation.", 47);
q("lic21", CAT.LIC, "Who may choose an 8-year Ohio Driver License?",
  "Qualified applicants age 21 or older but under 65", ["Anyone over 18", "Only drivers over 65", "Only CDL holders", "Only drivers under 21"], "Age 21 to under 65 may purchase an 8-year license; otherwise a 4-year license is issued.", 47);
q("lic22", CAT.LIC, "Which license class allows you to drive a regular passenger car (no CDL needed)?",
  "Class D", ["Class A", "Class B", "Class C", "Class M"], "A Class D operator's license covers vehicles that do not require a CDL or endorsement.", 47);
q("lic23", CAT.LIC, "A federally COMPLIANT Ohio card requires how many documents proving your Ohio street address?",
  "Two", ["One", "Three", "None"], "The compliant card needs two documents proving Ohio address.", 46);
q("lic24", CAT.LIC, "What is the minimum age to apply for an Ohio moped license?",
  "14", ["15", "16", "12", "18"], "Individuals age 14 or older can apply for a moped license.", 48);
q("lic25", CAT.LIC, "A moped's helper motor may be no larger than ____ and go no faster than ____ on level ground.",
  "50 cc; 20 mph", ["100 cc; 35 mph", "150 cc; 25 mph", "50 cc; 35 mph", "250 cc; 45 mph"], "Moped: not more than 50 cc, ≤1 brake horsepower, max 20 mph on a level surface.", 48);
q("lic26", CAT.LIC, "An applicant UNDER 21 who fails the driving (skills) test must wait how long to retest?",
  "Two days", ["One day", "One week", "30 days", "Six months"], "Under 21: wait two days before retesting.", 43);
q("lic27", CAT.LIC, "During the maneuverability test, which is an immediate failure?",
  "Knocking down or running over a marker", ["Stopping once inside the course", "Bumping a marker lightly", "Not being perfectly parallel", "Driving slowly"],
  "Running over or knocking down a marker (or removing it from its area) is an immediate failure. Bumping/stopping only deducts points.", 42);
q("lic28", CAT.LIC, "The maneuverability course is formed by markers measuring:",
  "9 feet by 20 feet", ["10 feet by 25 feet", "8 feet by 18 feet", "12 feet by 24 feet"], "You drive through a 9 ft × 20 ft course (five markers in total).", 42);
q("lic29", CAT.LIC, "For the driving test, which vehicle feature must be DISABLED?",
  "Automated assistance tools such as automated parking", ["Headlights", "Turn signals", "Windshield wipers", "Horn"],
  "Automated assistance tools, such as automated parking, must be disabled. Lights, signals, horn and wipers are inspected and must work.", 42);
q("lic30", CAT.LIC, "During their first 12 months, a new driver under 18 may not drive between:",
  "Midnight and 6 a.m. (unless an exception applies)", ["1 a.m. and 5 a.m.", "10 p.m. and 5 a.m.", "11 p.m. and 6 a.m."],
  "First 12 months: no driving midnight–6 a.m. unless with parent/guardian, or going to/from work or school/religious events with documentation.", 47);
q("lic31", CAT.LIC, "After the first 12 months, a driver under 18 may not drive between:",
  "1 a.m. and 5 a.m. (unless an exception applies)", ["Midnight and 6 a.m.", "11 p.m. and 5 a.m.", "2 a.m. and 6 a.m."], "After the first 12 months the curfew is 1 a.m. to 5 a.m.", 47);
q("lic32", CAT.LIC, "In their first 12 months, a driver under 18 may carry how many non-family passengers without a parent or guardian?",
  "One", ["None", "Two", "Three", "As many as there are seat belts"], "No more than one non-family member as a passenger, unless accompanied by a parent or guardian.", 47);
q("lic33", CAT.LIC, "Which of these is one of the five elements of identity you must prove for a TIPIC or license?",
  "Citizenship or legal presence in the United States", ["Employment history", "Credit score", "High-school diploma", "Vehicle ownership"],
  "The five elements: full legal name, date of birth, Social Security number (if assigned), Ohio street address, and citizenship or legal presence.", 46);
q("lic34", CAT.LIC, "With a STANDARD (not compliant) Ohio license, to fly commercially you would also need:",
  "A passport or other TSA-approved document", ["Nothing else", "Your vehicle registration", "Your insurance card", "A second Ohio ID card"],
  "A Standard card doesn't meet federal travel security requirements; use it with a passport or other TSA-approved ID.", 46);
q("lic35", CAT.LIC, "Under 18, which form is co-signed when you apply for a license?",
  "The license application, co-signed by a parent or guardian", ["A crash report", "A Twenty-Four Hour Affidavit", "Nothing needs a co-signer"],
  "If under 18, a parent or guardian must present ID and co-sign the application.", 45);

/* ───────────────────────── TEMPORARY RESIDENT / F-1 ───────────────────────── */
q("f1_1", CAT.F1, ["An F-1 international student in Ohio is considered by the BMV to be a:", "The BMV term for someone with legal presence who is not a U.S. citizen or permanent resident is:"],
  "Temporary resident", ["Permanent resident", "Non-resident exempt from licensing", "Tourist driver", "Commercial applicant"],
  "A temporary resident is not a U.S. citizen or permanent resident, but does have legal presence — this includes F-1 students.", 3);
q("f1_2", CAT.F1, ["A temporary resident age 21 or older must complete which driver education?", "As a 21+ temporary resident (e.g., F-1 student), what training is required before your license?"],
  "24 hours of classroom/online instruction plus 8 hours of driving at a licensed school", ["None — drivers 21+ are exempt", "Only the 4-hour Abbreviated Adult course", "Only 50 hours of logged practice", "8 hours classroom plus 24 hours driving"],
  "Temporary residents 21+ must complete the full driver ed (24 + 8 hours) AND log 50 hours (10 at night) AND hold the TIPIC 14 days.", 3);
q("f1_3", CAT.F1, ["A temporary resident age 21+ must hold the TIPIC for at least:", "How long must an F-1 student (21+) hold the permit before getting a license?"],
  "14 days", ["6 months", "30 days", "60 days", "1 year", "7 days"], "Temporary residents 21+: hold the TIPIC for at least 14 days (under-18 drivers: 6 months).", 3);
q("f1_4", CAT.F1, "A temporary resident age 21+ must log how many practice hours with a licensed driver age 21 or older?",
  "50 hours, including at least 10 at night", ["24 hours, including 4 at night", "No logged hours are needed", "10 hours, all at night", "40 hours, including 8 at night"],
  "Complete and log 50 hours with a licensed driver 21+, at least 10 hours at night.", 3);
q("f1_5", CAT.F1, "A temporary resident with an unexpired license from which country can skip the driver education requirements?",
  "Germany", ["India", "Nepal", "Mexico", "Brazil", "Nigeria"],
  "Per the manual: Canada, France, Germany, Japan, South Korea or Taiwan. Present your current license at application.", 3);
q("f1_6", CAT.F1, "Which list matches the countries whose licenses exempt a temporary resident from driver education (per the manual)?",
  "Canada, France, Germany, Japan, South Korea, Taiwan", ["Canada, Mexico, UK, India, China, Japan", "Any country with an international driving permit", "Any country in Europe or Asia", "Only Canada"],
  "Exempt: Canada, France, Germany, Japan, South Korea, Taiwan (unexpired out-of-country license).", 3);
q("f1_7", CAT.F1, "When a temporary resident age 21+ buys their Driver License, which notarized form must they bring?",
  "Fifty-Hour Affidavit (form BMV 5791)", ["Crash Report (form BMV 3303)", "Employer permission form (BMV 2825)", "School-event form (BMV 2826)"],
  "Temporary residents 21+ bring the notarized Fifty-Hour Affidavit (BMV 5791), plus TIPIC and identity documents.", 45);
q("f1_8", CAT.F1, "A 23-year-old temporary resident who finished an approved driver ed course 5 months ago fails the driving test. Before retesting they:",
  "Do not need the Abbreviated Adult course, but must show proof of the approved driver ed", ["Must take the Abbreviated Adult Driver Training Course", "Must wait six months", "Must retake the knowledge test", "Must log another 50 hours"],
  "Applicants 21+ who fail must take the Abbreviated Adult course UNLESS they had approved driver education within one year of testing (proof required).", 43);
q("f1_9", CAT.F1, "Under the BMV's definition, which of these makes you an Ohio resident?",
  "Signing a lease in Ohio", ["Visiting Ohio for a weekend", "Buying gas in Ohio", "Driving through Ohio on I-75", "Booking a hotel in Ohio"],
  "You are a resident once you are employed, sign a lease, buy a home, or enroll children in school.", 50);
q("f1_10", CAT.F1, "After establishing Ohio residency, how long do you have to get an Ohio-issued Driver License?",
  "30 days", ["60 days", "90 days", "6 months", "1 year", "14 days"], "Within 30 days of establishing residency, Ohio drivers must have an Ohio-issued license.", 50);
q("f1_11", CAT.F1, "As a 21+ temporary resident practicing on a TIPIC, your supervising driver must be:",
  "A licensed driver age 21 or older", ["Any licensed driver", "Another F-1 student with a permit", "A driver age 18 or older", "A licensed driving instructor only"],
  "Practice with a licensed driver age 21 or older in the front passenger seat.", 3);
q("f1_12", CAT.F1, "Which option is NOT one of the Abbreviated Adult Driver Training Course choices?",
  "2 hours online plus 10 hours of driving", ["4-hour in-person class + 4 hours behind-the-wheel with a school", "4-hour online course + 4 hours behind-the-wheel with a school", "4-hour class + 24 hours driving with a licensed driver 21+"],
  "The four options are a 4-hour class (in person or online) followed by either 4 hours of professional behind-the-wheel or 24 hours with a licensed driver 21+.", 44);
q("f1_13", CAT.F1, "If you choose the 24-hour supervised driving option for the Abbreviated Adult course, what is the limit per day?",
  "No more than 4 hours of driving per day", ["No more than 8 hours per day", "No more than 2 hours per day", "There is no daily limit"],
  "You cannot complete more than four hours of driving in one day, and you need the Twenty-Four Hour Affidavit (BMV 5789).", 44);
q("f1_14", CAT.F1, "A temporary resident taking the knowledge test in person may use their own interpreter for languages not offered by:",
  "Scheduling an appointment at a Driver Exam Station", ["Bringing a friend to any Deputy Registrar without notice", "Taking the online test", "It is not allowed"],
  "The test is offered in ASL, Arabic, Chinese, English, French, Haitian Creole, Japanese, Russian, Somali, Spanish. For other languages, schedule at a Driver Exam Station.", 1);

/* ───────────────────────── SIGNS & SIGNALS (text) ───────────────────────── */
q("sig1", CAT.SIG, ["What does a steady RED traffic light mean?", "At a steady red signal you must:"],
  "Stop before the intersection and wait until it turns green", ["Slow down and proceed with caution", "Stop, then go if no traffic is coming", "Speed up to clear the intersection"],
  "Red = stop behind the stop line, crosswalk or intersection and wait for green (right turn on red allowed after a full stop unless prohibited).", 10, { img: "light_red" });
q("sig2", CAT.SIG, ["What does a steady YELLOW traffic light mean?", "A yellow signal tells you:"],
  "The light is about to turn red — prepare to stop", ["Speed up to beat the red light", "Stop and wait for a green arrow", "Pedestrians have the right-of-way only"],
  "Yellow = the color is about to change to red; use caution and prepare to stop.", 10, { img: "light_yellow" });
q("sig3", CAT.SIG, "What does a FLASHING YELLOW light mean?",
  "Slow down and proceed with caution", ["Come to a complete stop", "The signal is broken — treat as a four-way stop", "Turn right only"],
  "Flashing yellow: slow down, proceed with caution, be ready to stop for traffic entering.", 10, { img: "light_flash_yellow" });
q("sig4", CAT.SIG, ["What does a FLASHING RED light mean?", "A flashing red signal should be treated like:", "A flashing red traffic signal at an intersection has the same requirements as which of the following?"],
  "A stop sign — come to a complete stop, then go when clear", ["A yield sign", "A slow sign", "An intersection sign", "A green light with caution"],
  "Flashing red: stop completely before entering, and proceed only when no traffic is crossing your path.", 10, { img: "light_flash_red" });
q("sig5", CAT.SIG, ["How should you treat a traffic light that is not working (power outage)?", "A dark, inoperable traffic signal is treated as:"],
  "As a four-way stop", ["As a yield sign", "As a green light for the main road", "As a flashing yellow"],
  "By law, unless an officer is directing traffic, treat a non-working signal as a four-way stop.", 39, { img: "light_out" });
q("sig6", CAT.SIG, "A green ARROW signal means:",
  "You may turn in the direction of the arrow without stopping", ["You must yield to oncoming traffic before turning", "Turning is prohibited", "Only buses may turn"],
  "A green arrow is a protected movement in the direction of the arrow.", 10);
q("sig7", CAT.SIG, "A steady GREEN light means:",
  "You may proceed with caution if the intersection is clear", ["You have the right-of-way no matter what", "You must stop first", "Speed up to clear the intersection"],
  "Green = you may travel through with caution if it is clear to do so. Pause briefly when it turns green.", 10, { img: "light_green" });
q("sig8", CAT.SIG, ["Warning signs are usually:", "What shape and color is a typical warning sign?"],
  "Yellow and diamond-shaped", ["Red and octagon-shaped", "Green and rectangular", "Blue and square"],
  "Warning signs are usually yellow with black lettering or symbols, diamond shaped.", 11);
q("sig9", CAT.SIG, ["Work zone signs have what background color?", "An orange sign usually indicates:"],
  "Orange — construction/work zone", ["Brown — recreation area", "Blue — motorist services", "Green — directions"],
  "Work zone signs have a distinctive orange background with black letters or symbols.", 12);
q("sig10", CAT.SIG, "A red circle with a slash on a sign means:",
  "The action shown is prohibited ('NO')", ["The action shown is required", "Caution — action ahead", "The action is allowed only at night"],
  "Prohibitory signs: the red circle with a slash means 'NO'.", 11);
q("sig11", CAT.SIG, ["Green, brown, or blue square/rectangular signs are:", "Guide signs give you:"],
  "Guide signs — directions, points of interest and services", ["Warning signs", "Regulatory signs", "Work zone signs"],
  "Guide signs (green, brown, blue) show services, points of interest and directions.", 12);
q("sig12", CAT.SIG, "Blue guide signs (like a gas pump symbol) usually show:",
  "Motorist services (gas, food, lodging, hospitals)", ["Recreation areas", "Construction ahead", "Speed limits"], "Blue guide signs point to services.", 12, { img: "guide_gas" });
q("sig13", CAT.SIG, "Brown guide signs usually point to:",
  "Recreation and points of interest (parks, forests)", ["Gas and food", "Hospitals only", "Highway exits"], "Brown signs mark recreational/cultural points of interest, like a National Forest route.", 12, { img: "guide_forest" });
q("sig14", CAT.SIG, ["You see this triangular sign. What must you do?"],
  "Slow down and stop only if needed to let other traffic go first", ["Always come to a full stop", "Speed up to merge", "Do not enter"],
  "YIELD: stop only if other traffic is affected; yield to all oncoming traffic.", 11, { img: "yield" });
q("sig15", CAT.SIG, "A round yellow sign with an 'X' and 'RR' means:",
  "A railroad crossing is ahead", ["Road closed ahead", "Restricted road", "Rest room ahead"],
  "The round yellow RR sign warns of a highway-railroad grade crossing ahead; slow down and be prepared to stop.", 21, { img: "rr_round" });
q("sig16", CAT.SIG, "A fluorescent orange triangle with a red border on the back of a vehicle means the vehicle:",
  "Travels less than 25 mph (slow-moving vehicle)", ["Carries hazardous materials", "Is an emergency vehicle", "Is about to turn"],
  "Slow-moving vehicle emblem = traveling less than 25 mph (farm, construction, animal-drawn).", 38, { img: "smv_triangle" });
q("sig17", CAT.SIG, "What should you do when a flagger in a work zone signals you?",
  "Follow their instructions", ["Follow the traffic signs instead", "Drive around them carefully", "Honk and proceed"],
  "In work zones, traffic may be controlled by a person with a sign or flag. You must follow their instructions.", 12, { img: "flagger_ahead" });

/* ───────────────────────── RIGHT-OF-WAY & TURNS ───────────────────────── */
q("row1", CAT.ROW, ["Two cars reach a four-way intersection at the same time. Who goes first?", "At a four-way intersection, if you and another driver arrive at the same time, yield to:"],
  "The driver on the right", ["The driver on the left", "The larger vehicle", "Whoever honks first"], "Yield to the driver on your right when you arrive at the same time.", 10);
q("row2", CAT.ROW, ["When turning LEFT at an intersection, you must yield to:", "Making a left turn on a green light (no arrow), you should yield to:"],
  "Oncoming traffic and pedestrians", ["No one — a green light gives you the right-of-way", "Only vehicles turning right", "Traffic behind you"],
  "Yield to drivers in the opposing lane, and to pedestrians, when turning left.", 10);
q("row3", CAT.ROW, "When entering a public road from a private driveway, you must:",
  "Yield to traffic already on the road", ["Enter quickly — traffic must let you in", "Honk and pull out", "Only yield to trucks"],
  "Yield the right-of-way to drivers on a public highway when entering from a driveway or private road.", 10);
q("row4", CAT.ROW, "When emerging from an alley or driveway in a business or residential district, you must:",
  "Stop at the sidewalk (or before the roadway if no sidewalk) and yield to pedestrians", ["Slow down but not stop", "Stop only if a car is coming", "Honk before crossing the sidewalk"],
  "You must stop at the sidewalk, or before entering the roadway if there is none, yielding to pedestrians.", 15);
q("row5", CAT.ROW, ["The light is green, but traffic is backed up across the intersection. You should:", "You have a green light, but there's no room for your car on the other side. What do you do?"],
  "Wait before the intersection until there is room", ["Enter the intersection and wait there", "Go around the stopped traffic", "Honk to move traffic"],
  "Don't enter an intersection without space on the other side; do not block the intersection, even with a green light.", 15);
q("row6", CAT.ROW, ["Right turn on red is allowed in Ohio:", "When may you turn right on a red light?"],
  "After a complete stop and yielding, unless a sign prohibits it", ["Never", "Only with a green arrow", "Without stopping if no one is coming"],
  "You may turn right on red unless a sign forbids it — after a complete stop, yielding to all crossing traffic and pedestrians.", 17);
q("row7", CAT.ROW, ["A left turn on red is allowed only:", "When is a left turn on red legal in Ohio?"],
  "From the far left lane of a one-way street onto another one-way street", ["From any street when no traffic is coming", "Never", "From a two-way street onto a one-way street"],
  "Left on red: only from the extreme left lane of a one-way street onto another one-way street, unless a sign forbids it.", 17);
q("row8", CAT.ROW, ["A turn signal must be given at least how far before you turn?", "How many feet before turning or changing lanes should you signal?"],
  "100 feet", ["50 feet", "200 feet", "300 feet", "25 feet", "500 feet"], "Signal at least 100 feet before turning or changing direction.", 17);
q("row9", CAT.ROW, "When making a RIGHT turn, you should:",
  "Turn from the right-most part of your lane into the right-most part of the new street", ["Swing wide to the left first", "Turn into the center lane", "Turn into the far left lane"],
  "Avoid swinging wide; turn from right-most to right-most.", 17);
q("row10", CAT.ROW, "When making a LEFT turn onto a multi-lane street, you should turn into:",
  "The left-most lane, just right of the center line", ["The right-most lane", "Any lane that is open", "The center turn lane"],
  "Turn from the left-most portion of your lane into the lane furthest left, just right of the center line.", 17);
q("row11", CAT.ROW, "Turning left on a green light in heavy traffic, you should:",
  "Position slightly past the stop bar, yield, and turn when it is safe", ["Wait behind the stop line until the light turns red", "Turn quickly before oncoming cars arrive", "Use the right lane to turn"],
  "If heavy traffic doesn't allow a turn, position the front of the vehicle slightly past the stop bar, yield, then turn when safe.", 17);
q("row12", CAT.ROW, "An approaching car has its right turn signal on. You want to pull out in front of it. You should:",
  "Wait — don't assume it will turn", ["Pull out, because it is turning", "Honk and go", "Flash your lights and go"],
  "The driver may turn after passing you or forgot to cancel the signal. Don't pull out without assured distance.", 18);
q("row13", CAT.ROW, "At a stop sign where you cannot see crossing traffic, you should:",
  "Stop, then edge forward to check before entering", ["Drive through quickly", "Honk and go", "Back up to get a better view"], "Edge forward to check for traffic before entering the intersection.", 18);
q("row14", CAT.ROW, "When your light turns green, you should:",
  "Pause and check before entering the intersection", ["Accelerate immediately", "Honk to warn others", "Wait for the car behind you to signal"],
  "Pause before moving — others may run the red light.", 18);
q("row15", CAT.ROW, ["At intersections, the recommended scanning order is:", "Before entering an intersection, look:"],
  "Left, right, then left again", ["Right, left, then right again", "Straight ahead only", "Left only"], "Search for cross traffic: look left, right, then left again.", 16);
q("row16", CAT.ROW, ["Vehicles in a roundabout travel:", "Which direction does traffic move in an Ohio roundabout?"],
  "Counterclockwise", ["Clockwise", "Either direction", "Whichever way the first car goes"],
  "Vehicles travel counterclockwise around the center island.", 18, { img: "roundabout_diagram" });
q("row17", CAT.ROW, ["When entering a roundabout, you must yield to:", "Who has the right-of-way at a roundabout?"],
  "Traffic already in the roundabout", ["Traffic entering the roundabout", "Vehicles on your right", "No one"],
  "Entering traffic yields to circulating traffic. Look to the left and enter when clear.", 18, { img: "roundabout_diagram" });
q("row18", CAT.ROW, ["In a roundabout, to go STRAIGHT you would normally take the:", "In a four-way roundabout, which exit goes straight ahead?"],
  "2nd exit", ["1st exit", "3rd exit", "4th exit"], "1st exit = right, 2nd = straight, 3rd = left, 4th = U-turn.", 18);
q("row19", CAT.ROW, "In a four-way roundabout, which exit is used to turn LEFT?",
  "3rd exit", ["1st exit", "2nd exit", "4th exit"], "1st = right, 2nd = straight, 3rd = left, 4th = U-turn.", 18);
q("row20", CAT.ROW, "Once you are inside a roundabout, you should:",
  "Keep moving — do not stop or change lanes", ["Stop to let others enter", "Change lanes as needed", "Go around twice to find your exit"],
  "Once in the roundabout, keep moving; don't stop or change lanes. Signal and exit.", 18);
q("row21", CAT.ROW, ["Which of these must you always yield to?", "You must yield the right-of-way to:"],
  "A funeral procession", ["A car with out-of-state plates", "A vehicle behind you", "A slower car in front of you"],
  "Yield to public safety vehicles and funeral processions.", 10);
q("row22", CAT.ROW, "On a freeway entrance ramp, you must yield to:",
  "Vehicles already on the freeway", ["Vehicles behind you on the ramp", "No one — freeway traffic must let you in", "Only trucks"],
  "Yield to drivers already on a limited-access or interstate highway.", 10);
q("row23", CAT.ROW, ["An emergency vehicle with lights and siren approaches from behind. You should:", "What must you do when an ambulance with siren and flashing lights approaches?"],
  "Pull as far right as possible and stop until it passes", ["Speed up to get out of the way", "Stop exactly where you are", "Pull to the left"],
  "Pull to the right side of the road and stop; avoid blocking intersections. Stay until it passes.", 38);
q("row24", CAT.ROW, "On a DIVIDED highway, an emergency vehicle with siren is coming in the OPPOSITE direction. You:",
  "Are not required to stop", ["Must stop immediately", "Must pull to the right and stop", "Must slow to 15 mph"],
  "The stop requirement doesn't apply when the emergency vehicle travels in the opposite direction on a divided highway.", 15);
q("row25", CAT.ROW, ["You must yield to a pedestrian who is:", "When must you yield to a pedestrian at a crosswalk?"],
  "Entering or already in the crosswalk", ["Only in the middle of the crosswalk", "Only at a signal", "Only children"],
  "You must yield to pedestrians entering or in a crosswalk; obey any stop line before it.", 14, { img: "crosswalk_diagram" });
q("row26", CAT.ROW, "A pedestrian carrying a white cane or using a guide dog:",
  "Always has the right-of-way", ["Must wait for traffic to clear", "Has the right-of-way only at crosswalks", "Must follow pedestrian signals strictly"],
  "Pedestrians who are visually impaired or blind (white cane or guide dog) have the right-of-way.", 34);
q("row27", CAT.ROW, ["Where should you hold the steering wheel according to the Ohio manual?", "Ohio recommends placing your hands at:"],
  "4 and 8 o'clock", ["10 and 2 o'clock", "12 o'clock with one hand", "6 o'clock only"],
  "Hands on opposite sides at 4 and 8 o'clock to maintain control and avoid air bag injury.", 16);
q("row28", CAT.ROW, "When backing up, you should:",
  "Hold the wheel at 12 o'clock with your left hand and look back through the rear window", ["Rely only on your backup camera", "Rely only on your side mirrors", "Back up quickly so you don't block traffic"],
  "Put your right arm on the passenger seat, look directly through the rear window; mirrors and cameras don't show everything.", 16);
q("row29", CAT.ROW, "When backing up, the vehicle is:",
  "Harder to steer — keep your speed slow", ["Easier to steer than going forward", "Safe at normal speed", "Steered opposite of where you want the rear to go"],
  "Your vehicle is much harder to steer in reverse; accelerate gently and keep it slow.", 16);
q("row30", CAT.ROW, "When turning onto a multi-lane road with multiple turn lanes, you should:",
  "Stay in the lane you turn from until the turn is completed", ["Change lanes during the turn", "Turn into any open lane", "Use the shoulder"],
  "Identify and enter your turning lane, and stay in that lane until the turn is complete.", 17);

/* ───────────────────────── SPEED & FOLLOWING ───────────────────────── */
q("spd1", CAT.SPD, ["What is the speed limit in an alley within a municipality?", "Unless posted otherwise, alleys in a municipal corporation are limited to:"],
  "15 mph", ["20 mph", "25 mph", "10 mph", "5 mph"], "Alleys within a municipal corporation: 15 mph.", 9);
q("spd2", CAT.SPD, ["What is the school zone speed limit during recess and arrival/dismissal?", "In a school zone during restricted hours the limit is:"],
  "20 mph", ["15 mph", "25 mph", "30 mph", "10 mph"], "School zones: 20 mph during recess and while children arrive or leave.", 9, { img: "school_zone_20" });
q("spd3", CAT.SPD, ["What is the speed limit on streets within a municipal corporation (city streets)?", "Unless posted, city streets have a limit of:", "Unless it is posted otherwise, the speed limit in a residential area is:"],
  "25 mph", ["35 mph", "20 mph", "30 mph", "15 mph"], "Streets within a municipal corporation: 25 mph.", 9);
q("spd4", CAT.SPD, "State routes or through highways within municipal corporations outside business districts have a limit of:",
  "35 mph", ["25 mph", "45 mph", "50 mph", "55 mph"], "35 mph for state routes/through highways outside business districts (except controlled-access).", 9);
q("spd5", CAT.SPD, "State routes within municipal corporations outside urban districts have a limit of:",
  "50 mph", ["35 mph", "45 mph", "55 mph", "60 mph"], "50 mph.", 9);
q("spd6", CAT.SPD, "Freeways with paved shoulders inside municipal corporations have a limit of:",
  "55 mph", ["50 mph", "60 mph", "65 mph", "70 mph"], "55 mph.", 9);
q("spd7", CAT.SPD, ["What is the speed limit on rural freeways in Ohio?", "The maximum speed on Ohio's rural freeways is:"],
  "70 mph", ["65 mph", "75 mph", "60 mph", "55 mph"], "Rural freeways: 70 mph.", 9);
q("spd8", CAT.SPD, ["Ohio's 'assured clear distance ahead' rule means:", "Regardless of the posted limit, you may not drive faster than:"],
  "You must be able to stop within the distance you can see ahead", ["You may always drive at the posted limit", "You must keep 100 feet from the car ahead", "You may speed to pass"],
  "Ohio law prohibits driving faster than what allows you to stop in the distance available.", 9);
q("spd9", CAT.SPD, ["In bad weather or heavy traffic, a reasonable speed is:", "When it's raining, the safe speed is:"],
  "Possibly slower than the posted speed limit", ["Always the posted speed limit", "5 mph over the limit", "The minimum speed limit"],
  "Speed limits assume ideal conditions; in less-than-ideal conditions a reasonable speed may be slower.", 9);
q("spd10", CAT.SPD, ["The manual recommends a minimum following distance of:", "How many seconds should you stay behind the vehicle ahead?"],
  "Four seconds", ["Two seconds", "One second", "Ten seconds"], "Keep at least four seconds, or one vehicle length per 10 mph.", 31);
q("spd11", CAT.SPD, "A rule of thumb for following distance is one vehicle length for every:",
  "10 mph of speed", ["5 mph of speed", "20 mph of speed", "30 mph of speed"], "One vehicle length per 10 mph, or four seconds.", 31);
q("spd12", CAT.SPD, "You should INCREASE your following distance when:",
  "Following large trucks, on slippery roads, or at night", ["Traffic is light", "The road is dry and straight", "You are in a hurry"],
  "More space for poor visibility, slippery roads, large vehicles, and vehicles that must stop at railroad crossings.", 31);
q("spd13", CAT.SPD, "The average perception time for an alert driver is:",
  "¾ second to 1 second", ["3 to 4 seconds", "¼ second", "2 seconds"], "Perception time and reaction time are each about ¾ to 1 second.", 31);
q("spd14", CAT.SPD, "At 50 mph on dry pavement with good brakes, the BRAKING distance is about:",
  "158 feet", ["50 feet", "300 feet", "75 feet", "500 feet"], "About 158 feet to stop at 50 mph on dry pavement (braking distance only).", 31);
q("spd15", CAT.SPD, ["How far ahead should you look while driving?", "Ideally, you should look ahead:"],
  "20 to 30 seconds ahead", ["2 to 3 seconds ahead", "Just past your hood", "1 minute ahead"], "Look at what is occurring 20 to 30 seconds in front of your car.", 30);
q("spd16", CAT.SPD, "Which does NOT affect your stopping distance?",
  "The color of your vehicle", ["Your speed", "Your reaction time", "The condition of the pavement", "The condition of your brakes"],
  "Stopping distance depends on reaction time, speed, brake condition and pavement condition.", 15);
q("spd17", CAT.SPD, "Before entering a curve, you should:",
  "Slow down before the curve, then accelerate slightly through it", ["Brake hard in the middle of the curve", "Speed up before the curve", "Coast through in neutral"],
  "Reduce speed before the curve so you can apply slight, constant acceleration through it.", 30, { img: "road_curves_ahead" });
q("spd18", CAT.SPD, "To check your following distance, you count seconds from when the car ahead passes a fixed object until:",
  "Your car reaches the same object", ["The car ahead is out of sight", "You pass the next object", "Your speedometer changes"],
  "Count 'one-thousand-one…' until you reach the same point. Fewer than 4 seconds = too close.", 31);

/* ───────────────────────── LANES, PASSING & MARKINGS ───────────────────────── */
q("lane1", CAT.LANE, ["White lane lines separate:", "Traffic moving in the SAME direction is separated by:"],
  "Traffic moving in the same direction", ["Traffic moving in opposite directions", "Bike lanes only", "Parking spaces only"],
  "White lines separate traffic moving the same direction (solid or broken).", 13, { img: "lane_markings" });
q("lane2", CAT.LANE, ["Yellow center lines separate:", "Traffic moving in OPPOSITE directions is separated by:"],
  "Traffic moving in opposite directions", ["Traffic moving in the same direction", "The road from the shoulder", "Turn lanes only"],
  "A yellow solid line separates traffic traveling in opposite directions.", 13, { img: "lane_markings" });
q("lane3", CAT.LANE, ["A solid yellow line on YOUR side with a broken yellow line on the other side means:", "If the solid yellow line is in your lane, you:"],
  "You may not pass", ["You may pass when safe", "Only trucks may pass", "Passing is allowed at night only"],
  "Passing is prohibited for the lane with the solid line; allowed for the lane with the broken line.", 21, { img: "do_not_pass" });
q("lane4", CAT.LANE, "A broken (dashed) yellow line on your side of the center means:",
  "You may pass when it is safe", ["Never pass", "Pass only on the right", "This is a turn lane"],
  "Broken yellow = passing allowed in either direction when safe.", 13, { img: "pass_with_care" });
q("lane5", CAT.LANE, ["A double solid yellow line means:", "When can you cross a double solid yellow center line?"],
  "No passing from either direction; cross only to turn left or pass a slow-moving vehicle", ["Passing allowed with caution", "You may pass if the road is clear", "Only motorcycles may pass"],
  "Crossing a double solid yellow is permitted only to turn left into a driveway or pass a slow-moving vehicle (like a bicycle) when safe.", 21);
q("lane6", CAT.LANE, ["The center lane marked with solid and broken yellow lines and two-way arrows is for:", "What is a two-way left turn lane used for?"],
  "Left turns only, from either direction", ["Passing slower cars", "Traveling when traffic is heavy", "Merging into traffic"],
  "Center two-way left turn lane: only for left turns; not for traveling, passing, or merging.", 14, { img: "center_lane_sign" });
q("lane7", CAT.LANE, ["When passing, return to your lane when:", "How do you know it is safe to return to your lane after passing?"],
  "You can see both headlights of the passed vehicle in your rear-view mirror", ["You are one car length ahead", "You hear the other car's horn", "You are even with the other car"],
  "Continue until both headlights of the passed vehicle are visible in your rear-view mirror, then signal and return.", 20);
q("lane8", CAT.LANE, "When another car is passing you, you should:",
  "Stay in your lane and keep a steady speed", ["Speed up", "Move onto the shoulder", "Brake hard"], "Stay in your lane and maintain a constant speed.", 20);
q("lane9", CAT.LANE, ["Where is passing NOT allowed?", "You should NOT pass:"],
  "Near a hill or curve where your view is blocked", ["On a straight road with a broken line", "On a multi-lane highway when clear", "When the car ahead is slow and the road is clear"],
  "Don't pass on hills/curves, at intersections, before a railroad crossing or bridge, or when oncoming traffic is near.", 20);
q("lane10", CAT.LANE, "Passing on the shoulder is:",
  "Never allowed, paved or not", ["Allowed if it is paved", "Allowed in heavy traffic", "Allowed to make a right turn"], "Never pass on the shoulder.", 21);
q("lane11", CAT.LANE, "On a road with four or more lanes, you should normally drive in:",
  "The right lane, using the lane just right of center to pass and turn left", ["The far-left lane", "Any lane", "The center turn lane"],
  "Drive in the right lane; use the lane just right of center to pass and make left turns.", 18);
q("lane12", CAT.LANE, "Before changing lanes, you should:",
  "Check mirrors and look over your shoulder at your blind spot", ["Only check your rear-view mirror", "Only signal", "Speed up and move over"],
  "Check mirrors, then turn your head to check the blind spot, find a gap, signal, look again, then move.", 19);
q("lane13", CAT.LANE, "When merging onto a freeway, you should:",
  "Use the acceleration lane to reach the speed of traffic", ["Stop at the end of the ramp", "Enter slowly", "Merge without signaling"],
  "Signal and use the acceleration lane to match the speed of traffic.", 19);
q("lane14", CAT.LANE, ["If you miss your freeway exit, you should:", "You just passed your exit. What do you do?"],
  "Go to the next exit", ["Back up on the shoulder", "Use the median crossover", "Stop and wait for a gap"],
  "Take the next exit. The median opening is only for emergency and public safety vehicles.", 19);
q("lane15", CAT.LANE, "When exiting a freeway, you should start slowing down:",
  "In the deceleration lane", ["On the main freeway before the exit", "Only at the end of the ramp", "Before signaling"],
  "Keep your speed on the main roadway, signal, move into the deceleration lane, then slow down.", 19);
q("lane16", CAT.LANE, "You may cross a solid yellow line to pass a slow-moving vehicle only if it is going less than:",
  "Half the posted speed limit, and you won't exceed the limit while passing", ["25 mph, at any speed you need", "10 mph below the limit", "The minimum speed"],
  "Allowed if the vehicle is going less than half the posted limit, you don't exceed the speed limit, and there's enough clear space.", 38);
q("lane17", CAT.LANE, "You may drive left of center when:",
  "An obstruction makes it necessary, yielding to oncoming traffic", ["You are in a hurry", "The road has two lanes", "It is night and there is no traffic"],
  "Exceptions include passing, three-lane roads, one-way roads, police direction, or an obstruction (yield to oncoming).", 18);
q("lane18", CAT.LANE, "At a railroad crossing with an approaching train, you must stop:",
  "No closer than 15 feet and no farther than 50 feet from the tracks", ["Within 5 feet of the tracks", "At least 100 feet away", "Right at the gate"],
  "Stop 15–50 feet from the crossing and wait until the train passes and signals stop.", 21, { img: "crossbuck" });
q("lane19", CAT.LANE, "Which vehicles must ALWAYS stop at railroad crossings?",
  "School buses, passenger carriers for hire, and vehicles carrying explosives or flammable liquids", ["Motorcycles", "All pickup trucks", "Vehicles towing trailers"],
  "These vehicles must stop, listen and look before crossing — so be ready to stop behind them.", 21);
q("lane20", CAT.LANE, "Which is TRUE about railroad crossings?",
  "Never stop on the tracks", ["You may go around lowered gates", "You only need to slow down when lights flash", "Trains always stop for cars"],
  "Don't stop on the tracks or try to cross when a train is approaching.", 21);
q("lane21", CAT.LANE, "A school bus on a road with FEWER than four lanes stops with red lights flashing. Who must stop?",
  "All traffic from both directions, at least 10 feet from the bus", ["Only traffic behind the bus", "Only traffic facing the bus", "No one, if no children are visible"],
  "On roads with fewer than four lanes, traffic in both directions must stop at least 10 feet away until the bus moves or the driver signals.", 22, { img: "school_bus_diagram" });
q("lane22", CAT.LANE, "A school bus stops on a road with FOUR OR MORE lanes. Who must stop?",
  "Only traffic moving in the same direction as the bus", ["All traffic in both directions", "Only oncoming traffic", "No one"],
  "On roads with four or more lanes, only traffic going the same direction as the bus must stop.", 22, { img: "school_bus_diagram" });
q("lane23", CAT.LANE, "A school bus has its AMBER (yellow) lights flashing. This means:",
  "The bus is preparing to stop — get ready to stop", ["You must stop now", "You may pass quickly", "The bus is leaving"],
  "Amber lights flash while the bus prepares to stop. Red lights flash once it's stopped — then you must stop.", 22, { img: "school_bus" });
q("lane24", CAT.LANE, "A stopped school bus has red lights flashing but NO stop arm. You:",
  "Must still stop", ["May pass slowly", "Must stop only if children are visible", "May pass on the left"], "If there is no stop arm, you are still required to stop.", 22);
q("lane25", CAT.LANE, "How far from a stopped school bus must you stop on a two-lane road?",
  "At least 10 feet", ["At least 5 feet", "At least 20 feet", "At least 50 feet"], "Stop at least 10 feet from the front or rear of the bus.", 22);

/* ───────────────────────── PARKING ───────────────────────── */
q("park1", CAT.PARK, ["When parallel parking, your wheels must be within how far of the curb?", "Parallel parking: maximum distance from the curb is:"],
  "12 inches", ["18 inches", "6 inches", "24 inches", "3 feet"], "Park parallel to and not more than 12 inches from the curb.", 23);
q("park2", CAT.PARK, ["You may NOT park within how many feet of a fire hydrant?", "Minimum distance to park from a fire hydrant:"],
  "10 feet", ["5 feet", "15 feet", "20 feet", "30 feet"], "No stopping, parking or standing within 10 feet of a fire hydrant.", 23);
q("park3", CAT.PARK, ["You may NOT park within how many feet of an intersection or crosswalk?", "Parking near a crosswalk: how far away must you be?"],
  "20 feet", ["10 feet", "15 feet", "30 feet", "50 feet"], "No parking in or within 20 feet of an intersection or crosswalk.", 23);
q("park4", CAT.PARK, "Parking within how far of another parked vehicle is prohibited?",
  "One foot", ["Three feet", "Five feet", "Ten feet"], "No parking within one foot of another parked vehicle.", 23);
q("park5", CAT.PARK, ["When parking on a hill, you should:", "Which is the correct way to park on a hill or grade?"],
  "Turn wheels toward the curb side, shift to Park, set the parking brake, and turn off the engine", ["Leave the wheels straight and use neutral", "Turn the wheels toward the road only", "Leave the engine running"],
  "Turn wheels toward the curb-side, shift to PARK, set the parking brake, turn the engine off.", 23, { img: "hill_parking" });
q("park6", CAT.PARK, "On a two-way street, vehicles must be parked:",
  "Facing the direction of traffic on that side", ["Facing either direction", "Against traffic", "At an angle unless marked"],
  "Park facing the direction of traffic, parallel to the right curb.", 23);
q("park7", CAT.PARK, "Which is a legal place to park?",
  "A designated parking space at least 20 feet from a crosswalk", ["On a sidewalk", "In front of a driveway", "Next to a car already parked at the curb (double parking)", "Within 10 feet of a hydrant"],
  "You can't park on a sidewalk, in front of a driveway, alongside a parked car, within 10 ft of a hydrant or 20 ft of a crosswalk.", 23);
q("park8", CAT.PARK, "On a one-way street, you may park:",
  "Within 12 inches of either the right or left curb", ["Only on the right side", "Only on the left side", "In the middle of the road"],
  "On one-way streets, park parallel within 12 inches of the right or left curb.", 23);
q("park9", CAT.PARK, ["You may NOT park within how many feet upon the approach to a stop sign, yield sign or traffic signal?", "Ohio law bans parking within ___ of a stop sign, yield sign or traffic light on your approach."],
  "30 feet", ["10 feet", "15 feet", "50 feet", "20 feet"], "Ohio law prohibits parking within 30 feet of, and upon the approach to, any yield sign, stop sign or traffic signal.", 23, { src: "ORC 4511.68(A)(7)" });
q("park10", CAT.PARK, "You may NOT park within how many feet of the nearest rail of a railroad crossing?",
  "50 feet", ["15 feet", "20 feet", "100 feet"], "Ohio law prohibits parking within 50 feet of the nearest rail of a railroad crossing.", 23, { src: "ORC 4511.68(A)(9)" });
q("park11", CAT.PARK, "You may park in a space marked with a wheelchair symbol only if:",
  "You have a disability placard or disability license plate", ["You stay less than 5 minutes", "No other spaces are available", "Your passenger is elderly"],
  "Reserved for people with disabilities — you need an issued placard or plate.", 23);

/* ───────────────────────── SHARING THE ROAD ───────────────────────── */
q("sh1", CAT.SHARE, ["When passing a bicyclist, keep at least:", "Ohio law requires how much space when passing a bicycle?"],
  "3 feet", ["1 foot", "2 feet", "6 feet", "10 feet"], "Maintain a safety zone of at least three feet — 'Give 3 feet, it's the law'.", 35);
q("sh2", CAT.SHARE, "Bicycles on the roadway:",
  "Are vehicles and must ride with traffic", ["Must ride against traffic", "Must ride on the sidewalk", "Do not have to obey signs"],
  "Bicycles are vehicles on roadways, ride with traffic, and must obey signs, signals and markings.", 35);
q("sh3", CAT.SHARE, "This bicyclist's arm signal (left arm straight out) means:",
  "Left turn", ["Right turn", "Stopping or slowing", "Go ahead and pass"], "Left arm straight out = left turn.", 35, { img: "hand_left" });
q("sh4", CAT.SHARE, "This bicyclist's signal (left arm bent downward) means:",
  "Stopping or slowing", ["Left turn", "Right turn", "Pull over"], "Arm angled down = stopping or slowing.", 35, { img: "hand_stop" });
q("sh5", CAT.SHARE, "This bicyclist's signal (left arm bent upward) means:",
  "Right turn", ["Left turn", "Stopping", "Hello"], "Left arm bent up = right turn. A right arm straight out also means right turn.", 35, { img: "hand_right_left_arm" });
q("sh6", CAT.SHARE, "This bicyclist's signal (right arm straight out) means:",
  "Right turn", ["Left turn", "Stopping or slowing", "Merge left"], "Right arm straight out = right turn.", 35, { img: "hand_right_right_arm" });
q("sh7", CAT.SHARE, ["A motorcyclist should be given:", "How much lane space does a motorcycle need?"],
  "A full lane width", ["Half a lane", "Only the right edge of the lane", "A shared lane with your car"], "Allow a motorcyclist a full lane width.", 34);
q("sh8", CAT.SHARE, ["When following a motorcycle, keep at least:", "Minimum following distance behind a motorcycle:"],
  "4 seconds (more in wet conditions)", ["1 second", "2 seconds", "One car length"], "Allow at least a 4-second following distance, more in wet conditions.", 34);
q("sh9", CAT.SHARE, "A motorcycle's turn signal is blinking. You should:",
  "Not assume it is turning — its signal may not self-cancel", ["Pull out immediately", "Honk to remind the rider", "Pass on the right"],
  "Motorcycle turn signals may not self-cancel; the rider may have forgotten.", 34);
q("sh10", CAT.SHARE, ["If you can't see a truck driver's face in their side mirror:", "Around large trucks, the 'No Zone' means:"],
  "The truck driver can't see you", ["The driver is not paying attention", "You are at a safe distance", "You are in the right spot to pass"],
  "If you can't see the driver's face in the mirror, the driver cannot see you.", 37);
q("sh11", CAT.SHARE, "A large truck's blind spot directly BEHIND it can extend up to:",
  "200 feet", ["20 feet", "50 feet", "500 feet"], "Rear No Zones extend up to 200 feet. Don't tailgate trucks.", 37);
q("sh12", CAT.SHARE, "A loaded truck at 55 mph needs at least how many feet to stop?",
  "335 feet", ["158 feet", "100 feet", "200 feet", "600 feet"], "At least 335 feet — more than 1½ times a car's stopping distance.", 37);
q("sh13", CAT.SHARE, "A truck is making a wide right turn and leaves space between it and the curb. You should:",
  "Stay back and let it finish the turn", ["Squeeze through on the right", "Honk and pass", "Pass on the left quickly"],
  "Don't squeeze between a large vehicle and the curb — it will cause a serious crash.", 36);
q("sh14", CAT.SHARE, "After passing a large truck, you may move back in front of it when:",
  "You can see the whole front of the truck in your rear-view mirror", ["You are one car length ahead", "The truck flashes its lights", "Right away, to stay out of its blind spot"],
  "Look for the whole front of the vehicle in your rear-view mirror before pulling in front, and keep your speed.", 37);
q("sh15", CAT.SHARE, ["Ohio's Move Over law requires that when you approach a stopped vehicle with flashing lights, you:", "A tow truck with flashing lights is stopped on the shoulder. You must:"],
  "Move to a lane not next to it if safe; otherwise slow down and use caution", ["Stop completely behind it", "Speed up to pass it quickly", "Honk and continue"],
  "Move over a lane if safe; if not, slow down and proceed with caution. Applies to police, fire, tow trucks, snowplows, waste collection, highway maintenance and utility vehicles.", 38);
q("sh16", CAT.SHARE, "Which vehicle is covered by Ohio's Move Over law when stopped with warning lights on?",
  "A waste collection truck", ["A parked delivery van without lights", "A car with its hood up and no lights", "A school bus parked in a lot"],
  "Covered: police, fire, other emergency, road service (tow truck/snowplow), waste collection, highway maintenance, and public utility vehicles with lights activated.", 38);
q("sh17", CAT.SHARE, "At night, farm machinery on the road must display the slow-moving emblem and:",
  "A red flashing light", ["A blue flashing light", "High-beam headlights", "No extra lights"], "Farm machinery must use the SMV emblem and a red flashing light at night.", 38);
q("sh18", CAT.SHARE, "Animal-drawn vehicles and horseback riders on the road:",
  "Have the same rights as motor vehicles and follow the same rules", ["Must always yield to cars", "Are not allowed on state routes", "Must stay on the sidewalk"],
  "They have the same rights and rules as motor vehicles. Be alert in rural areas.", 38);
q("sh19", CAT.SHARE, "Around bicyclists on wet roads or sand/gravel, you should:",
  "Be especially careful — these conditions affect bikes much more", ["Honk to warn them", "Pass closely and quickly", "Treat them the same as on dry roads"],
  "Wet, sandy or gravelly surfaces affect bicycles much more than cars.", 35);
q("sh20", CAT.SHARE, "In a school zone when lights are flashing or children are present, you must:",
  "Obey the lower speed limit and follow crossing guards", ["Drive the normal limit", "Honk to warn children", "Only slow down if you see a bus"],
  "Obey the slower limit (20 mph) and crossing guards.", 34);

/* ───────────────────────── ALCOHOL, DRUGS & PENALTIES ───────────────────────── */
q("alc1", CAT.ALC, ["For drivers age 21 and older, it is illegal to drive with a BAC of:", "What is the legal BAC limit for adult (non-commercial) drivers in Ohio?"],
  ".08% or higher", [".10% or higher", ".05% or higher", ".02% or higher", ".12% or higher"], "BAC of .08% or higher is illegal at any age.", 25);
q("alc2", CAT.ALC, ["For drivers UNDER 21, it is illegal to drive with a BAC of:", "Ohio's underage BAC limit is:"],
  ".02% or higher", [".08% or higher", ".05% or higher", ".04% or higher", ".00% only after midnight"], "Under 21: .02% or higher.", 25);
q("alc3", CAT.ALC, "For commercial drivers, the BAC limit is:",
  ".04% or higher", [".08% or higher", ".02% or higher", ".10% or higher"], "Commercial drivers: .04% or higher.", 25);
q("alc4", CAT.ALC, "If you refuse a chemical test for the first time, your license is suspended for:",
  "One year", ["90 days", "Six months", "Five years", "30 days"], "First refusal: one-year Administrative License Suspension.", 25);
q("alc5", CAT.ALC, "If you test over the limit for the first time, your Administrative License Suspension is:",
  "Three months (90 days)", ["One year", "Six months", "Two years", "30 days"], "First test over the limit: 90 days.", 25);
q("alc6", CAT.ALC, "A chemical test for alcohol is requested within how long of the arrest?",
  "Two hours", ["One hour", "Six hours", "24 hours"], "Consent or refusal within two hours of arrest.", 25);
q("alc7", CAT.ALC, "If you refuse a chemical test and are later found NOT guilty of OVI, the refusal suspension:",
  "Still stands", ["Is canceled", "Is cut in half", "Becomes a warning"], "The refusal suspension stands even if acquitted of the OVI charge.", 25);
q("alc8", CAT.ALC, "ALS suspension lengths are based on prior refusals or OVI convictions within the past:",
  "10 years", ["5 years", "3 years", "20 years"], "The lookback period is the prior 10 years.", 25);
q("alc9", CAT.ALC, ["Alcohol affects driving by:", "Which is an effect of alcohol and drugs on driving?"],
  "Slowing reaction time and reducing judgment and vision", ["Improving focus", "Making you more alert", "Only affecting coordination after 3 drinks"],
  "Effects: blurred vision and poor distance judgment, slower reaction time, reduced judgment.", 24);
q("alc10", CAT.ALC, "Can legal prescription or over-the-counter medicine affect your driving?",
  "Yes — check the label or ask a doctor/pharmacist", ["No, only illegal drugs do", "Only if mixed with coffee", "Only sleeping pills"],
  "Even legal prescription or OTC medication may impair driving.", 26);
q("alc11", CAT.ALC, "Operating a Vehicle after Underage Alcohol Consumption (OVUAC) can lead to a suspension of:",
  "Three months to two years", ["One week", "Exactly 30 days", "Ten years"], "OVUAC: 3 months to 2 years suspension, remedial course, fees, retake the license exam.", 25);
q("alc12", CAT.ALC, ["If you accumulate 12 or more points in two years:", "What happens at 12 points within two years?"],
  "Your license is suspended", ["You get a warning letter", "You pay a $100 fine only", "Nothing"],
  "12+ points in two years = 12-point suspension. Reinstatement requires a remedial course, SR-22 and fees.", 26);
q("alc13", CAT.ALC, "At how many points within two years does the BMV send a warning letter?",
  "6 points", ["4 points", "8 points", "10 points", "12 points"], "Six points within two years triggers a warning letter.", 26);
q("alc14", CAT.ALC, "An SR-22 is:",
  "A certificate (form) proving you carry the minimum required insurance", ["A special type of insurance", "A traffic ticket", "A driving school certificate"],
  "SR-22 is a certificate of financial responsibility filed with the state — not a 'type' of insurance.", 26);
q("alc15", CAT.ALC, "Failing to stop and disclose your identity after a crash is assessed:",
  "6 points", ["2 points", "4 points", "12 points"], "6 points for failure to stop after a crash and other dangerous actions.", 26);
q("alc16", CAT.ALC, "Driving while your license is suspended is a:",
  "First-degree misdemeanor with a fine up to $1,000", ["Minor offense with a $50 fine", "Warning only", "Civil infraction with no fine"],
  "Up to $1,000 fine and possibly an extra one-year suspension.", 27);
q("alc17", CAT.ALC, ["What are Ohio's minimum liability insurance amounts?", "Ohio's minimum insurance coverage is:"],
  "$25,000 / $50,000 / $25,000", ["$10,000 / $20,000 / $10,000", "$50,000 / $100,000 / $50,000", "$15,000 / $30,000 / $5,000"],
  "$25,000 injury/death of one person, $50,000 for two or more, $25,000 property damage.", 24);
q("alc18", CAT.ALC, "You must show proof of insurance when involved in a crash with property damage over:",
  "$400", ["$1,000", "$100", "$2,500"], "Proof is required after a crash with more than $400 in property damage, and whenever ticketed.", 24);
q("alc19", CAT.ALC, "Driving in Ohio without insurance:",
  "Is illegal and can lead to license suspension, fines and fees", ["Is legal for 30 days", "Is legal if you drive carefully", "Is legal for students"],
  "It's illegal to drive without insurance or let someone drive your car uninsured.", 24);
q("alc20", CAT.ALC, "A driver under 18 convicted of two moving violations faces:",
  "An automatic three-month suspension", ["A warning letter", "A one-year suspension", "No penalty"],
  "Under 18: two moving violations = 3-month suspension; three = 1-year suspension.", 26);
q("alc21", CAT.ALC, "Most moving violations and some speeding offenses add how many points?",
  "2 points", ["1 point", "4 points", "6 points"], "2 points: moving violations, some speed offenses, restriction violations.", 26);

/* ───────────────────────── DISTRACTED DRIVING ───────────────────────── */
q("dis1", CAT.DIST, ["For drivers 18 and older in Ohio, holding a phone while driving is:", "An adult driver in Ohio may:"],
  "Illegal in most cases — hands-free use is allowed", ["Legal if you drive slowly", "Legal on highways", "Legal for texting at under 5 seconds"],
  "It's illegal to hold or support a phone; hands-free with a single touch or swipe is allowed.", 8);
q("dis2", CAT.DIST, "Drivers under 18 may use a phone while driving:",
  "Not at all, even hands-free (except navigation or emergency calls)", ["Hands-free only", "At red lights only", "In traffic jams only"],
  "Under 18: no electronic device even hands-free or at a light, except navigation or emergency calls.", 8);
q("dis3", CAT.DIST, "A first distracted-driving offense (18+) in two years can bring:",
  "2 points and up to a $150 fine", ["6 points and a $1,000 fine", "A warning only", "License suspension for 1 year"],
  "1st offense: 2 points, up to $150 (a distracted driving course can avoid fine and points).", 8);
q("dis4", CAT.DIST, "Distracted driving fines are doubled when the violation happens:",
  "In a work zone", ["At night", "On weekends", "In a parking lot"], "Fines are doubled in work zones.", 8);
q("dis5", CAT.DIST, "A first phone-use violation by a driver under 18 results in:",
  "A 60-day suspension and a $150 fine", ["A warning", "A 1-year suspension", "2 points only"], "First violation: 60-day suspension and $150. Second: 1-year and $300.", 8);
q("dis6", CAT.DIST, "Which is an allowed exception to Ohio's handheld phone law?",
  "Calling 911 to report an emergency", ["Texting at a stop sign", "Checking social media in slow traffic", "Holding the phone to type an address"],
  "Reporting an emergency is allowed. Others include holding it while stopped during an emergency/road closure.", 8);
q("dis7", CAT.DIST, "Which is a form of distracted driving?",
  "All of the above", ["Eating while driving", "An emotional argument with a passenger", "Texting"],
  "Anything that takes your hands, eyes or mind off driving is a distraction.", 7, { last: "All of the above" });
q("dis8", CAT.DIST, "Fatigue can:",
  "Affect your vision and slow your reaction time", ["Improve concentration", "Only matter on long trips", "Be cured by loud music"], "Fatigue affects vision and decreases reaction time.", 7);
q("dis9", CAT.DIST, "Which is an example of aggressive driving?",
  "Following too closely and unsafe lane changes", ["Leaving a 4-second gap", "Signaling early", "Slowing for a yellow light"],
  "Speeding, tailgating, unsafe lane changes, improper signaling, ignoring signals/signs.", 7);
q("dis10", CAT.DIST, "If your license shows a vision restriction (corrective lenses), you must:",
  "Always wear your corrective lenses when driving", ["Wear them only at night", "Wear them only on highways", "Wear them only for the test"], "You must always wear corrective lenses when driving.", 7);

/* ───────────────────────── VEHICLE & SAFETY ───────────────────────── */
q("safe1", CAT.SAFE, ["What is the minimum legal tire tread depth?", "A safe tire has a tread depth of at least:"],
  "1/16 inch", ["1/8 inch", "1/4 inch", "1/32 inch", "1/2 inch"], "Minimum 1/16-inch tread depth.", 4);
q("safe2", CAT.SAFE, "Using the penny test, your tires are too worn if:",
  "You can see all of Lincoln's head", ["You can't see Lincoln's head at all", "The penny falls out", "You can see half of the head"],
  "Place Lincoln's head into the groove — if you see all of it, replace your tires.", 5);
q("safe3", CAT.SAFE, ["In Ohio, studded tires are legal from:", "When are studded tires allowed in Ohio?"],
  "November 1 through April 15", ["October 1 through May 1", "December 1 through March 1", "All year"], "Studded tires: November 1 – April 15.", 5);
q("safe4", CAT.SAFE, "You should check your tire pressure when:",
  "The tires are cool (same temperature as the air)", ["Right after a long drive", "Only in summer", "While driving"],
  "Check pressure when tires are the same temperature as the surrounding air. Recommended PSI is on the door jamb.", 5);
q("safe5", CAT.SAFE, "Where do you find your vehicle's recommended tire pressure?",
  "On the driver's door jamb", ["On the tire's sidewall maximum", "On the license plate", "On the gas cap"], "The manufacturer's PSI is indicated on the door jamb.", 5);
q("safe6", CAT.SAFE, "Your horn must be audible from at least:",
  "200 feet", ["50 feet", "500 feet", "1,000 feet"], "Horn audible from 200 feet.", 4);
q("safe7", CAT.SAFE, "Your red taillight must be visible from at least:",
  "500 feet", ["100 feet", "300 feet", "1,000 feet"], "Taillight and brake lights: visible from 500 feet. Rear reflectors and turn signals: 300 feet.", 4);
q("safe8", CAT.SAFE, "Front side windows must allow at least how much light through?",
  "50% (plus or minus 3%)", ["70%", "35%", "20%"], "Windshield 70%; front side windows 50% ±3%.", 4);
q("safe9", CAT.SAFE, ["When adjusting your seat, keep at least how much space between your chest and the steering wheel?", "For air bag safety, your chest should be at least ___ from the wheel."],
  "10 inches", ["5 inches", "18 inches", "2 feet"], "At least 10 inches for safe air bag deployment.", 5);
q("safe10", CAT.SAFE, "Head restraints should be adjusted so they:",
  "Contact the back of your head, not below the ears", ["Rest at your neck", "Sit below your shoulders", "Are as low as possible"],
  "The restraint should contact the back of your head, not below ear level, to prevent whiplash.", 5);
q("safe11", CAT.SAFE, "To adjust your LEFT side mirror, you should:",
  "Rest your head on the driver's window and adjust until the car's edge is barely visible", ["Adjust it so you see mostly your own car", "Point it at the ground", "Adjust it from the passenger seat"],
  "Head against the closed driver window, adjust until the left edge of the car is barely visible — this reduces blind spots.", 6);
q("safe12", CAT.SAFE, ["Air bags are designed to work best:", "Should you wear a seat belt if your car has air bags?"],
  "Together with safety belts", ["Without seat belts", "Only in rear-end crashes", "Only for children"], "Air bags are supplemental restraints; always wear seat belts.", 6);
q("safe13", CAT.SAFE, "A lap belt should be worn:",
  "Snug and low across the hips", ["Across the stomach", "Loose for comfort", "Under the arm"], "Lap belt: snug and low across the hips, or you may slide out in a crash.", 6);
q("safe14", CAT.SAFE, "The shoulder belt should be worn:",
  "Across the shoulder and chest with minimal slack", ["Under your arm", "Behind your back", "Loose around your neck"], "Never under the arm or behind the back — it can cause internal injuries.", 6);
q("safe15", CAT.SAFE, ["A child under age 4 or under 40 pounds must ride in:", "Infants and toddlers (under 4 / under 40 lb) must be in:"],
  "A child safety seat", ["A booster seat", "A regular seat belt", "An adult's lap"], "Under age 4 or less than 40 lb: child safety seat meeting federal standards.", 27);
q("safe16", CAT.SAFE, "A child age 4 to 8 must use a booster seat unless they are at least:",
  "4 feet 9 inches tall", ["4 feet tall", "5 feet tall", "60 pounds"], "Booster seat for ages 4–8 unless 4'9\" or taller.", 27);
q("safe17", CAT.SAFE, "Children age 12 and younger should ride:",
  "In the back seat", ["In the front seat", "Anywhere with a seat belt", "In the front if the air bag is on"], "Children 12 and under should sit in the rear to avoid air bag injury.", 27);
q("safe18", CAT.SAFE, "A rear-facing child seat should never be placed:",
  "In front of an active passenger air bag", ["In the back seat", "Behind the driver", "In the middle rear seat"], "Never put a rear-facing seat in front of an active air bag.", 27);
q("safe19", CAT.SAFE, "Children age 8 to 15 must:",
  "Wear a safety belt", ["Ride in a booster seat", "Ride in a car seat", "Ride only in the front seat"], "Ages 8–15 must be properly restrained with a safety belt.", 27);
q("safe20", CAT.SAFE, "Before starting the engine, you should:",
  "Put your right foot on the brake and make sure the gear is in Park", ["Put the car in Drive", "Press the accelerator", "Release the parking brake first"],
  "Foot on brake, check gear selector is in Park, then start.", 15);
q("safe21", CAT.SAFE, "When accelerating, your foot should be positioned with:",
  "The ball of your foot on the pedal and heel on the floor", ["Your toes only", "Your heel on the pedal", "Your left foot on the brake at the same time"],
  "Ball of foot on the pedal, heel on the floor, accelerate gradually.", 15);
q("safe22", CAT.SAFE, "Hazard (emergency flasher) lights are used to:",
  "Make a stopped vehicle more visible on or near the road", ["Park anywhere you want", "Drive slowly in the left lane", "Signal that you are passing"],
  "Use hazard lights to increase visibility of a vehicle stopped on or near the roadway.", 5);
q("safe23", CAT.SAFE, "Children and pets left in a closed car are in danger because the temperature can rise:",
  "20°F in just 10 minutes", ["5°F in an hour", "2°F in 10 minutes", "Only on very hot days"], "Even with windows cracked, temperature can increase 20°F in 10 minutes.", 33);
q("safe24", CAT.SAFE, "If you see a child alone in a hot car, you should first:",
  "Call 911 immediately", ["Wait 30 minutes for the parent", "Walk away", "Post about it online"],
  "Call 911, look for unlocked doors and the parent. If the child is in distress, remove them; Ohio has Good Samaritan laws.", 33);
q("safe25", CAT.SAFE, "No one under 16 may ride in an open truck bed (cargo area) when the vehicle goes faster than:",
  "25 mph (unless an exception applies)", ["10 mph", "45 mph", "55 mph"], "Under 16 may not ride in an unenclosed cargo area above 25 mph, with limited exceptions.", 27);
q("safe26", CAT.SAFE, "In Ohio, who must wear safety belts in most passenger vehicles?",
  "The driver and front-seat occupants (and all occupants if driver is under 18)", ["Only the driver", "Only children", "Only on highways"],
  "Drivers and front-seat occupants must buckle up; for drivers under 18, all occupants must.", 6);

/* ───────────────────────── NIGHT, WEATHER & WORK ZONES ───────────────────────── */
q("cond1", CAT.COND, ["Ohio law requires headlights to be on:", "When must you use headlights?"],
  "From sunset to sunrise, in rain/snow/fog, and when wipers are in use", ["Only after 9 p.m.", "Only when it is completely dark", "Only on highways"],
  "Sunset to sunrise, unfavorable weather, any time you can't see 1,000 feet, and when wipers are on for precipitation.", 28);
q("cond2", CAT.COND, "Headlights must be used any time you cannot clearly see objects how far ahead?",
  "1,000 feet", ["500 feet", "200 feet", "100 feet"], "When natural light doesn't let you see objects 1,000 feet ahead.", 28);
q("cond3", CAT.COND, ["You must dim your high beams when:", "When should you NOT use high beams?"],
  "Approaching an oncoming vehicle", ["Driving on an empty rural road", "Driving in the country at night", "No one is near you"],
  "Use high beams when there are no oncoming vehicles; dim them for approaching traffic.", 28);
q("cond4", CAT.COND, ["When you meet an oncoming vehicle at night with your high beams on, Ohio law requires you to:", "Why must you dim your high beams for oncoming traffic?"],
  "Dim them so the glare doesn't shine into the other driver's eyes", ["Keep them on so the other driver sees you", "Turn off all headlights", "Flash them twice as a warning", "Switch to parking lights only"],
  "Use high beams only when no vehicle is approaching; dim them so glare isn't projected into the oncoming driver's eyes.", 28, { src: "Ohio Driver Manual p. 28 · ORC 4513.15" });
q("cond5", CAT.COND, "If you're blinded by oncoming headlights at night, look:",
  "Toward the right side of the road", ["Directly at the headlights", "To the left lane", "At your dashboard"], "Look toward the right edge of the road.", 28);
q("cond6", CAT.COND, "Sunglasses or tinted lenses at night are:",
  "Not recommended — they reduce your vision", ["Recommended to reduce glare", "Required by law", "Fine if they are polarized"], "Don't wear sunglasses or colored lenses at night or on overcast days.", 28);
q("cond7", CAT.COND, ["In fog, you should use:", "Which headlights should you use in fog?"],
  "Low beams", ["High beams", "Parking lights only", "No lights"], "Use low beams in fog; high beams reflect back and reduce visibility.", 29);
q("cond8", CAT.COND, ["Which parts of the road freeze first in winter?", "Which surfaces ice first?"],
  "Bridges, overpasses and shaded spots", ["Sunny straight roads", "Parking lots", "Roads near cities"], "Bridges, overpasses and shaded spots ice first.", 29);
q("cond9", CAT.COND, ["If your car starts to skid, you should:", "In a skid, the correct reaction is to:"],
  "Take your foot off the gas and steer in the direction of the skid", ["Slam on the brakes", "Steer opposite the skid", "Accelerate hard"],
  "Ease off the accelerator and turn into the skid. Never apply brakes while skidding.", 29, { img: "slippery_when_wet" });
q("cond10", CAT.COND, ["Hydroplaning is best prevented by:", "When your tires ride on top of water, it is called hydroplaning. How do you avoid it?"],
  "Slowing down on wet roads", ["Driving faster through water", "Braking hard in puddles", "Using cruise control"],
  "Slow down in rain. If hydroplaning, slowly ease off the gas.", 30);
q("cond11", CAT.COND, "If you see a flooded roadway, you should:",
  "Find another route", ["Drive through slowly", "Drive through quickly", "Follow the car ahead through it"], "Don't drive through standing water — find another route.", 30, { img: "flood_signs" });
q("cond12", CAT.COND, "In a work zone, you should:",
  "Reduce speed even if no workers are visible", ["Keep your normal speed if no workers", "Speed up to get through quickly", "Change lanes often"],
  "Always reduce speed — narrow lanes and rough pavement are hazards even without workers.", 29, { img: "road_work_ahead" });
q("cond13", CAT.COND, "Speeding in a work zone can result in:",
  "Doubled fines and possible jail time", ["A warning only", "No extra penalty", "A small parking fee"], "Doubled fines and possible jail time.", 12);
q("cond14", CAT.COND, "On slippery roads, if your vehicle begins to slide, you should:",
  "Slowly ease off the gas and gently brake", ["Slam on the brakes", "Accelerate", "Turn the wheel sharply"],
  "Ease off the gas pedal and gently apply the brake (and steer into the skid).", 30);
q("cond15", CAT.COND, "In winter, lightly tapping the brakes helps to:",
  "Reduce momentum without losing traction", ["Warm the brakes", "Signal a turn", "Stop instantly"], "Light brake taps reduce momentum without losing traction.", 29);
q("cond16", CAT.COND, "If you're in a crash in fog and your car cannot move, you should:",
  "Leave flashers and lights on and set out flares if possible", ["Turn off all lights", "Stand in the road to wave cars", "Walk away"], "Leave flashers/lights on and set up flares if possible.", 29);

/* ───────────────────────── EMERGENCIES & CRASHES ───────────────────────── */
q("em1", CAT.EMER, ["If your brakes fail, you should first:", "Brake failure! What is your first step?"],
  "Slowly apply the parking brake", ["Turn off the engine immediately", "Shift into reverse", "Jump out"],
  "Use the parking brake slowly so the rear wheels don't lock. If that fails, turn off the engine, pull off, flashers on.", 40);
q("em2", CAT.EMER, ["If your accelerator sticks, you should:", "Your car is accelerating out of control. What should you do?"],
  "Turn on flashers, shift to Neutral, and look for an escape route", ["Turn off the ignition and remove the key", "Pump the gas pedal", "Shift to Park while moving"],
  "Flashers on, shift to NEUTRAL, find an escape route, steer smoothly, brake gradually, pull off, then Park and engine off.", 40);
q("em3", CAT.EMER, ["If a tire blows out, you should:", "After a tire blowout, the correct action is:"],
  "Grip the wheel firmly, keep straight, and slow down gradually without braking", ["Brake hard immediately", "Turn sharply off the road", "Accelerate"],
  "Hold the wheel firmly, keep straight, don't brake, slow gradually, pull off safely.", 40);
q("em4", CAT.EMER, "If a FRONT tire blows out, the vehicle will:",
  "Pull sharply toward the side of the blowout", ["Wobble but go straight", "Pull away from the blowout", "Stop immediately"],
  "Front blowout = sharp pull toward the blowout; rear blowout = wobble/shake.", 40);
q("em5", CAT.EMER, "If your engine dies while driving, the steering wheel:",
  "May be hard to turn, but you can still turn it", ["Locks completely", "Becomes easier to turn", "Turns by itself"],
  "Keep a strong grip; steering is harder but possible. Brake steadily and pull off.", 40);
q("em6", CAT.EMER, "If your vehicle breaks down, place warning flares about how far behind it?",
  "200 to 300 feet", ["10 to 20 feet", "50 feet", "1,000 feet"], "Place flares 200–300 feet behind the vehicle.", 40);
q("em7", CAT.EMER, "After your vehicle breaks down and is off the road, you should:",
  "Turn on flashers and stay in your vehicle until help arrives", ["Walk on the highway for help", "Sit on the guardrail", "Turn off all lights"],
  "Flashers on, warn others, stay in your vehicle until help arrives.", 40);
q("em8", CAT.EMER, ["If your wheels drop off the edge of the pavement, you should:", "Your right wheels go off the road onto a lower shoulder. What should you do?"],
  "Let off the gas, slow down gradually, and return when safe", ["Jerk the wheel back immediately", "Brake hard", "Speed up"],
  "Let off the accelerator, slow gradually, and return to the pavement when it's safe.", 39);
q("em9", CAT.EMER, "Most new vehicles have ABS, which helps you:",
  "Stop without skidding", ["Accelerate faster", "Park automatically", "Steer without hands"], "ABS (anti-lock brakes) helps stop without skidding.", 39);
q("em10", CAT.EMER, "Sometimes to avoid a crash, the best choice is to:",
  "Accelerate out of the way", ["Close your eyes", "Always slam the brakes", "Let go of the wheel"],
  "Braking, steering (swerving) or accelerating may each avoid a crash — e.g., accelerate when about to be hit from behind or the side.", 39);
q("em11", CAT.EMER, ["After a crash, you should:", "You're in a minor crash. What should you do?"],
  "Stay at the scene and exchange information", ["Leave if no one is hurt", "Argue about who is at fault", "Move injured people right away"],
  "Remain at the scene, warn traffic, check injuries, exchange information, notify authorities.", 41);
q("em12", CAT.EMER, "When exchanging information after a crash, you should NOT:",
  "Discuss who was at fault", ["Share insurance information", "Write down license plate numbers", "Get witness names"], "Exchange information but don't discuss fault or insurance coverage.", 41);
q("em13", CAT.EMER, "If you hit an unattended (parked, empty) vehicle, you must:",
  "Report it to police or leave your information at the scene", ["Drive away if damage is small", "Wait 10 minutes then leave", "Only tell your insurance"],
  "Report to police or leave the necessary information (e.g., a note) at the scene.", 41);
q("em14", CAT.EMER, "If someone is injured in a crash, you should:",
  "Call 911, don't move them, and keep them warm", ["Move them to your car", "Give them food and water", "Drive them to a hospital yourself"], "Call 911, don't move the injured, keep them warm.", 41);
q("em15", CAT.EMER, "You may file a Crash Report (BMV 3303) within six months if the other driver had no insurance and damage was over:",
  "$400 or someone was injured", ["$5,000", "$100", "$10,000"], "File BMV 3303 within six months when damage exceeds $400 or injury, and the other party was uninsured.", 41);
q("em16", CAT.EMER, ["When pulled over by police, you should:", "During a traffic stop, the right thing to do is:"],
  "Stay in the car, keep your belt on and hands on the wheel", ["Get out and walk to the officer", "Search for documents before the officer arrives", "Drive to a gas station first without signaling"],
  "Pull over safely, Park, engine off, window down, stay inside, stay calm, hands on wheel, belt on.", 28);
q("em17", CAT.EMER, "If you have a weapon in the vehicle during a traffic stop, you should:",
  "Tell the officer at first contact", ["Not mention it", "Hand it to the officer", "Hide it under the seat"], "Inform the officer upon first contact.", 28);
q("em18", CAT.EMER, "When an officer asks, which documents should you present?",
  "Driver License, vehicle registration and proof of insurance", ["Passport only", "Only your license", "Vehicle title"], "Present license, registration and insurance information when requested.", 28);
q("em19", CAT.EMER, "If you disagree with a traffic ticket, you should:",
  "Contest it in court", ["Argue with the officer", "Refuse to sign and drive off", "Ignore it"], "Be cooperative; you may contest the ticket in court.", 28);
q("em20", CAT.EMER, "Skids are usually caused by:",
  "Driving too fast for conditions or stopping too suddenly", ["Driving too slowly", "Using turn signals", "Wearing a seat belt"],
  "Too fast for conditions, stopping too suddenly, or tires losing grip.", 39);

/* ───────────────────────── SIGNS (generated both ways) ─────────────────────────
 * g = group used to pick look-alike distractors so you must really know the sign.
 */
const SIGNS = [
  { img: "stop", name: "Stop", m: "Come to a complete stop before proceeding", g: "reg" },
  { img: "yield", name: "Yield", m: "Slow down; stop only if needed to let other traffic go first", g: "reg" },
  { img: "do_not_enter", name: "Do Not Enter", m: "Do not enter — wrong way (one-way roads and freeway exit ramps)", g: "reg" },
  { img: "one_way", name: "One Way", m: "Traffic flows only in the direction of the arrow", g: "reg" },
  { img: "school_zone_20", name: "School Speed Limit", m: "20 mph speed limit in school zone during restricted hours", g: "reg" },
  { img: "center_lane_sign", name: "Center Lane Left Turn Only", m: "Center lane is only for left turns from either direction", g: "reg" },
  { img: "stop_here_peds", name: "Stop Here for Pedestrians", m: "Stop at this line for pedestrians in the crosswalk", g: "reg" },
  { img: "yield_peds_sign", name: "State Law: Yield to Pedestrians", m: "State law requires yielding to pedestrians in the crosswalk", g: "reg" },
  { img: "no_left_turn", name: "No Left Turn", m: "Left turns are prohibited", g: "proh" },
  { img: "no_u_turn", name: "No U-Turn", m: "U-turns are prohibited", g: "proh" },
  { img: "no_right_turn", name: "No Right Turn", m: "Right turns are prohibited", g: "proh" },
  { img: "no_bicycles", name: "No Bicycles", m: "Bicycles are not allowed", g: "proh" },
  { img: "roundabout_ahead", name: "Roundabout Ahead", m: "Roundabout (circular intersection) ahead", g: "warn" },
  { img: "road_curves_ahead", name: "Reverse Curve", m: "Road curves ahead — right then left", g: "warn" },
  { img: "winding_road", name: "Winding Road", m: "Winding road (series of curves) ahead", g: "warn" },
  { img: "sharp_right_turn", name: "Sharp Right Turn", m: "Sharp right turn ahead", g: "warn" },
  { img: "downhill_grade", name: "Hill / Downgrade", m: "Steep downhill grade ahead", g: "warn" },
  { img: "t_intersection", name: "T Intersection", m: "Road ends ahead — you must turn left or right", g: "warn" },
  { img: "road_branches", name: "Y Intersection", m: "Road branches (splits) ahead", g: "warn" },
  { img: "two_way_traffic", name: "Two-Way Traffic", m: "Two-way traffic ahead — traffic travels in opposite directions", g: "warn" },
  { img: "one_lane_bridge", name: "One Lane Bridge", m: "One-lane bridge; the vehicle nearest the bridge has the right-of-way", g: "warn" },
  { img: "no_passing_zone", name: "No Passing Zone", m: "No passing zone begins (pennant on the left side of the road)", g: "warn" },
  { img: "bicycle_crossing", name: "Bicycle Crossing", m: "Watch for bicycles crossing or sharing the road", g: "warn" },
  { img: "limited_clearance", name: "Low Clearance", m: "Limited overhead clearance (12 ft 6 in) ahead", g: "warn" },
  { img: "pedestrian_crossing", name: "Pedestrian Crossing", m: "Pedestrian crossing ahead", g: "warn" },
  { img: "slippery_when_wet", name: "Slippery When Wet", m: "Road is slippery when wet — slow down", g: "warn" },
  { img: "railroad_crossing_warning", name: "Railroad Advance Warning", m: "Railroad crossing ahead — slow down and be ready to stop", g: "rr" },
  { img: "crossbuck", name: "Railroad Crossbuck", m: "Highway-railroad grade crossing — yield to trains", g: "rr" },
  { img: "smv_triangle", name: "Slow-Moving Vehicle", m: "Slow-moving vehicle traveling under 25 mph", g: "rr" },
  { img: "worker_ahead", name: "Workers Ahead", m: "Road workers ahead in work zone", g: "work" },
  { img: "flagger_ahead", name: "Flagger Ahead", m: "Flagger ahead directing traffic — follow their signals", g: "work" },
  { img: "road_work_ahead", name: "Road Work Ahead", m: "Road construction zone ahead — slow down", g: "work" },
  { img: "guide_gas", name: "Gas Station", m: "Gas/fuel service available (blue service sign)", g: "guide" },
  { img: "guide_camping", name: "Camping", m: "Camping area (blue service sign)", g: "guide" },
  { img: "guide_forest", name: "National Forest Route", m: "Recreation route — National Forest (brown sign)", g: "guide" },
  { img: "guide_destination", name: "Destination Sign", m: "Directions and distances to cities (green guide sign)", g: "guide" },
  { img: "route_interstate", name: "Interstate Route", m: "Interstate highway route marker", g: "route" },
  { img: "route_us", name: "U.S. Route", m: "U.S. highway route marker", g: "route" },
  { img: "route_state", name: "State Route", m: "Ohio state route marker", g: "route" },
  { img: "route_county", name: "County Route", m: "County road route marker", g: "route" },
  { img: "route_business", name: "Business Loop", m: "Off-interstate business route (loop) marker", g: "route" },
  { img: "light_red", name: "Red Light", m: "Stop and wait behind the line until green", g: "light" },
  { img: "light_yellow", name: "Yellow Light", m: "Light is about to turn red — prepare to stop", g: "light" },
  { img: "light_green", name: "Green Light", m: "Go with caution if the intersection is clear", g: "light" },
  { img: "light_flash_yellow", name: "Flashing Yellow", m: "Slow down and proceed with caution", g: "light" },
  { img: "light_flash_red", name: "Flashing Red", m: "Stop completely, then go when clear (like a stop sign)", g: "light" },
  { img: "light_out", name: "Signal Not Working", m: "Signal out — treat as a four-way stop", g: "light" },
];
// Groups that look alike, so distractors come from the same family first.
const SIGN_FAMILY = { reg: ["reg", "proh"], proh: ["proh", "reg"], warn: ["warn", "rr"], rr: ["rr", "warn"], work: ["work", "warn"], guide: ["guide", "route"], route: ["route", "guide"], light: ["light"] };
// Pairs whose meanings overlap so much that one must never be a "wrong" answer for the other.
const SIGN_CONFLICT = [
  ["railroad_crossing_warning", "crossbuck"],
  ["light_flash_red", "light_out"],
  ["light_flash_red", "light_red"],
  ["stop_here_peds", "yield_peds_sign"],
  ["road_curves_ahead", "winding_road"],
  ["road_curves_ahead", "sharp_right_turn"],
  ["winding_road", "sharp_right_turn"],
  ["worker_ahead", "road_work_ahead"],
  ["flagger_ahead", "road_work_ahead"],
];

/* Shape/colour quick-identification questions with images */
q("shape1", CAT.SIG, ["This eight-sided (octagon) sign always means:", "What does an octagon-shaped sign mean?"],
  "Stop", ["Yield", "Warning ahead", "Railroad crossing"], "The octagon is reserved for STOP signs.", 11, { img: "stop" });
q("shape2", CAT.SIG, "A pennant-shaped (sideways triangle) yellow sign on the left side of the road means:",
  "No passing zone", ["Yield", "School zone", "Merge left"], "The pennant marks the start of a no-passing zone.", 11, { img: "no_passing_zone" });
q("shape3", CAT.SIG, "This sign is used at intersections of one-way roads and on freeway exit ramps. It means:",
  "Do not enter — wrong way", ["Stop ahead", "Road closed for repairs", "One way"], "DO NOT ENTER keeps drivers from going the wrong way.", 11, { img: "do_not_enter" });
q("shape4", CAT.SIG, "At a one-lane bridge, who has the right-of-way?",
  "The vehicle nearest the bridge", ["The larger vehicle", "The vehicle going uphill", "The vehicle on the right"], "The vehicle nearest the bridge has the right-of-way.", 11, { img: "one_lane_bridge" });
q("shape5", CAT.SIG, "This sign tells you:",
  "Vehicles taller than 12 ft 6 in cannot pass under", ["The road narrows to 12 feet", "Speed limit is 12 mph", "Trucks must stop"], "Limited clearance ahead: 12'6\".", 11, { img: "limited_clearance" });
q("shape6", CAT.SIG, "In this crosswalk diagram, where should you stop at a stop sign or red light?",
  "Behind the white stop line", ["In the middle of the crosswalk", "At the curb corner", "Past the crosswalk"],
  "If there's a stop line before the crosswalk, it must be obeyed — stop behind it.", 14, { img: "crosswalk_diagram" });

/* ═════════════════ ADDED: official sample-test topics, Ohio Revised Code rules, BMV non-citizen rules ═════════════════
 * Sources checked Dec 2026: bmv.ohio.gov (sample test, GDL page, non-U.S. citizen page) and codes.ohio.gov (ORC).
 * `src` replaces the manual page in the explanation when the rule comes from somewhere other than the manual.
 */

/* — BMV sample-test style topics — */
q("bmv1", CAT.COND, ["What is the most important way to avoid crashes on icy or snowy roads?", "On snow- or ice-covered roads, the best crash-prevention technique is to:"],
  "Reduce your speed and increase your following distance", ["Add extra weight to the vehicle", "Get off the highway as quickly as possible", "Engage 4-wheel drive and keep normal speed", "Drive in the left lane"],
  "Slower speed and a bigger gap give you time and room to stop on slippery roads. 4-wheel drive helps you go, not stop.", 29);
q("bmv2", CAT.LIC, ["An applicant under what age must have a parent or guardian sign their license application?", "A parent or guardian must co-sign the license application if the applicant is under:"],
  "18", ["16", "20", "21"], "Applicants under 18 need a parent or guardian to present ID and co-sign the application (and the TIPIC application).", 45);
q("bmv3", CAT.SAFE, "Which statement about Ohio child restraints is correct?",
  "Under 4 or under 40 lb need a child seat; ages 4–8 need a booster unless 4'9\" or taller",
  ["Only children riding in the front seat need restraints", "Restraints are only needed when the driver is the child's parent", "Only children under 6 need restraints if there are no air bags"],
  "Under 4 OR under 40 lb: child safety seat. Under 8 and under 4'9\": booster. Ages 8–15: seat belt.", 27, { src: "Ohio Driver Manual p. 27 · ORC 4511.81" });
q("bmv4", CAT.ALC, ["What is the only thing that helps a person overcome the effects of alcohol?", "After drinking, what actually sobers a person up?"],
  "Time", ["Hot coffee", "Fresh air", "A cold shower", "Tomato juice and lime"],
  "Only time lets the body remove alcohol. Coffee, fresh air or showers do not lower your BAC.", 24);
q("bmv5", CAT.ROW, ["At a stop sign with NO stop line and NO crosswalk, where must you stop?", "If an intersection has no stop line or crosswalk marked, you stop:"],
  "At the point nearest the cross road where you can see approaching traffic, before entering", ["You don't need to stop", "Only slow down to check for traffic", "200 feet before the intersection", "In the middle of the intersection"],
  "Stop at the stop line; if none, before the crosswalk; if none, at the point nearest the intersecting roadway where you can see approaching traffic.", 15, { src: "ORC 4511.43" });
q("bmv6", CAT.LANE, "On a four-lane DIVIDED highway, a school bus is stopped across the median unloading children. Which vehicles must stop?",
  "Only vehicles behind the bus going the same direction", ["All vehicles from both directions", "No one unless children are in view", "Everyone, but they may pass after the bus driver honks"],
  "On roads with four or more lanes, only traffic moving the same direction as the bus must stop.", 22, { img: "school_bus_diagram" });
q("bmv7", CAT.ROW, ["Two vehicles reach an intersection with no signs or signals at the same time. Who has the right-of-way?", "At an uncontrolled intersection, if you arrive at the same time as another car, who goes first?"],
  "The vehicle on the right", ["The vehicle on the left", "The driver who honks first", "The faster vehicle", "The larger vehicle"],
  "When two drivers arrive at the same time, yield to the driver on your right.", 10);

/* — Ohio Revised Code rules commonly tested — */
q("orc1", CAT.SHARE, ["How close may you follow a fire truck or other emergency vehicle that is responding to an alarm?", "When following an emergency vehicle answering a call, stay at least:"],
  "No closer than 500 feet", ["100 feet", "200 feet", "50 feet", "1,000 feet"],
  "Ohio law: don't follow an emergency or public safety vehicle responding to an alarm closer than 500 feet.", 38, { src: "ORC 4511.72" });
q("orc2", CAT.SHARE, "A fire truck has stopped to answer a fire alarm. You may NOT:",
  "Drive into or park within the block where it stopped (unless directed)", ["Drive on the next street", "Turn around safely away from the scene", "Stop for pedestrians"],
  "You may not drive into or park within the block where fire apparatus has stopped for an alarm, unless a police officer or firefighter directs you.", 38, { src: "ORC 4511.72" });
q("orc3", CAT.SHARE, "You come to a fire hose lying across the street with no protection. You should:",
  "Not drive over it unless the fire official in charge allows it", ["Drive over it slowly", "Drive over it quickly", "Honk and drive over it"],
  "You may not drive over an unprotected fire department hose without the consent of the fire official in command.", 38, { src: "ORC 4511.73" });
q("orc4", CAT.PARK, ["Before leaving your vehicle unattended, Ohio law requires you to:", "Leaving a parked car alone on a street, you must:"],
  "Stop the engine, lock the ignition, remove the key and set the parking brake", ["Only turn on the hazard lights", "Only lock the doors", "Leave the engine running if you'll be quick"],
  "Stop the engine, lock the ignition, remove the key, and set the parking brake. On a grade, also turn the front wheels to the curb or side of the road.", 23, { src: "ORC 4511.661" });
q("orc5", CAT.LANE, ["You may NOT drive on the left side of the road within how many feet of an intersection or railroad crossing?", "Driving left of center is prohibited within ___ of an intersection or railroad grade crossing."],
  "100 feet", ["50 feet", "200 feet", "500 feet", "25 feet"],
  "No driving on the left side within 100 feet of (or through) an intersection or railroad crossing, or within 100 feet of a bridge, viaduct or tunnel when your view is blocked.", 20, { src: "ORC 4511.30" });
q("orc6", CAT.LANE, "When another vehicle is overtaking you to pass, the law says you must NOT:",
  "Increase your speed until it has passed", ["Stay in your lane", "Keep a steady speed", "Move slightly right if needed"],
  "An overtaken driver must give way and must not speed up until the pass is complete.", 20, { src: "ORC 4511.27" });
q("orc7", CAT.LANE, ["Backing up on a freeway is:", "You missed your exit on the interstate. Backing up on the shoulder is:"],
  "Illegal, except in a rest area, for official work, or in an emergency", ["Legal on the shoulder", "Legal if you use hazard lights", "Legal at night only"],
  "No backing on a freeway except in a rest area, for official duties, or because of a crash or breakdown emergency. Take the next exit instead.", 19, { src: "ORC 4511.38" });
q("orc8", CAT.ROW, ["A driver extends their LEFT arm straight out the window. This means:", "Hand signal: left arm and hand extended straight out (horizontal) means:"],
  "Left turn", ["Right turn", "Stop or slow down", "Go ahead and pass"], "Drivers give hand signals from the left side: straight out = left; up = right; down = stop/slow.", 35, { src: "ORC 4511.40", img: "hand_left" });
q("orc9", CAT.ROW, ["A driver's left arm is bent UPWARD out the window. This signal means:", "Which hand signal means a RIGHT turn?"],
  "Right turn (left arm bent upward)", ["Left turn", "Stop or slow down", "Pull over"], "Left arm extended upward = right turn.", 35, { src: "ORC 4511.40", img: "hand_right_left_arm" });
q("orc10", CAT.ROW, ["A driver's left arm points DOWNWARD out the window. This means:", "Which hand signal means you're stopping or slowing?"],
  "Stopping or slowing down", ["Left turn", "Right turn", "Pass me"], "Left arm extended downward = stop or decrease speed.", 35, { src: "ORC 4511.40", img: "hand_stop" });
q("orc11", CAT.ROW, ["A U-turn is NOT allowed on a curve or near the top of a hill if other drivers can't see you within:", "U-turns are prohibited on curves or hill crests when your vehicle can't be seen from:"],
  "500 feet", ["100 feet", "200 feet", "1,000 feet"], "No U-turn on a curve or near a crest if approaching drivers from either direction can't see you within 500 feet.", 20, { src: "ORC 4511.37" });
q("orc12", CAT.SAFE, "Before opening your car door on the traffic side, you must:",
  "Wait until it is reasonably safe and won't interfere with traffic", ["Open it slowly at any time", "Honk first", "Turn on your hazard lights and open it"],
  "Don't open a door on the traffic side until it's safe; don't leave it open longer than needed. Check mirrors for bicyclists.", 35, { src: "ORC 4511.70" });
q("orc13", CAT.ROW, "You may drive a car on a sidewalk:",
  "Only to cross it at a driveway", ["To get around a stopped vehicle", "When traffic is heavy", "To park briefly"], "Vehicles may not be driven on a sidewalk except on a permanent or authorized temporary driveway.", 15, { src: "ORC 4511.711" });
q("orc14", CAT.DIST, "Wearing earphones or earplugs in BOTH ears while driving is:",
  "Illegal (except hearing aids and some workers)", ["Legal if the volume is low", "Legal on highways", "Legal for drivers over 21"], "No driving while wearing earphones over, or earplugs in, both ears.", 7, { src: "ORC 4511.84" });
q("orc15", CAT.PARK, "How far must you park from the driveway entrance of a fire station (same side of the street)?",
  "20 feet", ["10 feet", "50 feet", "75 feet"], "Within 20 feet of a fire station driveway on the same side; within 75 feet on the opposite side when posted.", 23, { src: "ORC 4511.68(A)(10)" });
q("orc16", CAT.PARK, ["Which is a place you may NEVER park in Ohio?", "Parking is prohibited:"],
  "On a bridge or in a highway tunnel", ["In a marked parking space", "On a residential street with no signs", "In a parking lot"],
  "No parking on a bridge, elevated structure or tunnel, in an intersection, on a crosswalk, in a bike lane, on a freeway roadway, and more.", 23, { src: "ORC 4511.68" });
q("orc17", CAT.PARK, "Parking in a marked bicycle lane is:",
  "Prohibited", ["Allowed for 5 minutes", "Allowed at night", "Allowed with hazard lights on"], "Ohio law lists bicycle lanes among places where you may not stop, stand or park.", 23, { src: "ORC 4511.68" });
q("orc18", CAT.LANE, "Illegally passing a stopped school bus in Ohio can result in:",
  "A fine up to $500 and a possible license suspension", ["A warning only", "A $25 fine", "No penalty if no children were hurt"],
  "Fine up to $500 and the court may suspend your license. Bus drivers may report your plate to police.", 22, { src: "ORC 4511.75" });
q("orc19", CAT.LANE, "If you drive slower than the normal speed of traffic on a multi-lane road, you should:",
  "Stay in the right-hand lane so faster vehicles can pass", ["Use the left lane", "Use the center turn lane", "Drive on the shoulder"],
  "Slower vehicles keep to the right-hand lane (or as close to the right as practical) to allow safe passing.", 18, { src: "ORC 4511.25" });
q("orc20", CAT.DIST, "For drivers under 18 (permit or probationary license), using a wireless device while driving is allowed only:",
  "In an emergency, while parked out of a traffic lane, or for hands-free navigation", ["For short texts", "At red lights", "For music apps"],
  "Under-18 drivers may not use a device in any manner, except emergencies, when stopped outside a travel lane, or hands-free navigation.", 8, { src: "ORC 4511.205" });
q("orc21", CAT.SPD, "Ohio's 'assured clear distance ahead' law means you must be able to:",
  "Stop within the distance you can clearly see in front of you", ["Keep exactly 100 feet from the car ahead", "Drive at the posted limit in any weather", "Pass any car you can see"],
  "You may not drive faster than allows you to stop within the assured clear distance ahead — even below the speed limit.", 9, { src: "ORC 4511.21(A)" });

/* — F-1 / non-U.S. citizen rules from the BMV non-citizen page — */
q("f1_15", CAT.F1, ["As an F-1 student, your Ohio license will be a limited-term Non-Renewable/Non-Transferable license. When does it expire?", "A limited-term (Non-Renewable/Non-Transferable) Ohio license expires:"],
  "On the same date as your USCIS immigration document", ["After 4 years, always", "After 8 years, always", "On your 21st birthday", "After the federal grace period ends"],
  "It carries the same expiration date as the document issued by USCIS — federal grace periods do NOT extend it.", 50, { src: "BMV: Non-U.S. Citizens page" });
q("f1_16", CAT.F1, "Which is TRUE about a limited-term Non-Renewable/Non-Transferable Ohio license?",
  "You can drive in Ohio and other states, but it can't be renewed in Ohio or transferred to another state",
  ["It is only valid inside Ohio", "It renews automatically online", "It can be transferred to any state", "It is valid for 8 years regardless of your visa"],
  "It allows driving in Ohio and other states but cannot be renewed in Ohio or transferred; you re-apply with current USCIS documents.", 50, { src: "BMV: Non-U.S. Citizens page" });
q("f1_17", CAT.F1, ["Before issuing a TIPIC or license to a non-U.S. citizen, the BMV verifies immigration status using:", "Which federal system does the Ohio BMV use to verify legal presence?"],
  "USCIS SAVE verification", ["Your university's student portal", "The FBI database only", "Your bank statement", "Your employer"],
  "Ohio and federal law require the BMV to verify immigration status through the USCIS SAVE system before issuing a TIPIC, license or ID.", 46, { src: "BMV: Non-U.S. Citizens page" });
q("f1_18", CAT.F1, "Which documents would an F-1 student typically use to prove legal presence at the BMV?",
  "Passport, visa, I-94 and I-20", ["Only a university ID card", "Only a lease agreement", "A foreign driver's license only", "A bank card and phone bill"],
  "School-based status examples listed by the BMV: passport, visa, I-94, and I-20 (or DS-2019). You also need proof of Ohio residency.", 46, { src: "BMV: Non-U.S. Citizens page" });
q("f1_19", CAT.F1, "If SAVE cannot verify your immigration status, what happens?",
  "No TIPIC, license or ID is issued and a denial letter is mailed", ["You get a license anyway", "You get a 30-day temporary license", "You can drive with your passport"],
  "If USCIS does not verify status, no credential is issued and the BMV mails a denial letter.", 46, { src: "BMV: Non-U.S. Citizens page" });
q("f1_20", CAT.F1, "The name printed on a non-citizen's Ohio license will match:",
  "The name on the USCIS immigration documents", ["The name on the university ID", "Any nickname you choose", "The name on your foreign license"],
  "The BMV uses the name on your USCIS documents.", 46, { src: "BMV: Non-U.S. Citizens page" });
q("f1_21", CAT.F1, "Effective 6/30/2025, what must a limited-term (Non-Renewable/Non-Transferable) TIPIC holder bring to the driving test?",
  "A completed Fifty-Hour Affidavit (form BMV 5791)", ["Their I-20 only", "A crash report", "Nothing extra"],
  "The BMV says limited-term TIPIC holders must check the Ohio Traffic Safety Office driver-training requirements and bring the BMV 5791 Fifty-Hour Affidavit to the driving test.", 45, { src: "BMV: First-time license (GDL) page" });
q("f1_22", CAT.F1, "If you take the knowledge test in a language other than English, the BMV still requires that you:",
  "Can understand directions and read traffic signs printed in English", ["Bring a translator to the road test", "Pass an English essay", "Nothing else"],
  "Customers must be able to understand directions and read traffic signs printed in English.", 1, { src: "BMV: First-time license (GDL) page" });
q("f1_23", CAT.F1, "As a TIPIC holder who also has a foreign license, you may practice driving in Ohio:",
  "Only with a licensed driver age 21 or older beside you", ["Alone, because you're licensed abroad", "Alone during daylight", "With any passenger"],
  "With a TIPIC you must follow TIPIC rules: practice only with a licensed driver 21 or older.", 2, { src: "Ohio Driver Manual p. 2 · BMV GDL page" });
