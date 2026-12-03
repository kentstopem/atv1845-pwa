/* ---------- Spielplan-Daten (Stand spielplan.json, 03.12.2026) ---------- */
const GAMES = [{"bereich":"Jugend","art":"Halle","liga":"Meister wU14","date":"2026-12-05","time":"10:00","home":"ATV Leipzig","away":"TSV Leuna","venue":"Sporthalle Gymnasium Dresden Cotta","isHome":false,"tourn":false,"prov":false,"teams":["wU14"],"team":"wU14"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU14","date":"2026-12-05","time":"10:00","home":"Erfurter HC","away":"ATV Leipzig I","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["mU14 I"],"team":"mU14 I"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU14","date":"2026-12-05","time":"10:40","home":"ATV Leipzig II","away":"HCLG Leipzig e.V","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["mU14 II"],"team":"mU14 II"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU14","date":"2026-12-05","time":"11:20","home":"ATV Leipzig I","away":"Cöthener HC 02","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["mU14 I"],"team":"mU14 I"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU14","date":"2026-12-05","time":"12:00","home":"Erfurter HC","away":"ATV Leipzig II","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["mU14 II"],"team":"mU14 II"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU14","date":"2026-12-05","time":"12:10","home":"Tresenwalder HC","away":"ATV Leipzig","venue":"Sporthalle Gymnasium Dresden Cotta","isHome":false,"tourn":false,"prov":false,"teams":["wU14"],"team":"wU14"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU18","date":"2026-12-05","time":"13:20","home":"ATV Leipzig","away":"Cöthener HC 02","venue":"Sportpark Tresenwald","isHome":false,"tourn":false,"prov":false,"teams":["mU18"],"team":"mU18"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Damen Ost","date":"2026-12-05","time":"14:00","home":"ATV Leipzig","away":"Osternienburger HC","venue":"Sporthalle am Rabet","isHome":true,"tourn":false,"prov":false,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU18","date":"2026-12-05","time":"14:10","home":"Tresenwalder HC","away":"ATV Leipzig","venue":"Sportpark Tresenwald","isHome":false,"tourn":false,"prov":false,"teams":["mU18"],"team":"mU18"},{"bereich":"Erwachsene","art":"Halle","liga":"Oberliga Damen","date":"2026-12-05","time":"14:30","home":"ATV Leipzig II","away":"HC Niesky 1920","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["2. Damen"],"team":"2. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Herren Ost","date":"2026-12-05","time":"16:00","home":"ATV Leipzig","away":"Mariendorfer HC","venue":"Sporthalle am Rabet","isHome":true,"tourn":false,"prov":false,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Erwachsene","art":"Halle","liga":"1. Verbandsliga Herren","date":"2026-12-06","time":"10:00","home":"Post SV Chemnitz","away":"ATV Leipzig II","venue":"GTH Marianne Brandt Schule","isHome":false,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU16","date":"2026-12-06","time":"10:00","home":"SG Erfurt / Jena","away":"ATV Leipzig","venue":"Sportpark Tresenwald","isHome":false,"tourn":false,"prov":false,"teams":["wU16"],"team":"wU16"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU16","date":"2026-12-06","time":"11:20","home":"ATV Leipzig","away":"Tresenwalder HC","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["mU16"],"team":"mU16"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Herren Ost","date":"2026-12-06","time":"12:00","home":"ATV Leipzig","away":"Cöthener HC","venue":"Sporthalle am Rabet","isHome":true,"tourn":false,"prov":false,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU16","date":"2026-12-06","time":"12:40","home":"SG Jena / Leuna","away":"ATV Leipzig","venue":"Sportpark Tresenwald","isHome":false,"tourn":false,"prov":false,"teams":["wU16"],"team":"wU16"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU16","date":"2026-12-06","time":"13:20","home":"HCLG Leipzig e.V","away":"ATV Leipzig","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["mU16"],"team":"mU16"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Damen Ost","date":"2026-12-06","time":"14:00","home":"ATV Leipzig","away":"SSC Jena","venue":"Sporthalle am Rabet","isHome":true,"tourn":false,"prov":false,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU16","date":"2026-12-06","time":"14:40","home":"Osternienburger HC","away":"ATV Leipzig","venue":"Sportpark Tresenwald","isHome":false,"tourn":false,"prov":false,"teams":["wU16"],"team":"wU16"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Herren Ost","date":"2026-12-12","time":"14:00","home":"Berliner SC","away":"ATV Leipzig","venue":"Werner-Ruhemann-Sporthalle","isHome":false,"tourn":false,"prov":false,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Damen Ost","date":"2026-12-12","time":"16:00","home":"SV Motor Meerane","away":"ATV Leipzig","venue":"Karl-Heinz-Freiberger Halle","isHome":false,"tourn":false,"prov":false,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"Verbandsliga Damen","date":"2026-12-13","time":"10:00","home":"Osternienburger HC II","away":"ATV Leipzig III","venue":"Ernst-Messinger-Sporthalle","isHome":false,"tourn":false,"prov":false,"teams":["3. Damen"],"team":"3. Damen"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2026-12-13","time":"10:00","home":"Tresenwalder HC I","away":"ATV Leipzig I","venue":"Walter-Gropius-Halle","isHome":false,"tourn":false,"prov":false,"teams":["wU12 I"],"team":"wU12 I"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2026-12-13","time":"10:35","home":"ATV Leipzig 2","away":"HCLG Leipzig e.V.","venue":"Walter-Gropius-Halle","isHome":false,"tourn":false,"prov":false,"teams":["wU12 II"],"team":"wU12 II"},{"bereich":"Jugend","art":"Halle","liga":"Pokal mU12","date":"2026-12-13","time":"10:35","home":"ATV Leipzig III","away":"Tresenwalder HC II","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":true,"prov":false,"teams":["mU12 III"],"team":"mU12 III"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2026-12-13","time":"11:10","home":"ATV Leipzig I","away":"Erfurter HC","venue":"Walter-Gropius-Halle","isHome":false,"tourn":false,"prov":false,"teams":["wU12 I"],"team":"wU12 I"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2026-12-13","time":"11:45","home":"ATV Leipzig 2","away":"Tresenwalder HC I","venue":"Walter-Gropius-Schule","isHome":false,"tourn":false,"prov":false,"teams":["wU12 II"],"team":"wU12 II"},{"bereich":"Jugend","art":"Halle","liga":"Pokal mU12","date":"2026-12-13","time":"11:45","home":"Post SV Chemnitz II","away":"ATV Leipzig III","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":true,"prov":false,"teams":["mU12 III"],"team":"mU12 III"},{"bereich":"Erwachsene","art":"Halle","liga":"Oberliga Damen","date":"2026-12-13","time":"12:00","home":"TSV Leuna","away":"ATV Leipzig II","venue":"Sporthalle Leuna","isHome":false,"tourn":false,"prov":false,"teams":["2. Damen"],"team":"2. Damen"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2026-12-13","time":"12:20","home":"HCLG Leipzig e.V.","away":"ATV Leipzig I","venue":"Walter-Gropius-Halle","isHome":false,"tourn":false,"prov":false,"teams":["wU12 I"],"team":"wU12 I"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU14","date":"2026-12-19","time":"10:40","home":"ATV Leipzig","away":"ESV Dresden","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["wU14"],"team":"wU14"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU14","date":"2026-12-19","time":"11:00","home":"ATV Leipzig I","away":"HCLG Leipzig e.V","venue":"Hahnemann-Schule (Halle)","isHome":false,"tourn":false,"prov":false,"teams":["mU14 I"],"team":"mU14 I"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU14","date":"2026-12-19","time":"11:30","home":"TSV Leuna","away":"ATV Leipzig","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["wU14"],"team":"wU14"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU14","date":"2026-12-19","time":"12:20","home":"ATV Leipzig II","away":"ATV Leipzig I","venue":"Hahnemann-Schule (Halle)","isHome":false,"tourn":false,"prov":false,"teams":["mU14 II","mU14 I"],"team":"mU14 II"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU14","date":"2026-12-19","time":"13:40","home":"Cöthener HC 02","away":"ATV Leipzig II","venue":"Hahnemann-Schule (Halle)","isHome":false,"tourn":false,"prov":false,"teams":["mU14 II"],"team":"mU14 II"},{"bereich":"Erwachsene","art":"Halle","liga":"1. Verbandsliga Herren","date":"2026-12-19","time":"14:30","home":"ATV Leipzig II","away":"ESV Dresden 2","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Erwachsene","art":"Halle","liga":"Oberliga Damen","date":"2026-12-19","time":"16:00","home":"ESV Dresden","away":"ATV Leipzig II","venue":"Sporthalle Gymnasium Dresden Cotta","isHome":false,"tourn":false,"prov":false,"teams":["2. Damen"],"team":"2. Damen"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU16","date":"2026-12-20","time":"10:00","home":"Tresenwalder HC","away":"ATV Leipzig","venue":"Ernst-Messinger-Sporthalle","isHome":false,"tourn":false,"prov":false,"teams":["wU16"],"team":"wU16"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU12","date":"2026-12-20","time":"10:35","home":"ATV Leipzig II","away":"ATV Leipzig I","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["mU12 II","mU12 I"],"team":"mU12 II"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU16","date":"2026-12-20","time":"11:20","home":"ATV Leipzig","away":"Leipziger SC weibliche U16","venue":"Ernst-Messinger-Sporthalle","isHome":false,"tourn":false,"prov":false,"teams":["wU16"],"team":"wU16"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU12","date":"2026-12-20","time":"11:20","home":"HCLG Leipzig","away":"ATV Leipzig II","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["mU12 II"],"team":"mU12 II"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU12","date":"2026-12-20","time":"11:55","home":"ATV Leipzig I","away":"Tresenwalder HC I","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["mU12 I"],"team":"mU12 I"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Damen Ost","date":"2026-12-20","time":"12:00","home":"ATV Leipzig","away":"Potsdamer SU","venue":"Sporthalle am Rabet","isHome":true,"tourn":false,"prov":false,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"Verbandsliga Damen","date":"2026-12-20","time":"14:00","home":"ATV Leipzig III","away":"ESV Dresden II","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["3. Damen"],"team":"3. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Herren Ost","date":"2026-12-20","time":"14:00","home":"ATV Leipzig","away":"SG Rotation Prenzlauer Berg","venue":"Sporthalle am Rabet","isHome":true,"tourn":false,"prov":false,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU14","date":"2027-01-09","time":"13:00","home":"HCLG Leipzig e.V","away":"ATV Leipzig I","venue":"Sporthalle 65. Mittelschule (Mockau)","isHome":true,"tourn":false,"prov":false,"teams":["mU14 I"],"team":"mU14 I"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Herren Ost","date":"2027-01-09","time":"14:00","home":"ATV Leipzig","away":"Osternienburger HC","venue":"Sporthalle am Rabet","isHome":true,"tourn":false,"prov":false,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU14","date":"2027-01-09","time":"14:20","home":"ATV Leipzig I","away":"ATV Leipzig II","venue":"Sporthalle 65. Mittelschule (Mockau)","isHome":true,"tourn":false,"prov":false,"teams":["mU14 I","mU14 II"],"team":"mU14 I"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU14","date":"2027-01-09","time":"15:40","home":"ATV Leipzig II","away":"Cöthener HC 02","venue":"Sporthalle 65. Mittelschule (Mockau)","isHome":true,"tourn":false,"prov":false,"teams":["mU14 II"],"team":"mU14 II"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Damen Ost","date":"2027-01-09","time":"16:00","home":"ATV Leipzig","away":"SC Charlottenburg","venue":"Sporthalle am Rabet","isHome":true,"tourn":false,"prov":false,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"Oberliga Damen","date":"2027-01-10","time":"10:00","home":"Freiberger HTC","away":"ATV Leipzig II","venue":"Heubner-Sporthalle","isHome":false,"tourn":false,"prov":false,"teams":["2. Damen"],"team":"2. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"1. Verbandsliga Herren","date":"2027-01-10","time":"10:00","home":"Leipziger SC 1. Herren","away":"ATV Leipzig II","venue":"Sporthalle 65. Mittelschule (Mockau)","isHome":true,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2027-01-10","time":"10:00","home":"ATV Leipzig I","away":"ATV Leipzig 2","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["wU12 I","wU12 II"],"team":"wU12 I"},{"bereich":"Jugend","art":"Halle","liga":"Pokal mU12","date":"2027-01-10","time":"10:40","home":"ESV Dresden II","away":"ATV Leipzig III","venue":"GTH Marianne Brandt Schule","isHome":false,"tourn":true,"prov":false,"teams":["mU12 III"],"team":"mU12 III"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2027-01-10","time":"10:45","home":"ATV Leipzig I","away":"HCLG Leipzig e.V.","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["wU12 I"],"team":"wU12 I"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2027-01-10","time":"11:20","home":"ATV Leipzig 2","away":"Erfurter HC","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["wU12 II"],"team":"wU12 II"},{"bereich":"Jugend","art":"Halle","liga":"Pokal mU12","date":"2027-01-10","time":"11:50","home":"ATV Leipzig III","away":"MSV Börde 1949","venue":"GTH Marianne Brandt Schule","isHome":false,"tourn":true,"prov":false,"teams":["mU12 III"],"team":"mU12 III"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2027-01-10","time":"12:05","home":"HCLG Leipzig e.V.","away":"ATV Leipzig 2","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["wU12 II"],"team":"wU12 II"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU16","date":"2027-01-10","time":"12:30","home":"Erfurter HC I","away":"ATV Leipzig","venue":"Walter-Gropius-Halle","isHome":false,"tourn":false,"prov":false,"teams":["mU16"],"team":"mU16"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2027-01-10","time":"12:40","home":"Erfurter HC","away":"ATV Leipzig I","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["wU12 I"],"team":"wU12 I"},{"bereich":"Erwachsene","art":"Halle","liga":"Verbandsliga Damen","date":"2027-01-10","time":"13:30","home":"Cöthener HC 02","away":"ATV Leipzig III","venue":"Hahnemann-Schule (Halle)","isHome":false,"tourn":false,"prov":false,"teams":["3. Damen"],"team":"3. Damen"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU16","date":"2027-01-10","time":"14:30","home":"ATV Leipzig","away":"ESV Dresden","venue":"Walter-Gropius-Halle","isHome":false,"tourn":false,"prov":false,"teams":["mU16"],"team":"mU16"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Herren Ost","date":"2027-01-16","time":"12:00","home":"Mariendorfer HC","away":"ATV Leipzig","venue":"Ulrich-von-Hutten-Schule","isHome":false,"tourn":false,"prov":false,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU18","date":"2027-01-16","time":"12:00","home":"Tresenwalder HC","away":"ATV Leipzig","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["mU18"],"team":"mU18"},{"bereich":"Jugend","art":"Halle","liga":"Meister mU18","date":"2027-01-16","time":"13:40","home":"ATV Leipzig","away":"Cöthener HC 02","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["mU18"],"team":"mU18"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Damen Ost","date":"2027-01-16","time":"16:00","home":"Osternienburger HC","away":"ATV Leipzig","venue":"Ernst-Messinger-Sporthalle","isHome":false,"tourn":false,"prov":false,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Jugend","art":"Halle","liga":"Pokal mU12","date":"2027-01-17","time":"01:00","home":"ATV Leipzig III","away":"Erfurter HC","venue":"Sporthalle Sudenburg","isHome":false,"tourn":true,"prov":false,"teams":["mU12 III"],"team":"mU12 III"},{"bereich":"Jugend","art":"Halle","liga":"Pokal mU12","date":"2027-01-17","time":"03:00","home":"Tresenwalder HC II","away":"ATV Leipzig III","venue":"Sporthalle Sudenburg","isHome":false,"tourn":true,"prov":false,"teams":["mU12 III"],"team":"mU12 III"},{"bereich":"Erwachsene","art":"Halle","liga":"1. Verbandsliga Herren","date":"2027-01-17","time":"10:30","home":"SSC Jena","away":"ATV Leipzig II","venue":"SBSZ Jena-Göschwitz (Berufsschule)","isHome":false,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Erwachsene","art":"Halle","liga":"Oberliga Damen","date":"2027-01-17","time":"11:00","home":"ATV Leipzig II","away":"HCLG Leipzig e.V.","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["2. Damen"],"team":"2. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"Verbandsliga Damen","date":"2027-01-17","time":"14:30","home":"SSC Jena II","away":"ATV Leipzig III","venue":"SBSZ Jena-Göschwitz (Berufsschule)","isHome":false,"tourn":false,"prov":false,"teams":["3. Damen"],"team":"3. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Damen Ost","date":"2027-01-23","time":"10:00","home":"SSC Jena","away":"ATV Leipzig","venue":"SBSZ Jena-Göschwitz (Berufsschule)","isHome":false,"tourn":false,"prov":false,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Jugend","art":"Halle","liga":"Pokal mU12","date":"2027-01-24","time":"10:35","home":"ATV Leipzig III","away":"ESV Dresden II","venue":"Sportpark Tresenwald","isHome":false,"tourn":true,"prov":false,"teams":["mU12 III"],"team":"mU12 III"},{"bereich":"Jugend","art":"Halle","liga":"Pokal mU12","date":"2027-01-24","time":"12:20","home":"MSV Börde 1949","away":"ATV Leipzig III","venue":"Sportpark Tresenwald","isHome":false,"tourn":true,"prov":false,"teams":["mU12 III"],"team":"mU12 III"},{"bereich":"Erwachsene","art":"Halle","liga":"Verbandsliga Damen","date":"2027-01-24","time":"13:00","home":"ATV Leipzig III","away":"Leipziger SC Damen","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["3. Damen"],"team":"3. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"Oberliga Damen","date":"2027-01-24","time":"15:00","home":"HC Niesky 1920","away":"ATV Leipzig II","venue":"Sporthalle Friedrich-Schleiermacher-Gymnasium","isHome":false,"tourn":false,"prov":false,"teams":["2. Damen"],"team":"2. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Herren Ost","date":"2027-01-24","time":"15:00","home":"Cöthener HC","away":"ATV Leipzig","venue":"Hahnemann-Schule (Halle)","isHome":false,"tourn":false,"prov":false,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Erwachsene","art":"Halle","liga":"1. Verbandsliga Herren","date":"2027-01-24","time":"","home":"ATV Leipzig II","away":"Freiberger HTC","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Erwachsene","art":"Halle","liga":"1. Verbandsliga Herren","date":"2027-01-30","time":"11:00","home":"ATV Leipzig II","away":"SSC Jena","venue":"GS Johannes Hegenbarth","isHome":true,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2027-01-31","time":"10:00","home":"ATV Leipzig I","away":"Tresenwalder HC I","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["wU12 I"],"team":"wU12 I"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2027-01-31","time":"10:35","home":"Erfurter HC","away":"ATV Leipzig 2","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["wU12 II"],"team":"wU12 II"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2027-01-31","time":"11:45","home":"ATV Leipzig 2","away":"ATV Leipzig I","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["wU12 II","wU12 I"],"team":"wU12 II"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Damen Ost","date":"2027-01-31","time":"12:00","home":"ATV Leipzig","away":"SV Motor Meerane","venue":"Sporthalle am Rabet","isHome":true,"tourn":false,"prov":false,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Jugend","art":"Halle","liga":"Meister wU12","date":"2027-01-31","time":"12:55","home":"Tresenwalder HC I","away":"ATV Leipzig 2","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["wU12 II"],"team":"wU12 II"},{"bereich":"Erwachsene","art":"Halle","liga":"2. Bundesliga Herren Ost","date":"2027-01-31","time":"14:00","home":"ATV Leipzig","away":"Berliner SC","venue":"Sporthalle am Rabet","isHome":true,"tourn":false,"prov":false,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Erwachsene","art":"Halle","liga":"Verbandsliga Damen","date":"2027-01-31","time":"14:30","home":"ATV Leipzig III","away":"Tresenwalder HC II","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["3. Damen"],"team":"3. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"1. Verbandsliga Herren","date":"2027-02-06","time":"17:00","home":"HV Wurzen","away":"ATV Leipzig II","venue":"Stadtsporthalle Wurzen","isHome":false,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Erwachsene","art":"Halle","liga":"1. Verbandsliga Herren","date":"2027-02-14","time":"11:00","home":"ATV Leipzig II","away":"Post SV Chemnitz","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Erwachsene","art":"Halle","liga":"Verbandsliga Damen","date":"2027-02-14","time":"13:00","home":"ATV Leipzig III","away":"Osternienburger HC II","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["3. Damen"],"team":"3. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"Verbandsliga Damen","date":"2027-02-21","time":"14:00","home":"ESV Dresden II","away":"ATV Leipzig III","venue":"Sporthalle Gymnasium Dresden Cotta","isHome":false,"tourn":false,"prov":false,"teams":["3. Damen"],"team":"3. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"1. Verbandsliga Herren","date":"2027-02-21","time":"16:00","home":"ESV Dresden 2","away":"ATV Leipzig II","venue":"Sporthalle Gymnasium Dresden Cotta","isHome":false,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Erwachsene","art":"Halle","liga":"Oberliga Damen","date":"2027-02-28","time":"14:00","home":"ATV Leipzig II","away":"TSV Leuna","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["2. Damen"],"team":"2. Damen"},{"bereich":"Erwachsene","art":"Halle","liga":"Verbandsliga Damen","date":"2027-02-28","time":"16:00","home":"ATV Leipzig III","away":"Cöthener HC 02","venue":"Sporthalle Liebertwolkwitz","isHome":true,"tourn":false,"prov":false,"teams":["3. Damen"],"team":"3. Damen"},{"bereich":"Jugend","art":"Halle","liga":"Pokal mU12","date":"2027-03-07","time":"11:10","home":"ATV Leipzig III","away":"Post SV Chemnitz II","venue":"Walter-Gropius-Halle","isHome":false,"tourn":true,"prov":false,"teams":["mU12 III"],"team":"mU12 III"},{"bereich":"Jugend","art":"Halle","liga":"Pokal mU12","date":"2027-03-07","time":"12:20","home":"Erfurter HC","away":"ATV Leipzig III","venue":"Walter-Gropius-Halle","isHome":false,"tourn":true,"prov":false,"teams":["mU12 III"],"team":"mU12 III"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Damen Ost","date":"2027-04-18","time":"","home":"ATV Leipzig","away":"Steglitzer TK","venue":"Gerhard-Langner-Weg 1","isHome":true,"tourn":false,"prov":false,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Damen Ost","date":"2027-04-25","time":"","home":"Steglitzer TK","away":"ATV Leipzig","venue":"noch offen","isHome":false,"tourn":false,"prov":true,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Herren Ost","date":"2027-04-25","time":"","home":"Cöthener HC 02","away":"ATV Leipzig","venue":"noch offen","isHome":false,"tourn":false,"prov":true,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Damen Ost","date":"2027-05-02","time":"","home":"ATV Leipzig","away":"SC Charlottenburg","venue":"noch offen","isHome":true,"tourn":false,"prov":true,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Herren Ost","date":"2027-05-02","time":"","home":"ATV Leipzig","away":"Berliner SC","venue":"noch offen","isHome":true,"tourn":false,"prov":true,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Damen-Verbandsliga","date":"2027-05-09","time":"","home":"ESV Dresden","away":"ATV Leipzig II","venue":"ESV Dresden","isHome":false,"tourn":false,"prov":false,"teams":["2. Damen"],"team":"2. Damen"},{"bereich":"Erwachsene","art":"Feld","liga":"Oberliga Herren","date":"2027-05-09","time":"","home":"ATV Leipzig II","away":"Post SV Chemnitz","venue":"Gerhard-Langner-Weg 1","isHome":true,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Oberliga Herren","date":"2027-05-16","time":"","home":"ESV Dresden I","away":"ATV Leipzig II","venue":"ESV Dresden","isHome":false,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Damen-Verbandsliga","date":"2027-05-23","time":"","home":"ATV Leipzig II","away":"Leipziger SC Damen","venue":"Gerhard-Langner-Weg 1","isHome":true,"tourn":false,"prov":false,"teams":["2. Damen"],"team":"2. Damen"},{"bereich":"Erwachsene","art":"Feld","liga":"Oberliga Herren","date":"2027-05-23","time":"","home":"ATV Leipzig II","away":"SSC Jena","venue":"Gerhard-Langner-Weg 1","isHome":true,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Damen Ost","date":"2027-05-23","time":"","home":"ATV Leipzig","away":"SG Rotation Prenzlauer Berg","venue":"noch offen","isHome":true,"tourn":false,"prov":true,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Herren Ost","date":"2027-05-23","time":"","home":"ATV Leipzig","away":"Zehlendorf 88","venue":"noch offen","isHome":true,"tourn":false,"prov":true,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Damen-Verbandsliga","date":"2027-05-30","time":"11:00","home":"HC Niesky 1920","away":"ATV Leipzig II","venue":"Jahnsportplatz","isHome":false,"tourn":false,"prov":false,"teams":["2. Damen"],"team":"2. Damen"},{"bereich":"Erwachsene","art":"Feld","liga":"Oberliga Herren","date":"2027-05-30","time":"","home":"Leipziger SC I. Herren","away":"ATV Leipzig II","venue":"Pistorisstraße","isHome":false,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Damen Ost","date":"2027-05-30","time":"","home":"ATV Leipzig","away":"Berliner HC 2","venue":"noch offen","isHome":true,"tourn":false,"prov":true,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Herren Ost","date":"2027-05-30","time":"","home":"ATV Leipzig","away":"Berliner HC 2","venue":"noch offen","isHome":true,"tourn":false,"prov":true,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Oberliga Herren","date":"2027-06-06","time":"","home":"Cöthener HC 02 II","away":"ATV Leipzig II","venue":"Abel Hockey Arena","isHome":false,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Damen Ost","date":"2027-06-06","time":"","home":"Osternienburger HC","away":"ATV Leipzig","venue":"noch offen","isHome":false,"tourn":false,"prov":true,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Herren Ost","date":"2027-06-06","time":"","home":"Osternienburger HC","away":"ATV Leipzig","venue":"noch offen","isHome":false,"tourn":false,"prov":true,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Damen Ost","date":"2027-06-13","time":"00:00","home":"ATV Leipzig","away":"TC Blau-Weiss","venue":"noch offen","isHome":true,"tourn":false,"prov":true,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Erwachsene","art":"Feld","liga":"Oberliga Herren","date":"2027-06-13","time":"","home":"ATV Leipzig II","away":"TSV Leuna","venue":"Gerhard-Langner-Weg 1","isHome":true,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Herren Ost","date":"2027-06-13","time":"","home":"Tresenwalder HC","away":"ATV Leipzig","venue":"Sportpark Tresenwald","isHome":false,"tourn":false,"prov":false,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Damen Ost","date":"2027-06-19","time":"13:30","home":"Mariendorfer HC","away":"ATV Leipzig","venue":"noch offen","isHome":false,"tourn":false,"prov":true,"teams":["1. Damen"],"team":"1. Damen"},{"bereich":"Erwachsene","art":"Feld","liga":"Regionalliga Herren Ost","date":"2027-06-19","time":"16:00","home":"Mariendorfer HC","away":"ATV Leipzig","venue":"noch offen","isHome":false,"tourn":false,"prov":true,"teams":["1. Herren"],"team":"1. Herren"},{"bereich":"Erwachsene","art":"Feld","liga":"Oberliga Herren","date":"2027-06-27","time":"10:00","home":"Freiberger HTC","away":"ATV Leipzig II","venue":"Hockey- und Tennispark (Freiberger HTC)","isHome":false,"tourn":false,"prov":false,"teams":["2. Herren"],"team":"2. Herren"}];

/* Echtes Tagesdatum (lokal, JJJJ-MM-TT) statt eines festen Werts: so verschwinden
   vergangene Spiele und Termine auch dann, wenn der Spielplan-Abruf mal ausfällt. */
const TODAY = new Date().toLocaleDateString("sv-SE");
function gender(team){
  if(/^w/.test(team))return "w";
  if(/^m/.test(team))return "m";
  if(/Damen/i.test(team))return "w";
  if(/Herren/i.test(team))return "m";
  return "";
}
GAMES.forEach(g=>g.gender=gender(g.team));

/* Feste Mannschaftsliste fürs Filter-Dropdown – unabhängig von bereits
   vorliegenden Terminen, damit auch die Jugend (noch ohne Spiele) auftaucht. */
const TEAMS=[
  {t:"1. Damen",group:"Damen"},{t:"2. Damen",group:"Damen"},{t:"3. Damen",group:"Damen"},
  {t:"1. Herren",group:"Herren"},{t:"2. Herren",group:"Herren"},
  {t:"wU16",group:"Jugend"},{t:"mU16",group:"Jugend"},
  {t:"wU14",group:"Jugend"},{t:"mU14",group:"Jugend"},
  {t:"wU12",group:"Jugend"},{t:"mU12",group:"Jugend"}
];
const TEAM_GROUP=Object.fromEntries(TEAMS.map(x=>[x.t,x.group]));
GAMES.forEach(g=>(g.teams||[g.team]).forEach(t=>{const b=TEAMS.find(x=>(t||"").startsWith(x.t+" "));if(b&&!TEAM_GROUP[t])TEAM_GROUP[t]=b.group;}));

const WD=["So","Mo","Di","Mi","Do","Fr","Sa"];
const MO=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const MOA=["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
function parts(iso){const [y,m,d]=iso.split("-").map(Number);const dt=new Date(Date.UTC(y,m-1,d));return {y,m,d,wd:dt.getUTCDay()};}

/* ---------- Seitenbaum nach Ronnys Navigationsstruktur (PDF vom 09.11.2026) ----------
   Jede Seite hat einen Pfad wie "sportarten/hockey/erwachsene/1-herren".
   Menü-Panel, Krümelleiste, Footer und Inhaltsseiten werden alle aus diesem Baum erzeugt. */
const SPORT_META={
  hockey:{n:"Hockey",sc:"var(--sport-hockey)",p:"Mit rund 450 Mitgliedern die größte Abteilung – von der Jugend bis zur 2. Bundesliga, auf dem Feld und in der Halle."},
  tennis:{n:"Tennis",sc:"var(--sport-tennis)"},
  lacrosse:{n:"Lacrosse",sc:"var(--sport-lacrosse)"},
  frisbee:{n:"Frisbee",sc:"var(--sport-frisbee)"},
  volleyball:{n:"Volleyball",sc:"var(--sport-volley)"},
  gymnastik:{n:"Gymnastik",sc:"var(--sport-gym)"},
  padel:{n:"Padel",sc:"var(--sport-padel)",p:"Padel in Stötteritz: zwei moderne Outdoor-Courts für Einsteiger, Teams und ambitionierte Spieler – online buchbar."},
  ballschule:{n:"BallSchule",sc:"var(--sport-ball)",p:"ATV-WILDKIDS – das Trainingsprogramm für die Jüngsten von 4 bis 6 Jahren: Ballspiele und Bewegung mit Hand, Fuß und Schläger."},
  inklusion:{n:"Inklusion",sc:"var(--sport-inkl)",p:"Specialhockey – alles beginnt mit dem ersten Schritt. Inklusives Hockeytraining für junge Menschen mit Behinderung."}
};
const SPORT_KEYS=["hockey","tennis","lacrosse","frisbee","volleyball","gymnastik","padel","ballschule","inklusion"];
const DEPT_KEYS=["hockey","tennis","lacrosse","frisbee","volleyball","gymnastik","padel"]; // Abteilungen mit Sponsoren/Kontakt

const team=(slug,t,key)=>({slug,t,team:key,p:"Alles zur Mannschaft: Mannschaftsfoto, Training, Trainerteam und die nächsten Spiele."});
const SITE={slug:"",t:"Startseite",children:[
  {slug:"sportarten",t:"Sportarten",p:"Alle Sportarten des ATV gleichberechtigt nebeneinander – jede mit eigener Seite, eigenen Ansprechpersonen und eigenen Sponsoren.",
   children:SPORT_KEYS.map(k=>k==="hockey"?{slug:"hockey",t:"Hockey",sport:k,children:[
      {slug:"hockey-in-leipzig",t:"Hockey in Leipzig – ATV Leipzig 1845 e.V.",p:"Geschichte, Anlage und Selbstverständnis der Hockeyabteilung."},
      {slug:"foerderverein",t:"Förderverein Hockey des ATV Leipzig 1845 e.V.",p:"Unterstützt Jugendarbeit, Camps und Ausrüstung der Hockeyabteilung.",children:[
        {slug:"der-foerderverein",t:"Der Förderverein",p:"Ziele, Vorstand und Mitgliedschaft im Förderverein."},
        {slug:"schlenzer-camp",t:"ATV-Schlenzer-Camp",p:"Das Hockey-Feriencamp für Kinder und Jugendliche – Termine, Anmeldung, Rückblicke.",special:"camp"},
        {slug:"an-abhoggeln",t:"An- /Abhoggeln",p:"Saisonauftakt und -abschluss für die ganze Hockeyfamilie."},
        {slug:"merchandise",t:"Merchandise",p:"Trikots, Trainingsanzüge und Fanartikel bestellen."}]},
      {slug:"abteilungsleitung",t:"Hockey – Abteilungsleitung",p:"Wer die Hockeyabteilung leitet und wofür sie ansprechbar ist."},
      {slug:"erwachsene",t:"Hockey Erwachsene",p:"Damen- und Herrenmannschaften im Spielbetrieb sowie Freizeit- und Seniorenhockey.",children:[
        team("1-damen","1. Damen","1. Damen"),team("2-damen","2. Damen","2. Damen"),
        team("1-herren","1. Herren","1. Herren"),team("2-herren","2. Herren","2. Herren"),
        {slug:"voelkischlenzer",t:"VölkiSchlenzer – Elternhockey",p:"Hockey für Eltern und Einsteiger:innen – locker, ohne Tabellendruck."},
        {slug:"senioren",t:"Senioren",p:"Seniorenhockey für Erfahrene und Wiedereinsteiger:innen."}]},
      {slug:"jugend",t:"Hockey Jugend",p:"Weibliche und männliche Jugend von U8 bis U16 – jede Mannschaft mit eigener Seite.",children:
        [8,10,12,14,16].flatMap(a=>[team("wu"+a,"Weibliche U"+a,"wU"+a),team("mu"+a,"Männliche U"+a,"mU"+a)])},
      {slug:"trainer",t:"Trainer",p:"Trainer:innen der Hockeyabteilung und Infos zur Trainerausbildung."}]}
     :{slug:k,t:SPORT_META[k].n,sport:k})},
  {slug:"verein",t:"Verein",p:"Wer wir sind, wie man Mitglied wird, wo man uns findet – und Formulare zum Herunterladen.",children:[
    {slug:"vorstand",t:"Vorstand",p:"Das Präsidium des ATV Leipzig 1845 e.V. – ehrenamtlich für den Verein im Einsatz.",special:"board"},
    {slug:"geschaeftsstelle",t:"Geschäftsstelle",p:"Öffnungszeiten und Kontakt der Geschäftsstelle.",special:"office"},
    {slug:"mitglied-werden",t:"Mitglied werden",p:"Aufnahmeantrag, Beitragsordnung und Beitragstabellen – alles, was du für die Mitgliedschaft brauchst.",special:"join"},
    {slug:"atv-werte",t:"ATV-Werte",p:"Wofür der Verein steht – auf und neben dem Platz."},
    {slug:"atv-chronik",t:"ATV-Chronik",p:"Von der Gründung 1845 bis heute."},
    {slug:"gaststaette",t:"Gaststätte",p:"Die Vereinsgaststätte auf der ATV-Anlage am Gerhard-Langner-Weg 1."},
    {slug:"anfahrt",t:"Anfahrt",p:"So kommst du zur ATV-Sportanlage in Leipzig-Stötteritz , nahe dem Völkerschlachtdenkmal.",special:"anfahrt"},
    {slug:"downloads",t:"Downloads",p:"Satzung, Datenschutzordnung und Formulare des Vereins. Aufnahmeantrag, Beitragsordnung und Beitragstabellen stehen unter „Mitglied werden“.",special:"dl"}]},
  {slug:"sponsoren",t:"Sponsoren",special:"sponsors-all",p:"Danke an alle, die den ATV unterstützen – mit einem Klick aufs Logo kommst du direkt zum Partner.",children:[
    {slug:"sponsoren-und-werbung",t:"Sponsoren und Werbung",special:"sponsoring",p:"Ihre Plattform beim ATV Leipzig: Werbung, Partnerschaft und Markenauftritt rund um Verein, Spiele und Events."},
    {slug:"branchenbuch",t:"ATV-Branchenbuch",special:"branchenbuch",p:"Partner und Sponsoren des ATV mit Branche, Ansprechperson und Kontakt."}]},
  {slug:"kontakt",t:"Kontakt",p:"Ansprechpersonen je Abteilung. Allgemeine Fragen: buero@atv1845.de",
   children:DEPT_KEYS.map(k=>({slug:k,t:SPORT_META[k].n,sport:k,special:"contact"}))},
  {slug:"sonderformate",t:"Sonderformate",p:"Veranstaltungen und Formate über die Abteilungen hinweg.",children:[
    {slug:"messepokal",t:"Messepokal",p:"Traditionsturnier des ATV – Termine, Teilnehmer und Ergebnisse."},
    {slug:"flohmarkt",t:"Flohmarkt",p:"Der Vereinsflohmarkt – Standplatz anmelden, alle Angemeldeten bekommen die Infos gesammelt per E-Mail.",special:"flohmarkt"},
    {slug:"atventsmarkt",t:"ATVentsmarkt",p:"Der Adventsmarkt auf dem Vereinsgelände."},
    {slug:"schlenzercamp",t:"Schlenzercamp",alias:"sportarten/hockey/foerderverein/schlenzer-camp"}]}
]};
const PAGES={};
function buildSite(){
  SPORT.forEach(s=>{const k=s.n.toLowerCase();if(SPORT_META[k]){SPORT_META[k].p=SPORT_META[k].p||s.p;SPORT_META[k].m=s.m;SPORT_META[k].ic=s.ic;}});
  (function walk(n,parent,path){
    n.parent=parent;n.path=path;
    if(n.sport){const m=SPORT_META[n.sport];n.sc=m.sc;if(!n.p)n.p=m.p;}
    else if(parent&&parent.sc)n.sc=parent.sc;
    PAGES[path]=n;
    (n.children||[]).forEach(c=>walk(c,n,(path?path+"/":"")+c.slug));
  })(SITE,null,"");
  const fs=document.getElementById("footSports");
  if(fs)fs.innerHTML=SPORT_KEYS.map(k=>`<li><a href="#seite/sportarten/${k}" data-nav>${SPORT_META[k].n}</a></li>`).join("");
  renderWall();
  const fsp=document.getElementById("footSponsors");if(fsp)fsp.innerHTML=sponsorShowcase(true);
}
const target=n=>n.alias?PAGES[n.alias]:n;
const trail=n=>{const a=[];for(let x=n;x;x=x.parent)a.unshift(x);return a;};
const href=n=>n.path?"#seite/"+target(n).path:"#aktuelles";
const chev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

/* ---------- Routing ---------- */
const VIEWS=["aktuelles","kalender","meldungen","seite","intern","beitrag"];
const OLD={hockey:"seite/sportarten/hockey",sport:"seite/sportarten",verein:"seite/verein",mitmachen:"seite/sonderformate"};
let curPage=null;
function showView(name){
  if(OLD[name]){name=OLD[name];history.replaceState(null,"","#"+name);}
  let page=null;
  if(name.startsWith("beitrag-")) name=renderArticleView(name.slice(8))?"beitrag":"aktuelles";
  else if(name==="beitrag") name="aktuelles";
  if(name==="meldungen"||name.startsWith("meldungen/")){const f=name.split("/");NW.sport=f[1]||"alle";NW.team=f[2]?decodeURIComponent(f[2]):"alle";NW.year="alle";NW.q="";NW.n=NW_STEP;name="meldungen";}
  if(name.startsWith("seite/")){page=PAGES[name.slice(6)];if(page&&page.alias)page=PAGES[page.alias];name=page?"seite":"aktuelles";}
  if(!VIEWS.includes(name)) name="aktuelles";
  VIEWS.forEach(v=>{document.getElementById("view-"+v).hidden = v!==name;});
  curPage=page;
  if(page)renderPage(page);
  if(name==="meldungen")renderNews();
  const sec=page?trail(page)[1]?.slug:null;
  document.querySelectorAll("#mainnav [data-sec]").forEach(b=>b.classList.toggle("on",b.dataset.sec===sec));
  const navName=name==="beitrag"?"aktuelles":name;
  document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("on", a.getAttribute("href")==="#"+navName));
  closePanel();
  window.scrollTo({top:0,behavior:"instant"});
}
document.addEventListener("click",e=>{
  const a=e.target.closest("a[data-nav]");if(!a)return;
  e.preventDefault();
  const name=a.getAttribute("href").slice(1);
  history.pushState(null,"","#"+name);
  showView(name);
});
window.addEventListener("hashchange",()=>showView(location.hash.slice(1)));
window.addEventListener("popstate",()=>showView((location.hash||"#aktuelles").slice(1)));

/* ---------- Menü-Panel (Drill-down mit Krümelleiste) ---------- */
const panel=document.getElementById("navpanel");
let npPath=[];           // aktuell geöffnete Ebene, z.B. ["sportarten","hockey"]
const isMobile=()=>matchMedia("(max-width:859px)").matches;
function npNode(){return PAGES[npPath.join("/")]||SITE;}
/* Desktop: Panel öffnet linksbündig unter dem angeklickten Menüpunkt (rechts am Rand begrenzt).
   Handy: volle Breite unter der Kopfzeile. */
let anchorBtn=null;
function placePanel(){
  if(isMobile()||!anchorBtn){panel.style.left="";panel.style.right="";return;}
  const bar=panel.parentElement.getBoundingClientRect(), b=anchorBtn.getBoundingClientRect();
  const left=Math.max(16,Math.min(b.left-bar.left, bar.width-panel.offsetWidth-16));
  panel.style.left=left+"px";panel.style.right="auto";
}
window.addEventListener("resize",()=>{if(!panel.hidden)placePanel();});
function openPanel(path,btn){anchorBtn=btn||null;npPath=path;renderPanel();panel.hidden=false;placePanel();
  document.getElementById("burger").setAttribute("aria-expanded","true");
  document.querySelectorAll("#mainnav [data-sec]").forEach(b=>b.setAttribute("aria-expanded",String(b.dataset.sec===path[0])));
  panel.querySelector(".np-item")?.focus({preventScroll:true});}
function closePanel(){panel.hidden=true;document.getElementById("burger").setAttribute("aria-expanded","false");
  document.querySelectorAll("#mainnav [data-sec]").forEach(b=>b.setAttribute("aria-expanded","false"));}
function renderPanel(){
  const node=npNode();
  const minDepth=isMobile()?0:1;
  const canBack=npPath.length>minDepth;
  const crumbNodes=trail(node).slice(1); // ohne Startseite
  const crumbs=npPath.length>1?`<nav class="crumbs" aria-label="Menüpfad">${crumbNodes.map((c,i)=>i<crumbNodes.length-1
      ?`<button type="button" data-np="${c.path}">${c.t}</button><span class="sep">›</span>`
      :`<span>${c.t}</span>`).join("")}</nav>`:"";
  const title=npPath.length?trail(node)[1].t:"Menü";
  let items="";
  if(!npPath.length){
    items+=`<li><a class="np-item" href="#aktuelles" data-nav><span class="l">Startseite</span></a></li>`;
    items+=`<li><a class="np-item" href="#meldungen" data-nav><span class="l">Meldungen</span></a></li>`;
  }else{
    items+=`<li><a class="np-item ov" href="${href(node)}" data-nav><span class="l">${npPath.length===1?"Übersicht "+node.t:"Zur Seite „"+node.t+"“"}</span>${chev}</a></li>`;
  }
  (node.children||[]).forEach(c=>{
    const t=target(c);
    const cur=curPage&&trail(curPage).includes(t)?" cur":"";
    const dot=c.sport&&node.slug==="sportarten"?`<span class="dot" style="--sc:${c.sc}"></span>`:"";
    items+=c.children
      ?`<li><button type="button" class="np-item${cur}" data-np="${c.path}"><span class="l">${dot}${c.t}</span>${chev}</button></li>`
      :`<li><a class="np-item${cur}" href="${href(c)}" data-nav><span class="l">${dot}${c.t}</span></a></li>`;
  });
  if(!npPath.length){
    items+=`<li><a class="np-item" href="#kalender" data-nav><span class="l">Kalender</span></a></li>`;
  }
  panel.innerHTML=`<div class="np-top">
      ${canBack?`<button type="button" class="np-back" data-np-up aria-label="Zurück"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>`:""}
      ${crumbs}
      <button type="button" class="np-close" data-np-close aria-label="Menü schließen"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <h3 class="np-title">${title}</h3>
    <ul class="np-list">${items}</ul>`;
}
panel.addEventListener("click",e=>{
  const d=e.target.closest("[data-np]");if(d){npPath=d.dataset.np.split("/");renderPanel();panel.querySelector(".np-item")?.focus({preventScroll:true});return;}
  if(e.target.closest("[data-np-up]")){npPath=npPath.slice(0,-1);renderPanel();return;}
  if(e.target.closest("[data-np-close]"))closePanel();
});
document.querySelectorAll("#mainnav [data-sec]").forEach(b=>b.addEventListener("click",()=>{
  if(!panel.hidden&&npPath[0]===b.dataset.sec){closePanel();return;}
  // öffnet an der Stelle der aktuellen Seite, wenn sie in diesem Bereich liegt
  const tr=curPage?trail(curPage).slice(1):[];
  const path=tr[0]&&tr[0].slug===b.dataset.sec?tr.filter(n=>n.children).map(n=>n.slug):[b.dataset.sec];
  openPanel(path,b);
}));
document.getElementById("burger").addEventListener("click",()=>{
  if(!panel.hidden){closePanel();return;}
  const tr=curPage?trail(curPage).slice(1).filter(n=>n.children).map(n=>n.slug):[];
  openPanel(tr);
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden)closePanel();});
document.addEventListener("click",e=>{if(!panel.hidden&&document.contains(e.target)&&!e.target.closest("#navpanel,#mainnav,#burger"))closePanel();});

/* ---------- Inhaltsseiten ---------- */
const BSP='<span class="chip beispiel">Beispiel</span>';
function gamesFor(key,n=4){return GAMES.filter(g=>(g.teams||[g.team]).some(t=>t===key||(t||"").startsWith(key+" "))&&g.date>=TODAY).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,n);}
function gameRows(list){return list.map(g=>{const p=parts(g.date);const opp=/atv/i.test(g.home)?g.away:g.home;
  return `<div class="ev-row"><div class="ev-date"><div class="d">${p.d}</div><div class="m">${MOA[p.m-1]}</div></div>
    <div><h4>gegen ${opp}</h4><div class="muted">${g.liga} · ${g.isHome?"Heim":"Auswärts"}${g.time?" · "+g.time+" Uhr":""}</div></div></div>`;}).join("");}
function renderPage(n){
  const tr=trail(n);
  document.getElementById("pageCrumbs").innerHTML=tr.map((c,i)=>i<tr.length-1
    ?`<a href="${href(c)}" data-nav>${c.t}</a><span class="sep">›</span>`
    :`<span aria-current="page">${c.t}</span>`).join("");
  const sec=tr[1];
  const body=document.getElementById("pageBody");
  body.style.setProperty("--sc",n.sc||"var(--red)");
  let h=`<div class="page-head"><div class="eyebrow">${sec===n?"ATV Leipzig 1845":n.parent.t}</div><h2>${n.t}</h2>${n.p?`<p>${n.p}</p>`:""}</div>`;
  if(n.special==="sponsors-all") h+=`<div style="margin-top:24px">${sponsorShowcase()}</div><h3 style="margin-top:28px;font-size:18px">Mehr zu Sponsoring und Partnern</h3>`;
  if(n.children){
    h+=`<div class="subnav">${n.children.map(c=>{const t=target(c);const sc=c.sc||n.sc||"var(--red)";
      const cnt=t.children?`<span class="n">${t.children.length} Unterseiten</span>`:"";
      return `<a class="card subcard" href="${href(c)}" data-nav style="--sc:${sc}"><h3>${c.t}<span>›</span></h3>${t.p&&sec.slug!=="kontakt"?`<p>${t.p}</p>`:""}${cnt}</a>`;}).join("")}</div>`;
  }
  h+=pageBlocks(n,sec);
  document.getElementById("pageBody").innerHTML=h;
  peApply(n);
  const f=document.getElementById("flohForm");
  if(f)f.addEventListener("submit",e=>{e.preventDefault();f.reset();
    document.getElementById("flohOk").hidden=false;});
}
function pageBlocks(n,sec){
  const b=[];
  if(n.team){
    const g=gamesFor(n.team);
    b.push(`<div class="card pblk"><h3>Mannschaftsfoto Saison 2026/27 ${BSP}</h3><div class="ph-photo">Wird pro Saison neu aufgenommen</div></div>`);
    b.push(`<div class="card pblk"><h3>Nächste Spiele</h3><div class="mini-games">${g.length?gameRows(g):'<p>Noch keine Spiele veröffentlicht – sie erscheinen automatisch, sobald der Verband sie freigibt.</p>'}</div>
      <a class="btn small ghost" href="#kalender" data-nav style="margin-top:8px">Alle Termine im Kalender →</a></div>`);
    b.push(`<div class="card pblk"><h3>Training ${BSP}</h3><p>Dienstag und Donnerstag, 18:00–19:30 Uhr<br>Kunstrasen, Gerhard-Langner-Weg 1</p></div>`);
    b.push(`<div class="card pblk"><h3>Trainerteam ${BSP}</h3><p>Name Trainer:in · Name Co-Trainer:in<br>Kontakt über die Abteilungsleitung</p></div>`);
  }else if(n.special==="sponsoring"){
    b.push(`<div class="card pblk" style="grid-column:1/-1"><h3>Partnerschaft mit dem ATV</h3><p>Eine Sponsoring-Partnerschaft mit dem ATV Leipzig bietet vielfältige Kommunikationsmöglichkeiten und verbindet Ihre Marke mit sportlichen Erfolgen und emotionalen Momenten im Verein. Die wichtigsten Informationen finden Sie in unserer Präsentation; Pakete und weitere Details schicken wir Ihnen gern auf Anfrage. Auch beim Aufbau Ihres Markenauftritts beraten wir Sie. Wir freuen uns auf Ihren Kontakt.</p></div>`);
    b.push(`<div class="card pblk"><h3>Präsentation 2024</h3><p>Zahlen, Reichweite und Möglichkeiten beim ATV auf einen Blick.</p><a class="btn small ghost" href="${OLDSITE}2024/01/ATV_Praesentation_2024.pdf" target="_blank" rel="noopener">PDF ↓</a></div>`);
    b.push(`<div class="card pblk"><h3>Bandenwerbung</h3><p>Ab 380 € im ersten Jahr, danach 300 € pro Jahr. Trikot- und Teamsponsoring auf Anfrage.</p></div>`);
    b.push(`<div class="card pblk"><h3>Ansprechpartner Sponsoring</h3><p><b>Ronny Anders</b><br><a href="mailto:r.anders@atv1845.de">r.anders@atv1845.de</a><br>Telefon 0341 8618000 · Mobil 0179 4800688</p></div>`);
  }else if(n.special==="branchenbuch"){
    b.push(`<div class="card pblk" style="grid-column:1/-1"><h3>Hauptsponsor</h3>${bbList(BRANCHEN.filter(x=>x.main))}</div>`);
    b.push(`<div class="card pblk" style="grid-column:1/-1"><h3>Partner und Sponsoren</h3>${bbList(BRANCHEN.filter(x=>!x.main))}</div>`);
  }else if(n.special==="contact"){
    b.push(`<div class="card pblk"><h3>Ansprechperson ${n.t} ${BSP}</h3><p>Vorname Nachname, Abteilungsleitung<br>${n.sport}@atv1845.de</p></div>`);
    b.push(`<div class="card pblk"><h3>Geschäftsstelle</h3><p>buero@atv1845.de<br>Gerhard-Langner-Weg 1, 04299 Leipzig</p><a class="btn small ghost" href="#seite/verein/geschaeftsstelle" data-nav>Zur Geschäftsstelle →</a></div>`);
  }else if(CONTENT[href(n)]){
    CONTENT[href(n)].forEach(x=>x.people?b.push(`${x.h?`<h3 class="blk-h">${x.h}</h3>`:""}${peopleGrid(x.people)}`):x.gallery?b.push(`<div class="gal">${x.gallery.map(g=>`<img src="${SP_IMG+g}" alt="" loading="lazy" onerror="this.remove()">`).join("")}</div>`):b.push(`<div class="card pblk${x.wide?" wide":""}"${x.wide?' style="grid-column:1/-1"':""}>${x.img?`<img class="pimg" src="${SP_IMG+x.img}" alt="${x.alt||""}" loading="lazy" onerror="this.remove()">`:""}${x.h?`<h3>${x.h}</h3>`:""}${x.html||""}</div>`));
  }else if(n.sport&&sec.slug==="sportarten"&&!n.children){
    b.push(`<div class="card pblk"><h3>Training &amp; Angebote ${BSP}</h3><p>Trainingszeiten, Gruppen und Probetraining der Abteilung ${n.t}.</p></div>`);
    b.push(sportNewsBlock(n.sport,n.t));
  }else if(n.special==="flohmarkt"){
    b.push(`<div class="card pblk" style="grid-column:1/-1"><h3>Standplatz anmelden</h3>
      <form id="flohForm" class="pform">
        <label>Name<input required placeholder="Vor- und Nachname"></label>
        <label>E-Mail<input required type="email" placeholder="name@beispiel.de"></label>
        <label>Standgröße<select><option>1 Tisch (bis 2 m)</option><option>2 Tische (bis 4 m)</option><option>Kofferraum</option></select></label>
        <label>Termin<select><option>Frühjahrsflohmarkt 2027 ${'(Beispiel)'}</option></select></label>
        <div><button class="btn primary" type="submit">Verbindlich anmelden</button></div>
      </form>
      <p id="flohOk" hidden style="margin-top:10px;color:var(--ok);font-weight:700">✓ Angemeldet – du bekommst eine Bestätigung per E-Mail.</p>
      <p style="margin-top:10px;font-size:12.5px">Admins sehen alle Anmeldungen unter „Intern“ und schreiben allen Angemeldeten mit einer Sammel-E-Mail.</p></div>`);
  }else if(n.special==="board"){
    b.push(peopleGrid(BOARD));
    b.push(`<div class="card pblk" style="grid-column:1/-1"><h3>Geschäftsstelle</h3><p>Karin Wienrich · <a href="mailto:buero@atv1845.de">buero@atv1845.de</a> · Telefon 0341 861 80 00</p><a class="btn small ghost" href="#seite/verein/geschaeftsstelle" data-nav>Zur Geschäftsstelle →</a></div>`);
  }else if(n.special==="office"){
    b.push(`<div class="card pblk"><h3>Öffnungszeiten ${BSP}</h3><p>Di 16–18 Uhr, Do 10–12 Uhr<br>buero@atv1845.de</p></div>`);
    b.push(`<div class="card pblk"><h3>Dokumente</h3><p>Satzung, Datenschutzordnung und Formulare wie Fahrtkostenerstattung und Schadenmeldung stehen im Downloadbereich.</p><a class="btn small ghost" href="#seite/verein/downloads" data-nav>Zu den Downloads →</a></div>`);
  }else if(n.special==="dl"){
    DOWNLOADS.forEach(([grp,items])=>b.push(`<div class="card pblk"><h3>${grp}</h3>${dlList(items)}</div>`));
    b.push(`<div class="card pblk" style="grid-column:1/-1"><p style="margin:0">Die Dokumente stammen von der bisherigen Website und werden beim Umzug übernommen. Admins laden neue Dateien künftig selbst in der Redaktion hoch und ordnen sie einer Rubrik zu.</p></div>`);
  }else if(n.special==="join"){
    b.push(`<div class="card pblk"><h3>So wirst du Mitglied</h3><p>Aufnahmeantrag am Bildschirm ausfüllen, ausdrucken, unterschreiben und im Original an die Geschäftsstelle schicken. Das SEPA-Lastschriftmandat muss ebenfalls im Original unterschrieben sein. Familien erhalten ermäßigte Beiträge.</p><p>Beratung: buero@atv1845.de</p></div>`);
    JOIN_DOCS.forEach(([grp,items])=>b.push(`<div class="card pblk"><h3>${grp}</h3>${dlList(items)}</div>`));
  }else if(n.special==="anfahrt"){
    b.push(`<div class="card pblk"><h3>Adresse</h3><p><b>ATV-Sportanlage</b><br>Gerhard-Langner-Weg 1<br>04299 Leipzig-Stötteritz<br>in der Nähe des Völkerschlachtdenkmals</p><a class="btn small ghost" href="https://www.google.com/maps/search/?api=1&amp;query=Gerhard-Langner-Weg+1,+04299+Leipzig" target="_blank" rel="noopener">In Karte öffnen ↗</a></div>`);
    b.push(`<div class="card pblk"><h3>Mit Bus und Bahn</h3><a class="lvb-img" href="https://www.l.de/verkehrsbetriebe/fahren/verbindungen-und-abfahrten/?language=de_DE&amp;P=TP&amp;start=yes&amp;widget=1.0.0&amp;ZID=A%3D16%40O%3D%5BH%5D%20Allgemeiner%20Turnverein%20%5BATV%20Leipzig%201845%5D%2C%20St%C3%B6tteritz%2C%2004299%2C%20Leipzig%40X%3D12422282%40Y%3D51311356%40&amp;cHash=a3656f38bb89ed24487a9c1ef9a61e4a" target="_blank" rel="noopener"><img src="${SP_IMG}2026/05/image.jpeg" alt="LVB-Fahrplanauskunft: Dein Weg zum ATV" loading="lazy" onerror="this.remove()"></a><p>Die LVB-Fahrplanauskunft zeigt dir direkt die Verbindung zum ATV.</p><a class="btn small ghost" href="https://www.l.de/verkehrsbetriebe/fahren/verbindungen-und-abfahrten/?language=de_DE&amp;P=TP&amp;start=yes&amp;widget=1.0.0&amp;ZID=A%3D16%40O%3D%5BH%5D%20Allgemeiner%20Turnverein%20%5BATV%20Leipzig%201845%5D%2C%20St%C3%B6tteritz%2C%2004299%2C%20Leipzig%40X%3D12422282%40Y%3D51311356%40&amp;cHash=a3656f38bb89ed24487a9c1ef9a61e4a" target="_blank" rel="noopener">LVB-Fahrplanauskunft ↗</a></div>`);
  }
  if(!n.children&&!b.length) b.push(`<div class="card pblk"><h3>Inhalt ${BSP}</h3><p>Der Text dieser Seite wird von der alten Website übernommen und kann von den Admins jederzeit bearbeitet werden.</p></div>`);
  if(n.sport&&sec.slug==="sportarten"&&!CONTENT[href(n)]){
    b.push(`<div class="card pblk"><h3>Mehr zu ${SPORT_META[n.sport].n}</h3><div class="xlinks">${DEPT_KEYS.includes(n.sport)?`<a class="btn small ghost" href="#seite/kontakt/${n.sport}" data-nav>Kontakt</a><a class="btn small ghost" href="#seite/sponsoren" data-nav>Sponsoren</a>`:`<a class="btn small ghost" href="#seite/kontakt" data-nav>Kontakt</a>`}</div></div>`);
  }
  return b.length?`<div class="pblocks">${b.join("")}</div>`:"";
}

/* ---------- Downloadbereich (Beispieldokumente) ---------- */
/* Titel und Dateien wie auf der bisherigen Seite atv1845.de/verein/mitglied-werden (Stand 10.11.2026) */
const OLDSITE="https://www.atv1845.de/wp-content/uploads/";
const DOWNLOADS=[
  ["Verein",[["Satzung ATV Leipzig 1845 e.V.","Fassung vom 06.05.2024","2026/06/Satzung-ATV-vom-06.05.2024.pdf"],["Datenschutzordnung","","2018/06/Datenschutzordnung-ATV.pdf"]]],
  ["Fahrtkosten",[["Antrag auf Fahrtkostenerstattung 2026","","2026/06/Fahrtkosten-2026.pdf"],["Teilnahmebestätigung für Fahrtkostenzuschuss 2026","vom Gastgeber zu bestätigen","2026/01/Teilnahmebestaetigung-fuer-Fahrtkostenzuschuss-2026.pdf"]]],
  ["Versicherung",[["Sport-Schadenmeldung für Unfallschäden","auch für Zahn- und Brillenschäden","2025/07/schadenanzeige_unfall_sachsen.pdf"]]]
];
const JOIN_DOCS=[
  ["Satzung & Datenschutz",[DOWNLOADS[0][1][0],DOWNLOADS[0][1][1]]],
  ["Antrag",[["Aufnahmeantrag","am Bildschirm ausfüllbar","2018/06/Aufnahmeantrag-neu.pdf"],["SEPA-Basislastschrift","im Original unterschreiben","2022/12/sepa_basislastschrift.pdf"]]],
  ["Beiträge",[["Beitragsordnung","","2022/12/Beitragsordnung.pdf"],["Anlage zur Beitragsordnung","","2022/12/Anlage-zur-Beitragsordnung.pdf"],["Beitragstabelle der Abteilung Hockey","ab 01.07.2026","2026/06/Beitragstabelle-der-Abteilung-Hockey-ab-01.07.2026.pdf"],["Beitragstabelle der Abteilung Tennis","","2022/09/Beitragstabelle-der-Abteilung-Tennis.pdf"]]]
];
function dlList(items){return `<div class="dl-list">${items.map(([t,m,f])=>
  `<div class="dl-row"><div><b>${t}</b><span>PDF${m?" · "+m:""}</span></div><a class="btn small ghost" href="${OLDSITE+f}" target="_blank" rel="noopener" aria-label="${t} herunterladen">PDF ↓</a></div>`).join("")}</div>`;}

/* ---------- Sponsoren (Logos und Links von der bisherigen Website, Stand 10.11.2026) ----------
   Websites aus dem ATV-Branchenbuch der alten Seite. Für die Hockeyliga gibt es dort keinen Eintrag,
   ihr Logo bleibt deshalb ohne Link. */
const SP_IMG="https://www.atv1845.de/wp-content/uploads/";
const SPONSORS={
  main:[{n:"L-Gruppe",img:"2026/05/ATV_L-Gruppe.png",url:"https://www.l.de"}],
  more:[
    {n:"Sparkasse",url:"https://www.sparkasse-leipzig.de",img:"2026/05/ATV_Sparkasse-500x400.png"},
    {n:"Ur-Krostitzer",url:"https://www.ur-krostitzer.de",img:"2026/05/ATV_Urkrostitzer-Kopie-500x400.png"},
    {n:"So geht sächsisch",url:"https://www.so-geht-saechsisch.de",img:"2026/05/ATV_sogehtsaechsisch-500x400.png"},
    {n:"HanseHaus",url:"https://www.hanse-haus.de",img:"2026/06/HanseHaus_ATV-500x400.jpg"},
    {n:"Hockeyliga",img:"2026/05/ATV_Hockeyliga-500x400.png"},
    {n:"ICS",url:"https://www.integrale-climasysteme.de",img:"2026/05/ATV_ICS-500x400.png"},
    {n:"Michels",url:"https://www.michelskliniken.de",img:"2026/05/ATV_Michels-500x400.png"},
    {n:"Schnittstelle",url:"https://www.schnittstelle1845.de",img:"2026/05/ATV_Schnittstelle-500x400.png"},
    {n:"TK",url:"https://www.tk-hockey.com",img:"2026/05/ATV_TK-500x400.png"},
    {n:"BHP",url:"https://www.bhp.de",img:"2026/05/ATV_BHP-500x400.png"},
    {n:"Baywobau",url:"https://www.baywobau.de/de",img:"2026/05/logo-slogan-below-500x400.jpg"},
    {n:"M2Group",url:"https://www.m2-group.de",img:"2026/05/M2_2-500x400.jpg"}
  ]
};
function spTile(x,cls){
  const img=`<img src="${SP_IMG+x.img}" alt="${x.n}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:this.alt}))">`;
  return x.url?`<a class="sp-tile ${cls}" href="${x.url}" target="_blank" rel="noopener sponsored" title="${x.n}">${img}</a>`
              :`<div class="sp-tile ${cls}" title="${x.n}">${img}</div>`;
}
function sponsorShowcase(compact){
  return `<div class="sp-wrap${compact?" compact":""}">
    <div class="sp-group"><h4>Hauptsponsor</h4><div class="sp-main">${SPONSORS.main.map(x=>spTile(x,"main")).join("")}</div></div>
    <div class="sp-group"><h4>Sponsoren</h4><div class="sp-grid">${SPONSORS.more.map(x=>spTile(x,"")).join("")}</div></div>
  </div>`;
}

function peopleGrid(list){const ini=n=>n.split(" ").map(w=>w[0]).join("").slice(0,2);
  return `<div class="board">${list.map(x=>`<div class="card bm">${x.img?`<img src="${SP_IMG+x.img}" alt="${x.n}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'bm-ph',textContent:'${ini(x.n)}'}))">`:`<div class="bm-ph">${ini(x.n)}</div>`}
    <div class="bm-txt">${x.r?`<span class="bm-role">${x.r}</span>`:""}<b>${x.n}</b>${x.m?`<a href="mailto:${x.m}">${x.m}</a>`:""}</div></div>`).join("")}</div>`;}

/* ---------- Inhalte von der alten Website (je Seite, Schlüssel = Route) ----------
   Wird Seite für Seite befüllt; Seiten ohne Eintrag zeigen weiter Platzhalter. */
const CONTENT={
  "#seite/sportarten/padel":[
    {gallery:["2026/02/ATV_Padel-scaled.jpg","2026/04/Padel_ATV_Leipzig-1024x949.jpeg"]},
    {wide:1,h:"Padel in Leipzig",html:`<p>Auf unserer Anlage in Stötteritz stehen zwei moderne Outdoor-Padelcourts bereit – für Einsteiger, Teams und ambitionierte Spieler. Bei uns zählen Spaß am Spiel und eine offene Community.</p>`},
    {h:"Court buchen",html:`<p>Die Courts sind fertig und spielbereit. Gebucht wird ganz einfach online über unseren Buchungspartner.</p><a class="btn small ghost" href="https://atvpadel.app.platzbuchung.de/public/booking/default" target="_blank" rel="noopener">Jetzt online buchen ↗</a>`},
    {h:"Padel-Schläger",html:`<p>Schläger gibt es in der ATV-Geschäftsstelle für 60,00 € – solange der Vorrat reicht.</p><a class="btn small ghost" href="#seite/verein/geschaeftsstelle" data-nav>Zur Geschäftsstelle →</a>`},
    {h:"Anfahrt",html:`<p>ATV-Sportanlage, Gerhard-Langner-Weg 1, 04299 Leipzig-Stötteritz</p><a class="btn small ghost" href="#seite/verein/anfahrt" data-nav>Anfahrt →</a>`}
  ],
  "#seite/sportarten/ballschule":[
    {gallery:["2022/12/ATV_Ballschule_WILDKIDS_Header_2.jpg","2024/04/Team.jpg","2024/01/WhatsApp-Image-2024-01-07-at-20.20.47.jpeg","2023/12/WhatsApp-Bild-2023-12-21-um-11.59.57_e8a325f2.jpg","2022/11/IMG_7831-scaled.jpg","2022/10/7b4d8185-d5b5-4c21-9d00-b515c3e0a190.jpg","2022/10/IMG_0515.jpg","2022/10/5e4946ce-8004-4075-81eb-7292a1b2b593.jpg"]},
    {wide:1,h:"Alles beginnt mit dem ersten Schritt",
     html:`<p>ATV-WILDKIDS ist unser Trainingsprogramm für die Jüngsten im Alter von 4 bis 6 Jahren. Hier können sich Kinder sportartübergreifend austoben und ihre sportlichen Leidenschaften entdecken: Spielerisch probieren sie verschiedene Ballspiele und Bewegungsformen mit Hand, Fuß und Schläger aus.</p>
       <p>Das Programm verbindet Ansätze der motorischen Frühförderung aus Bewegungstherapie und Trainingswissenschaft mit der Freude an Bewegung. Die Ziele richten sich nach dem Entwicklungsstand der Kinder; freies und angeleitetes Entdecken und die Förderung der Sozialkompetenz stehen im Mittelpunkt – Spiel und Spaß an erster Stelle. So entsteht eine motorische Grundlage für eine gesunde Entwicklung und lebenslanges Sporttreiben. Später können sich die Kinder in den Abteilungen des ATV sportlich spezialisieren.</p>
       <p><b>„Großer Sport entsteht mit kleinen Schritten und vor allem gemeinsam.“</b></p>`},
    {h:"Training Halle",html:`<p><b>Montag, 16:15–17:15 Uhr</b><br>Sporthalle Franz-Mehring-Grundschule</p><p><b>Mittwoch, 16:30–17:30 Uhr</b><br>Sporthalle Thiemstraße</p>`},
    {h:"Training Feld",html:`<p><b>Montag, 16:30–17:30 Uhr</b><br>ATV-Sportanlage</p><p><b>Mittwoch, 16:30–17:30 Uhr</b><br>ATV-Sportanlage, Gerhard-Langner-Weg 1</p><a class="btn small ghost" href="#seite/verein/anfahrt" data-nav>Anfahrt →</a>`},
    {h:"Kontakt",html:`<p><a href="mailto:hockey-minis@atv1845.de">hockey-minis@atv1845.de</a><br>Telefon 0341 861 80 00</p>`},
    {h:"Unsere Trainer:innen",people:[{n:"Julia Nilson",img:"2024/04/Julia.jpg"},{n:"Susi Thieme",img:"2023/01/image0.jpeg"},{n:"Lars Richter",img:"2024/04/Lars.jpg"},
      {n:"Emily Nilson",img:"2024/04/Emely.jpg"},{n:"Charlotte Forberger",img:"2024/04/Charlotte.jpg"},{n:"Ronny Anders",img:"2022/12/ATV_Ballschule_WILDKIDS_RA.jpg"}]}
  ],
  "#seite/sportarten/inklusion":[
    {wide:1,img:"2022/10/ATV_Specialhockey_Logo.jpg",alt:"Specialhockey ATV Leipzig",h:"Specialhockey – alles beginnt mit dem ersten Schritt",
     html:`<p>Der Breitensport des ATV Leipzig 1845 e.V. soll allen Interessierten ermöglichen, sich regelmäßig und fachlich angeleitet zu bewegen. Wir verstehen Vielfalt als Normalzustand: Menschen unterscheiden sich von Natur aus – unabhängig von Körper oder Beeinträchtigungen. Getragen wird das Projekt von ehrenamtlichen Mitgliedern.</p>`},
    {h:"Unser Ziel",html:`<p>Allen Menschen dauerhaft und selbstverständlich die Teilhabe am Vereinsleben in Sport und Freizeit ermöglichen. Dafür verankern wir inklusive Angebote und Konzepte fest im Vereinsalltag.</p>`},
    {h:"Wir suchen",html:`<p>Junge Menschen mit einer Behinderung, die</p><ul class="plist"><li>sportinteressiert und offen für Neues sind,</li><li>Teamgeist mitbringen,</li><li>sich auf dem Platz bewegen und einen Hockeyschläger halten können.</li></ul>`},
    {h:"Training",html:`<p><b>Donnerstags, 16:30–17:30 Uhr</b><br>ATV-Sportanlage, Gerhard-Langner-Weg 1, 04299 Leipzig – im Schatten des Völkerschlachtdenkmals.</p><p>Schnuppertraining ist zur Trainingszeit jederzeit möglich.</p><a class="btn small ghost" href="#seite/verein/anfahrt" data-nav>Anfahrt →</a>`},
    {h:"Kontakt",html:`<p>Anmeldung und Fragen:<br><a href="mailto:r.anders@atv1845.de">r.anders@atv1845.de</a><br>Telefon 0341 861 80 00</p>`}
  ]
};

/* ---------- Präsidium (alte Seite atv1845.de/verein/vorstand, Stand 10.11.2026) ----------
   Für Karin Wienrich gibt es dort nur das Vereinslogo als Bild, daher Platzhalter mit Initialen. */
const BOARD=[
  {n:"Ronny Anders",r:"Präsident",m:"praesident@atv1845.de",img:"2023/01/Ronny-Anders.jpg"},
  {n:"Marcus Rietig",r:"Vizepräsident",m:"m.rietig@atv1845.de",img:"2023/01/Marcus_Rietig.jpg"},
  {n:"Karin Wienrich",r:"Vizepräsidentin",m:"buero@atv1845.de"},
  {n:"Kai Müller-Hegemann",r:"Präsidium",m:"buero@atv1845.de",img:"2023/03/Kai_Mueller_Hegemann.jpg"},
  {n:"Lara List",r:"Jugendwartin",m:"jugendwart@atv1845.de",img:"2024/04/ATV_Lara_List.jpg"}
];

/* ---------- ATV-Branchenbuch (Stand alte Seite atv1845.de/atv-brachenbuch, 10.11.2026) ---------- */
const BRANCHEN=[
  {main:1,n:"L-Gruppe",b:"Energie, Wasserversorgung und Verkehr",tel:"+49 341 35 53 00 0",url:"https://www.l.de"},
  {n:"ICS Integrale Climasysteme GmbH",c:"Stefanie Mühlbauer-Paschütte, Thomas Paschütte",mail:"info@integrale-climasysteme.de",tel:"+49 341 90410-0",url:"https://www.integrale-climasysteme.de"},
  {n:"Baywobau",b:"Baubetreuung",c:"Enno Müller",mail:"info@baywobau.de",tel:"+49 341 96384-0",url:"https://www.baywobau.de/de"},
  {n:"LARJ LEVEL",b:"Full-Service-Werbeagentur",c:"Ronny Anders",mail:"anders@larjlevel.com",tel:"+49 341 39296794",url:"https://www.larjlevel.com"},
  {n:"Doceins",b:"Wir versorgen Patienten. Gemeinsam.",url:"https://doceins.de"},
  {n:"Ur-Krostitzer",b:"Brauerei",c:"Sven-Matti Kamann",mail:"info@ur-krostitzer.de",tel:"+49 34295 7760",url:"https://www.ur-krostitzer.de"},
  {n:"TK Hockey",b:"Ausrüster",c:"Julian Beer",mail:"j.beer@tk-hockey.de",tel:"+49 621 84230-27",url:"https://www.tk-hockey.com"},
  {n:"Leipzig Marriott Hotel",b:"Hotel",c:"Stefanie Kristensen",mail:"stefanie.kristensen@marriott.com",tel:"+49 341 96530",url:"https://www.marriott.de"},
  {n:"Sparkasse Leipzig",a:"Humboldtstraße 25, 04105 Leipzig",mail:"info@sparkasse-leipzig.de",tel:"+49 341 986-1637",url:"https://www.sparkasse-leipzig.de"},
  {n:"So geht sächsisch. – im Sport",b:"Landessportbund Sachsen e.V.",a:"Goyastr. 2d, 04105 Leipzig",mail:"Vereinswettbewerb@sport-fuer-sachsen.de",url:"https://www.so-geht-saechsisch.de"},
  {n:"Farben Schultze",b:"Fachhandel für Wand, Boden und Fassade",c:"Alexander Näther",mail:"Alexander.Naether@farben-schultze.de",tel:"+49 34292 404-305",url:"https://www.farben-schultze.de"},
  {n:"BHP Hockeydirekt GmbH",b:"Hockeyfachgeschäft",c:"Henning Heinrich",a:"Dresdner Str. 21, 04103 Leipzig",tel:"+49 341 6992103",url:"https://www.bhp.de"},
  {n:"maxit Baustoffwerke GmbH",b:"Baustoffhandel",c:"Rebecca Fügmann",mail:"info@maxit-kroelpa.de",tel:"+49 3647 4330",url:"https://www.maxit.de"},
  {n:"Schnittstelle",b:"Gastronomie",a:"Gerhard-Langner-Weg 1, 04299 Leipzig",mail:"info@schnittstelle1845.de",tel:"0178 4485797",url:"https://www.schnittstelle1845.de"},
  {n:"PlanB Werbung",b:"Werbetechnik",c:"Anne Winter",a:"Richterstraße 16, 04155 Leipzig",mail:"kontakt@planbwerbung.de",tel:"+49 341 23820158",url:"https://www.planbwerbung.de"},
  {n:"AO Labor",b:"Medizinische Kooperationsgemeinschaft",c:"Dres. Ackermann/Tennert/Zaiß",mail:"info@aolabor.de",tel:"+49 341 22179400",url:"https://www.aolabor.com"},
  {n:"MGH Michels-Gruppe Holding SE",a:"Brandenburgallee 1, 16321 Bernau bei Berlin",tel:"030 800929100",url:"https://www.michelskliniken.de"},
  {n:"M2 Audit GmbH",b:"Wirtschaftsprüfung",a:"Schillerstraße 11, 09366 Stollberg/Erzgebirge",tel:"037296 1680",url:"https://www.m2-group.de"},
  {n:"Glas-Metallbau-Service",a:"Am Handwerkerzentrum 14, 04451 Borsdorf / OT Panitzsch",mail:"info@glasmetall-guenther.de",tel:"+49 34291 23730",url:"https://www.glasmetall-guenther.de"},
  {n:"Ingenieurbüro Schilling GmbH",a:"Wielandstraße 16, 04177 Leipzig",mail:"info@ib-schilling.de",tel:"+49 341 5501888-0",url:"https://www.ib-schilling.de"},
  {n:"mobileDoc. Leipzig",c:"Djamal Ziane",a:"Dufourstr. 25, 04107 Leipzig",mail:"info@mobiledocleipzig.de",tel:"0341 24734237",url:"https://mobiledoc-leipzig.de"},
  {n:"Allianz Versicherungsagentur Funke",b:"Versicherungen",c:"Torsten Funke",mail:"torsten.funke@allianz.de",tel:"+49 341 9217133",url:"https://vertretung.allianz.de/torsten.funke"},
  {n:"Reudnitzer Sanitär- und Heizungstechnik GmbH",c:"Andreas Müller",a:"Volksgartenstr. 21a/23, 04347 Leipzig",mail:"rsh-leipzig@gmx.de",tel:"0341 6880353"},
  {n:"Signa-Werbung Krause & Kräker oHG",b:"Werbetechnik",a:"Rackwitzer Straße 12, 04347 Leipzig",mail:"info@signa-werbung.de",tel:"+49 341 222269-0",url:"https://www.signa-werbung.de"},
  {n:"CONCRETE CANDY GmbH",a:"Werner-Hartmann-Straße 3, 01099 Dresden",mail:"info@concretecandy.de",tel:"+49 163 2140841",url:"https://www.concretecandy.de"},
  {n:"EWERK GROUP SERVICES GmbH",a:"Brühl 24, 04109 Leipzig",mail:"info@ewerk.com",tel:"+49 341 42649-99",url:"https://ewerk.com"},
  {n:"Orthopädie- und Reha-Technik Wolf",b:"Sanitätshaus",a:"Puschstraße 6, 04103 Leipzig",mail:"info@wolf-orthopaedie.de",tel:"0341 711660",url:"https://wolf-orthopaedie.de"},
  {n:"Hanse Haus GmbH",b:"Fertighäuser",a:"Ludwig-Weber-Straße 18, 97789 Oberleichtersbach",url:"https://www.hanse-haus.de"}
];
function bbList(list){return `<div class="bb-list">${list.map(x=>`<div class="bb-row">
  <div class="bb-main"><b>${x.n}</b>${x.b?`<span class="bb-b">${x.b}</span>`:""}${x.c?`<span>${x.c}</span>`:""}${x.a?`<span>${x.a}</span>`:""}</div>
  <div class="bb-ct">${x.mail?`<a href="mailto:${x.mail}">${x.mail}</a>`:""}${x.tel?`<span>${x.tel}</span>`:""}${x.url?`<a href="${x.url}" target="_blank" rel="noopener">${x.url.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,"")} ↗</a>`:""}</div>
</div>`).join("")}</div>`;}

/* ---------- Media-Wall (Startseite) ---------- */
/* Media-Wall: je Instagram-Kanal der neueste Beitrag.
   Im Prototyp Beispieldaten; im echten Betrieb holt das ATV-Plugin die Beiträge täglich
   über die Instagram-API und speichert Bild + Text lokal (keine Verbindung der Besucher zu Instagram). */
const IG=[
  {h:"atv1845",l:"ATV 1845 · Verein",sc:"var(--ink)",t:"Save the date: Mitgliederversammlung im März – alle Infos auf der Website.",d:"vor 1 Tag"},
  {h:"atvleipzig_1.herren",l:"1. Herren",sc:"var(--sport-hockey)",t:"Hallensaison eröffnet! Danke an alle Fans für die Unterstützung am Wochenende.",d:"vor 2 Tagen"},
  {h:"1.damenatv1845",l:"1. Damen",sc:"var(--sport-hockey)",t:"Auswärtssieg in Berlin – weiter geht’s nächsten Samstag zu Hause.",d:"vor 3 Tagen"},
  {h:"2teherrenatv",l:"2. Herren",sc:"var(--sport-hockey)",t:"Trainingsauftakt in der Halle mit neuen Gesichtern im Kader.",d:"vor 5 Tagen"},
  {h:"2.damen_atv1845",l:"2. Damen",sc:"var(--sport-hockey)",t:"Spieltag in Dresden: Abfahrt 8 Uhr am Vereinsheim.",d:"vor 6 Tagen"}
];
const IG_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
function renderWall(){
  const w=document.getElementById("wall");if(!w)return;
  w.innerHTML=IG.map(x=>`<a class="ig card" href="https://www.instagram.com/${x.h}/" target="_blank" rel="noopener" style="--sc:${x.sc}">
    <div class="ig-head"><span class="ig-av">${IG_ICON}</span><span class="ig-who"><b>@${x.h}</b><span>${x.l}</span></span></div>
    <div class="ig-img"><span>Neuester Beitrag</span></div>
    <div class="ig-body"><p>${x.t}</p><span class="ig-meta">${x.d} · auf Instagram ansehen ↗</span></div>
  </a>`).join("");
}



/* ---------- Seiteninhalte in der Admin-Ansicht bearbeiten ----------
   Prototyp: Änderungen werden nur in diesem Browser gespeichert (localStorage, je Seite).
   Echte Seite: jede Kachel ist ein Block der WordPress-Seite; „Speichern“ schreibt über die REST-API. */
const PE_KEY="atv-seite:";
let peCur=null;
function peGet(k){try{return JSON.parse(localStorage.getItem(PE_KEY+k)||"null");}catch(e){return null;}}
function peSet(k,v){try{v?localStorage.setItem(PE_KEY+k,JSON.stringify(v)):localStorage.removeItem(PE_KEY+k);return true;}
  catch(e){alert("Speichern im Browser nicht möglich (Speicher voll oder gesperrt). Tipp: kleinere Bilder verwenden.");return false;}}
const peIsAdmin=()=>document.getElementById("admToggle").getAttribute("aria-pressed")==="true";
function peApply(n){
  peCur=n;const body=document.getElementById("pageBody");const saved=peGet(href(n));
  if(saved){
    if(saved.intro!=null){let p=body.querySelector(".page-head p");if(!p){p=document.createElement("p");body.querySelector(".page-head").appendChild(p);}p.innerHTML=saved.intro;}
    if(saved.blocks!=null){let c=body.querySelector(".pblocks");if(!c){c=document.createElement("div");c.className="pblocks";body.appendChild(c);}c.innerHTML=saved.blocks;}
  }
  peDecorate();
}
function peClean(el){const c=el.cloneNode(true);
  c.querySelectorAll(".pe-tools,.pe-bar").forEach(x=>x.remove());
  c.querySelectorAll("[contenteditable]").forEach(x=>x.removeAttribute("contenteditable"));
  c.querySelectorAll(".pe-editing").forEach(x=>x.classList.remove("pe-editing"));
  return c.innerHTML;}
function peSave(){
  const body=document.getElementById("pageBody");const c=body.querySelector(".pblocks");const p=body.querySelector(".page-head p");
  return peSet(href(peCur),{intro:p?peClean(p):null,blocks:c?peClean(c):null,t:Date.now()});
}
const PE_IC={edit:'<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"/></svg>',
  up:'<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',down:'<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  del:'<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg>'};
function peDecorate(){
  const body=document.getElementById("pageBody");if(!body||!peCur)return;
  body.querySelectorAll(".pe-tools,.pe-add,.pe-hint").forEach(x=>x.remove());
  body.querySelectorAll(".pe-host").forEach(x=>x.classList.remove("pe-host"));
  if(!peIsAdmin()){peStopEdit(false);return;}
  const saved=peGet(href(peCur));
  const hint=document.createElement("div");hint.className="pe-hint";
  hint.innerHTML=`<b>Admin-Ansicht:</b> Mit dem Stift an einer Kachel änderst du Überschrift und Text direkt auf der Seite. <span class="muted">Im Prototyp bleibt die Änderung nur in diesem Browser gespeichert.</span>${saved?' <button type="button" class="btn small ghost pe-reset">Seite zurücksetzen</button>':""}`;
  body.querySelector(".page-head").after(hint);
  const intro=body.querySelector(".page-head p");
  if(intro)peTools(body.querySelector(".page-head"),intro,false);
  body.querySelectorAll(".pblocks > .pblk").forEach(card=>{if(!card.querySelector("form"))peTools(card,card,true);});
  const add=document.createElement("button");add.type="button";add.className="btn small ghost pe-add";add.textContent="+ Kachel hinzufügen";
  const c=body.querySelector(".pblocks");(c||hint).after(add);
}
function peTools(host,target,movable){
  const t=document.createElement("div");t.className="pe-tools";t.contentEditable="false";
  t.innerHTML=`<button type="button" data-pe="edit" title="Bearbeiten">${PE_IC.edit}</button>`+(movable?`<button type="button" data-pe="up" title="Nach oben">${PE_IC.up}</button><button type="button" data-pe="down" title="Nach unten">${PE_IC.down}</button><button type="button" data-pe="del" title="Kachel löschen">${PE_IC.del}</button>`:"");
  t._target=target;host.classList.add("pe-host");movable?host.prepend(t):host.appendChild(t);
}
let peEditing=null,peBackup="";
function peStartEdit(el){
  if(peEditing)peStopEdit(true);
  peEditing=el;peBackup=el.innerHTML;
  el.classList.add("pe-editing");
  el.querySelectorAll(":scope > *:not(.pe-tools)").forEach(x=>x.contentEditable="true");
  if(el.tagName==="P")el.contentEditable="true";
  const bar=document.createElement("div");bar.className="pe-bar";bar.contentEditable="false";
  bar.innerHTML=`<button type="button" data-cmd="bold" title="Fett"><b>F</b></button><button type="button" data-cmd="italic" title="Kursiv"><i>K</i></button><button type="button" data-cmd="insertUnorderedList" title="Liste">• Liste</button><button type="button" data-cmd="link" title="Link">Link</button>${el.tagName==="P"?"":'<button type="button" data-cmd="img" title="Bild einfügen">Bild</button>'}<span class="sp"></span><button type="button" data-cmd="cancel" class="ghost">Abbrechen</button><button type="button" data-cmd="save" class="primary">Speichern</button>`;
  (el.tagName==="P"?el.parentElement:el).appendChild(bar);
  const f=el.querySelector('[contenteditable="true"]')||el;f.focus();
}
function peStopEdit(save){
  if(!peEditing)return;const el=peEditing;peEditing=null;
  document.querySelectorAll(".pe-bar").forEach(x=>x.remove());
  if(!save){el.innerHTML=peBackup;}
  el.classList.remove("pe-editing");el.removeAttribute("contenteditable");
  el.querySelectorAll("[contenteditable]").forEach(x=>x.removeAttribute("contenteditable"));
  if(save)peSave();
  peDecorate();
}
function peToast(t){let d=document.getElementById("peToast");if(!d){d=document.createElement("div");d.id="peToast";d.className="pe-toast";document.body.appendChild(d);}
  d.textContent=t;d.classList.add("on");clearTimeout(d._t);d._t=setTimeout(()=>d.classList.remove("on"),2200);}
document.addEventListener("mousedown",e=>{if(e.target.closest(".pe-bar button"))e.preventDefault();});
document.addEventListener("click",e=>{
  if(e.target.closest(".pe-editing a")&&!e.target.closest(".pe-tools,.pe-bar")){e.preventDefault();e.stopPropagation();return;}
  const tb=e.target.closest(".pe-tools button");
  if(tb){e.preventDefault();e.stopPropagation();const tgt=tb.parentElement._target;const card=tb.closest(".pblk");
    const a=tb.dataset.pe;
    if(a==="edit")peStartEdit(tgt);
    else if(a==="up"&&card.previousElementSibling){card.previousElementSibling.before(card);peSave();peDecorate();}
    else if(a==="down"&&card.nextElementSibling){card.nextElementSibling.after(card);peSave();peDecorate();}
    else if(a==="del"&&confirm("Diese Kachel löschen?")){card.remove();peSave();peDecorate();peToast("Kachel gelöscht");}
    return;}
  const bb=e.target.closest(".pe-bar button");
  if(bb){e.preventDefault();e.stopPropagation();const c=bb.dataset.cmd;
    if(c==="save"){peStopEdit(true);peToast("Gespeichert");}
    else if(c==="cancel")peStopEdit(false);
    else if(c==="link"){const u=prompt("Link-Adresse (https://… oder E-Mail):");if(u)document.execCommand("createLink",false,/^[^\s@]+@[^\s@]+$/.test(u)?"mailto:"+u:u);}
    else if(c==="img"){const inp=document.createElement("input");inp.type="file";inp.accept="image/*";
      inp.onchange=()=>{const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
        const k=Math.min(1,1200/im.width),cv=document.createElement("canvas");cv.width=im.width*k;cv.height=im.height*k;cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);
        const img=document.createElement("img");img.className="pimg";img.alt="";img.src=cv.toDataURL("image/jpeg",.82);
        const h=peEditing&&peEditing.querySelector("h3");h?h.before(img):peEditing.prepend(img);};im.src=r.result;};r.readAsDataURL(f);};inp.click();}
    else document.execCommand(c,false,null);
    return;}
  if(e.target.closest(".pe-add")){const body=document.getElementById("pageBody");let c=body.querySelector(".pblocks");
    if(!c){c=document.createElement("div");c.className="pblocks";body.appendChild(c);}
    const card=document.createElement("div");card.className="card pblk";card.innerHTML="<h3>Neue Kachel</h3><p>Text hier eingeben …</p>";c.appendChild(card);
    peSave();peDecorate();peStartEdit(card);const r=document.createRange();r.selectNodeContents(card.querySelector("h3"));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);return;}
  if(e.target.closest(".pe-reset")&&confirm("Alle Änderungen an dieser Seite verwerfen?")){peSet(href(peCur),null);renderPage(peCur);peToast("Seite zurückgesetzt");}
},true);
new MutationObserver(()=>peDecorate()).observe(document.getElementById("admToggle"),{attributes:true,attributeFilter:["aria-pressed"]});
/* ---------- Hell/Dunkel-Umschalter ---------- */
(function(){
  // Startet bei jedem Aufruf bewusst hell, unabhängig vom Systemmodus oder
  // einer früher im Browser gewählten Einstellung – kein Merken per localStorage.
  let theme="light";
  const seg=document.getElementById("themeSeg");
  function apply(){
    document.documentElement.setAttribute("data-theme",theme);
    [...seg.children].forEach(b=>b.classList.toggle("on", b.dataset.v===theme));
  }
  seg.addEventListener("click",e=>{
    const b=e.target.closest("button");if(!b)return;
    theme=b.dataset.v;apply();
  });
  apply();
})();

/* ---------- Admin toggle ---------- */
const admToggle=document.getElementById("admToggle");
function setAdmin(on){
  admToggle.setAttribute("aria-pressed",String(on));
  document.querySelectorAll(".admin-only").forEach(el=>el.hidden=!on);
  document.getElementById("loginBox").hidden=on;
  document.getElementById("adminArea").hidden=!on;
}
admToggle.addEventListener("click",()=>setAdmin(admToggle.getAttribute("aria-pressed")!=="true"));
document.getElementById("unlockBtn").addEventListener("click",()=>setAdmin(true));
document.querySelectorAll("[data-nav-admin]").forEach(b=>b.addEventListener("click",()=>{
  history.replaceState(null,"","#intern");showView("intern");
}));

/* ---------- Beiträge (Datenmodell; wird vom Editor in editor.js bearbeitet) ---------- */
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function fmtDate(iso){const p=parts(iso);return String(p.d).padStart(2,"0")+"."+String(p.m).padStart(2,"0")+"."+p.y;}
const POSTS=[
  {id:"p1",status:"published",example:true,type:"Vereinsnachricht",team:"Verein",date:"2026-08-28",sc:"var(--sport-hockey)",ic:"camp",
    title:"Schlenzer-Camp 2026: vier Tage, 90 Kinder, ein Verein",
    teaser:"Rückblick auf das Förderverein-Feriencamp – von der Ballschule bis zur Jugend U16.",
    blocks:[{id:1,type:"p",html:"Rückblick auf das Förderverein-Feriencamp – von der Ballschule bis zur Jugend U16."}]},
  {id:"p2",status:"published",example:true,type:"Spielbericht",team:"1. Herren",date:"2026-08-30",sc:"var(--red)",ic:"ball",
    title:"1. Herren starten mit Sieg gegen Cöthener HC in die Saison",
    teaser:"Spielbericht zum 1:0-Auftakt der Regionalliga Herren Ost am Gerhard-Langner-Weg.",
    blocks:[{id:2,type:"p",html:"Spielbericht zum 1:0-Auftakt der Regionalliga Herren Ost am Gerhard-Langner-Weg."}]},
  {id:"p3",status:"published",example:true,type:"Vereinsnachricht",team:"Verein",date:"2026-09-15",sc:"var(--ink)",ic:"cal",
    title:"Neue Trainingszeiten für die Jugend U14",
    teaser:"Ab Oktober trainieren die wU14 und mU14 dienstags gemeinsam auf dem Kleinfeld.",
    blocks:[{id:3,type:"p",html:"Ab Oktober trainieren die wU14 und mU14 dienstags gemeinsam auf dem Kleinfeld."}]}
];
const ICONS={camp:'<path d="M3 20l9-15 9 15H3z"/><path d="M12 5v15"/>',ball:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'};
function postThumb(p){
  if(p.thumb)return {src:p.thumb};
  for(const b of p.blocks){
    if(b.type==="img"&&b.src)return b;
    if(b.type==="gallery"&&b.items.length)return b.items[0];
  }
  return null;
}
function postTeaser(p){
  if(p.teaser&&p.teaser.trim())return p.teaser.trim();
  if(p.excerpt)return p.excerpt;
  for(const b of p.blocks){
    if(b.type==="p"){
      const t=new DOMParser().parseFromString(b.html,"text/html").body.textContent.trim();
      if(t)return t.length>150?t.slice(0,147).trimEnd()+"…":t;
    }
  }
  return "";
}
function postCard(p){
  const th=postThumb(p);
  const el=document.createElement("a");el.className="card post";el.href="#beitrag-"+p.id;
  el.innerHTML=`<div class="img" style="--sc:${p.sc||"var(--red)"}">${th
    ?`<img src="${esc(th.src)}" alt="" loading="lazy">`
    :`<div class="ic"><svg viewBox="0 0 24 24">${ICONS[p.ic||"ball"]}</svg></div>`}</div>
    <div class="body"><div class="meta">${p.example?'<span class="chip beispiel">Beispiel</span>':""}<span>${esc(p.team)}</span><span>${fmtDate(p.date)}</span></div>
    <h3>${esc(p.title)}</h3><p>${esc(postTeaser(p))}</p></div>`;
  return el;
}
const publishedPosts=()=>POSTS.filter(p=>p.status==="published").sort((a,b)=>b.date.localeCompare(a.date));
function renderBerichte(){
  const wrap=document.getElementById("berichte");
  wrap.innerHTML="";
  publishedPosts().slice(0,6).forEach(p=>wrap.appendChild(postCard(p)));
}
/* ---------- Meldungen: Archiv mit Filter (später = WordPress-Kategorie-/Archivansicht) ---------- */
/* Sportart eines Beitrags: p.sport, sonst aus der Mannschaft abgeleitet (Hockey-Teams, Abteilungsnamen), sonst "verein" */
function postSport(p){
  if(p.sport)return p.sport;
  const t=(p.team||"").trim();
  if(TEAMS.some(x=>x.t===t)||/^[mw]U\d+/i.test(t)||/Damen|Herren|Hockey/i.test(t))return "hockey";
  const k=t.toLowerCase();
  return SPORT_META[k]?k:"verein";
}
const sportName=k=>k==="verein"?"Verein":(SPORT_META[k]?SPORT_META[k].n:k);
const NW_STEP=12;
const NW_TEAM_ORDER=["1. Damen","2. Damen","3. Damen","1. Herren","2. Herren","Hockey Erwachsene","mU18","wU18","mU16","wU16","mU14","wU14","mU12","wU12","mU10","wU10","U8","Minis","Elternhockey"];
const NW={sport:"alle",team:"alle",year:"alle",q:"",n:NW_STEP};
function nwFiltered(ignore){
  const q=NW.q.trim().toLowerCase();
  return publishedPosts().filter(p=>
    (ignore==="sport"||NW.sport==="alle"||postSport(p)===NW.sport)&&
    (ignore==="team"||NW.team==="alle"||(p.teams||[p.team]).includes(NW.team))&&
    (ignore==="year"||NW.year==="alle"||p.date.slice(0,4)===NW.year)&&
    (!q||(p.title+" "+postTeaser(p)+" "+p.team).toLowerCase().includes(q)));
}
function renderNews(){
  const all=publishedPosts();
  const sports=["alle",...[...new Set(all.map(postSport))].sort((a,b)=>(a==="verein")-(b==="verein")||SPORT_KEYS.indexOf(a)-SPORT_KEYS.indexOf(b))];
  if(!sports.includes(NW.sport))NW.sport="alle";
  document.getElementById("nwSport").innerHTML=`<div class="seg nw-seg">${sports.map(k=>
    `<button type="button" data-v="${k}" class="${NW.sport===k?"on":""}">${k==="alle"?"Alle":sportName(k)}</button>`).join("")}</div>`;
  const inSport=nwFiltered("team").flatMap(p=>p.teams||[p.team]);
  const ord=t=>{const i=NW_TEAM_ORDER.indexOf(t);return i<0?99:i;};
  const teams=[...new Set(inSport)].sort((a,b)=>ord(a)-ord(b)||a.localeCompare(b,"de"));
  if(NW.team!=="alle"&&!teams.includes(NW.team))NW.team="alle";
  const tSel=document.getElementById("nwTeam");
  tSel.innerHTML=`<option value="alle">Alle Mannschaften</option>`+teams.map(t=>`<option${t===NW.team?" selected":""}>${esc(t)}</option>`).join("");
  tSel.hidden=teams.length<2&&NW.team==="alle";
  const years=[...new Set(nwFiltered("year").map(p=>p.date.slice(0,4)))].sort().reverse();
  if(NW.year!=="alle"&&!years.includes(NW.year))NW.year="alle";
  document.getElementById("nwYear").innerHTML=`<option value="alle">Alle Jahre</option>`+years.map(y=>`<option${y===NW.year?" selected":""}>${y}</option>`).join("");
  const sIn=document.getElementById("nwSearch");if(sIn.value!==NW.q)sIn.value=NW.q;
  const list=nwFiltered();
  document.getElementById("nwCount").innerHTML=`<b>${list.length}</b> ${list.length===1?"Meldung":"Meldungen"}`;
  const wrap=document.getElementById("nwList");wrap.innerHTML="";
  if(!list.length)wrap.innerHTML=`<div class="card pblk" style="grid-column:1/-1"><p>Keine Meldungen für diese Auswahl.</p></div>`;
  list.slice(0,NW.n).forEach(p=>wrap.appendChild(postCard(p)));
  const more=document.getElementById("nwMore");
  more.hidden=list.length<=NW.n;
  more.textContent=`Mehr laden (${Math.min(NW_STEP,list.length-NW.n)} von ${list.length-NW.n} weiteren)`;
}
document.getElementById("nwSport").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;NW.sport=b.dataset.v;NW.team="alle";NW.n=NW_STEP;renderNews();});
document.getElementById("nwTeam").addEventListener("change",e=>{NW.team=e.target.value;NW.n=NW_STEP;renderNews();});
document.getElementById("nwYear").addEventListener("change",e=>{NW.year=e.target.value;NW.n=NW_STEP;renderNews();});
document.getElementById("nwSearch").addEventListener("input",e=>{NW.q=e.target.value;NW.n=NW_STEP;renderNews();});
document.getElementById("nwMore").addEventListener("click",()=>{NW.n+=NW_STEP;renderNews();});
/* Sportart-Seiten: die neuesten 3 Meldungen der Abteilung */
function sportNewsBlock(sport,name){
  const list=publishedPosts().filter(p=>postSport(p)===sport).slice(0,3);
  const items=list.length?`<ul class="sn-list">${list.map(p=>`<li><a href="#beitrag-${p.id}"><span class="muted">${fmtDate(p.date)} · ${esc(p.team)}</span><b>${esc(p.title)}</b></a></li>`).join("")}</ul>`
    :`<p>Noch keine Meldungen der Abteilung ${esc(name)}.</p>`;
  return `<div class="card pblk"><h3>Aktuelles aus der Abteilung</h3>${items}<a class="btn small ghost" href="#meldungen/${sport}" data-nav>Alle Meldungen ${esc(name)} →</a></div>`;
}
renderBerichte();

/* ---------- Vereinstermine: speist Aktuelles UND Kalender ---------- */
const EVENTS=[
  {d:"2027-03-19",time:"19:00",t:"Mitgliederversammlung",venue:"Vereinsheim",beispiel:true},
  {d:"2026-12-12",time:"10:00",t:"Vereinsflohmarkt",venue:"Vereinsgelände",beispiel:true},
  {d:"2027-06-25",time:"",t:"ATV-Schlenzer-Camp 2027",venue:"Anmeldung ab Februar",beispiel:true}
];
function renderEventsWidget(){
  const wrap=document.getElementById("events");if(!wrap)return;
  wrap.innerHTML="";
  EVENTS.filter(e=>e.d>=TODAY).sort((a,b)=>a.d.localeCompare(b.d)).forEach(e=>{
    const p=parts(e.d);
    const row=document.createElement("div");row.className="ev-row";
    row.innerHTML=`<div class="ev-date"><div class="d">${p.d}</div><div class="m">${MOA[p.m-1]}</div></div>
      <div><h4>${e.t}${e.beispiel?' <span class="chip beispiel" style="margin-left:4px">Beispiel</span>':''}</h4>
      <div class="muted">${e.venue}${e.time?" · "+e.time+" Uhr":""}</div></div>`;
    wrap.appendChild(row);
  });
}
/* Startseite: Spiele und Vereinstermine gemeinsam, chronologisch */
function renderUpcoming(){
  const wrap=document.getElementById("nextgames");if(!wrap)return;
  const games=GAMES.filter(g=>g.date>=TODAY).map(g=>({d:g.date,time:g.time,kind:"Spiel · "+g.team,
    m:(/atv/i.test(g.home)?`<span class="atv">${g.home}</span>`:g.home)+" – "+(/atv/i.test(g.away)?`<span class="atv">${g.away}</span>`:g.away),
    l:g.liga+" · "+(g.isHome?"Heim":"Auswärts"),ev:false}));
  const evs=EVENTS.filter(e=>e.d>=TODAY).map(e=>({d:e.d,time:e.time,kind:"Verein",m:e.t,l:e.venue,ev:true}));
  wrap.innerHTML="";
  games.slice().sort((a,b)=>a.d.localeCompare(b.d)).slice(0,5).concat(evs)
    .sort((a,b)=>a.d.localeCompare(b.d)).slice(0,7).forEach(x=>{
      const p=parts(x.d);const el=document.createElement("div");el.className="ng"+(x.ev?" ev":"");
      el.innerHTML=`<span class="kind">${x.kind}</span><div class="d">${WD[p.wd]}, ${p.d}. ${MOA[p.m-1]}${x.time?" · "+x.time:""}</div>
        <div class="m">${x.m}</div><div class="l">${x.l}</div>`;
      wrap.appendChild(el);
    });
}
function renderEventPreview(){
  const wrap=document.getElementById("eventPreview");if(!wrap)return;
  wrap.innerHTML="";
  EVENTS.filter(e=>e.d>=TODAY).sort((a,b)=>a.d.localeCompare(b.d)).forEach(e=>{
    const p=parts(e.d);
    const row=document.createElement("div");row.className="ev-row";
    row.innerHTML=`<div class="ev-date"><div class="d">${p.d}</div><div class="m">${MOA[p.m-1]}</div></div>
      <div><h4>${e.t}${e.beispiel?' <span class="chip beispiel" style="margin-left:4px">Beispiel</span>':''}</h4>
      <div class="muted">${e.venue}${e.time?" · "+e.time+" Uhr":""}</div></div>`;
    wrap.appendChild(row);
  });
}
renderEventsWidget();
renderEventPreview();
renderUpcoming();

/* ---------- Spielplan ---------- */
const teamSel=document.getElementById("team");
["Damen","Herren","Jugend"].forEach(group=>{
  const items=TEAMS.filter(x=>x.group===group);
  if(!items.length)return;
  const og=document.createElement("optgroup");og.label=group;
  items.forEach(x=>{
    const o=document.createElement("option");o.value=x.t;o.textContent=x.t;og.appendChild(o);
    // Stellt eine Altersklasse mehrere Teams (z. B. "mU12 I", "mU12 II"),
    // diese zusätzlich einzeln anbieten. "mU12" zeigt alle zusammen.
    [...new Set(GAMES.flatMap(g=>g.teams||[g.team]).filter(t=>t&&t.startsWith(x.t+" ")))].sort().forEach(t=>{
      const so=document.createElement("option");so.value=t;so.textContent="\u00a0\u00a0"+t;og.appendChild(so);
    });
  });
  teamSel.appendChild(og);
});
const state={bereich:"alle",geschlecht:"alle",heim:"alle",art:"alle",team:"alle",q:""};
function seg(id,key){document.getElementById(id).addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  [...e.currentTarget.children].forEach(x=>x.classList.remove("on"));b.classList.add("on");
  state[key]=b.dataset.v;renderSpielplan();});}
// Nur noch Heim/Auswärts, Team und Suche (03.12.2026); Bereich/Geschlecht/Art bleiben fest auf "alle".
seg("segHeim","heim");
teamSel.addEventListener("change",e=>{state.team=e.target.value;renderSpielplan();});
document.getElementById("q").addEventListener("input",e=>{state.q=e.target.value.toLowerCase();renderSpielplan();});

function renderSpielplan(){
  const gameFiltersActive = state.bereich!=="alle"||state.geschlecht!=="alle"||state.heim!=="alle"||state.art!=="alle"||state.team!=="alle";
  const gameRows=GAMES.filter(g=>{
    if(g.date<TODAY)return false;   // bereits gespielte Partien ausblenden
    if(state.bereich!=="alle"&&g.bereich!==state.bereich)return false;
    if(state.geschlecht!=="alle"&&g.gender!==state.geschlecht)return false;
    if(state.heim==="home"&&!g.isHome)return false;
    if(state.heim==="away"&&g.isHome)return false;
    if(state.art!=="alle"&&g.art!==state.art)return false;
    if(state.team!=="alle"&&!(g.teams||[g.team]).some(t=>t===state.team||(t||"").startsWith(state.team+" ")))return false;
    if(state.q){const s=(g.home+" "+g.away+" "+g.liga).toLowerCase();if(!s.includes(state.q))return false;}
    return true;
  }).map(g=>Object.assign({_type:"spiel",_date:g.date},g));
  // Vereinseigene Termine (Mitgliederversammlung, Flohmarkt …) sind nicht an ein Team
  // gebunden – sie laufen nur mit, solange kein team-/spielspezifischer Filter aktiv ist.
  const eventRows = gameFiltersActive ? [] : EVENTS.filter(e=>{
    if(e.d<TODAY)return false;   // vergangene Vereinstermine ausblenden
    if(state.q){return e.t.toLowerCase().includes(state.q);}
    return true;
  }).map(e=>Object.assign({_type:"verein",_date:e.d},e));
  const rows=[...gameRows,...eventRows];

  const nh=gameRows.filter(g=>g.isHome).length, na=gameRows.length-nh;
  document.getElementById("count").innerHTML = gameRows.length
    ? `<b>${rows.length}</b> Termine · <b>${nh}</b> Heim · <b>${na}</b> Auswärts`
    : `<b>${rows.length}</b> Termine`;

  const list=document.getElementById("list");list.innerHTML="";
  const jugendAuswahl = state.bereich==="Jugend" || TEAM_GROUP[state.team]==="Jugend";
  if(jugendAuswahl && !rows.length){
    list.innerHTML='<div class="card empty">Für die Jugend U12–U16 sind noch keine Termine veröffentlicht. Sobald der Verband die Hallenrunde ansetzt, erscheinen sie hier automatisch.</div>';
    return;
  }
  if(!rows.length){list.innerHTML='<div class="card empty">Keine Termine für diese Auswahl.</div>';return;}
  let curMonth=null,card=null;
  rows.sort((a,b)=>a._date.localeCompare(b._date)).forEach(item=>{
    const p=parts(item._date);const mk=p.y+"-"+p.m;
    if(mk!==curMonth){curMonth=mk;
      const h=document.createElement("div");h.className="month-h";h.textContent=MO[p.m-1]+" "+p.y;list.appendChild(h);
      card=document.createElement("div");card.className="card";list.appendChild(card);}
    const el=document.createElement("div");
    if(item._type==="spiel"){
      const g=item;
      const home=/atv/i.test(g.home)?`<span class="atv">${g.home}</span>`:g.home;
      const away=/atv/i.test(g.away)?`<span class="atv">${g.away}</span>`:g.away;
      const timeH=g.time?g.time+" Uhr":'<span class="muted">Zeit offen</span>';
      const venueH=g.venue==="noch offen"?'<span class="muted">Ort offen</span>':g.venue;
      const artTag=g.art==="Halle"?'<span class="tag-art halle">🏛 Halle</span>':'<span class="tag-art feld">🌿 Feld</span>';
      el.className="game "+(g.art==="Halle"?"halle":"feld");
      el.innerHTML=`
        <div class="gdate"><div class="wd">${WD[p.wd]}</div><div class="d">${p.d}</div><div class="mo">${MOA[p.m-1]}</div></div>
        <div class="gmid"><div class="gmatch">${home} – ${away}</div>
          <div class="gmeta">${artTag}<span class="chip">${g.liga}</span>
            <span>🕑 ${timeH}</span><span>📍 ${venueH}</span></div></div>
        <div class="gright"><span class="pill ${g.isHome?'home':'away'}">${g.isHome?'Heim':'Auswärts'}</span></div>`;
    } else {
      const e=item;
      const timeH=e.time?e.time+" Uhr":'<span class="muted">Zeit offen</span>';
      el.className="game verein";
      el.innerHTML=`
        <div class="gdate"><div class="wd">${WD[p.wd]}</div><div class="d">${p.d}</div><div class="mo">${MOA[p.m-1]}</div></div>
        <div class="gmid"><div class="gmatch">${e.postId?`<a href="#beitrag-${e.postId}">${esc(e.t)}</a>`:e.t}</div>
          <div class="gmeta">${e.beispiel?'<span class="chip beispiel">Beispiel</span>':''}
            <span>🕑 ${timeH}</span><span>📍 ${e.venue||'—'}</span></div></div>
        <div class="gright"><span class="pill verein">Vereinstermin</span></div>`;
    }
    card.appendChild(el);
  });
}
renderSpielplan();

/* ---------- Admin-Demo: eigenen Kalendertermin ergänzen ---------- */
document.getElementById("eventForm").addEventListener("submit",e=>{
  e.preventDefault();
  const title=document.getElementById("etitle").value.trim();
  if(!title)return;
  EVENTS.push({
    d:document.getElementById("edate").value||TODAY,
    time:document.getElementById("etime").value.trim(),
    t:title,
    venue:document.getElementById("evenue").value.trim(),
    beispiel:false
  });
  renderEventsWidget();
  renderEventPreview();
  renderSpielplan();
  const c=document.getElementById("econfirm");c.classList.add("show");
  setTimeout(()=>c.classList.remove("show"),3200);
  e.target.reset();document.getElementById("edate").value="2026-10-01";
});

/* ---------- Sportarten-Stammdaten (Beschreibung, Farbe, Icon) ---------- */
const SPORT=[
  {n:"Tennis",m:164,sc:"var(--sport-tennis)",p:"Breiten- und Leistungssport auf acht Plätzen – von Jugendtraining bis Punktspielmannschaften.",ic:'<circle cx="12" cy="12" r="9"/><path d="M4 7c4 3 12 3 16 0M4 17c4-3 12-3 16 0"/>'},
  {n:"Frisbee",m:52,sc:"var(--sport-frisbee)",p:"Ultimate Frisbee für Einsteiger:innen und Liga-Teams – Fairplay inklusive.",ic:'<circle cx="12" cy="12" r="8"/>'},
  {n:"Gymnastik",m:60,sc:"var(--sport-gym)",p:"Beweglichkeit, Haltung und Ausdauer in Kursen für jedes Alter.",ic:'<circle cx="12" cy="5" r="2"/><path d="M12 7v7l-4 6M12 14l4 6M6 11l6-1 6 2"/>'},
  {n:"Lacrosse",m:48,sc:"var(--sport-lacrosse)",p:"Der schnellste Mannschaftssport auf dem Rasen – Schläger und Technik werden gestellt.",ic:'<path d="M5 19L19 5"/><circle cx="19" cy="5" r="3"/>'},
  {n:"Volleyball",m:33,sc:"var(--sport-volley)",p:"Hallen-Volleyball für alle Spielstärken, plus „Rent a Beach“ im Sommer.",ic:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 010 18M3 12h18"/>'},
  {n:"Padel",m:null,sc:"var(--sport-padel)",p:"Neue Trendsportart im Aufbau – erste Plätze und Schnupperstunden in Planung.",ic:'<rect x="5" y="4" width="14" height="16" rx="3"/><path d="M12 4v16"/>'}
];
buildSite();

/* Beitragseditor, Artikelansicht und Init (showView) stehen in editor.js */
