// Datenschutzerklärung (German is the authoritative version).
// Each section: { title, blocks: [ string | { list: [...] } ] }
// Keep PRIVACY_UPDATED in sync when the text changes.

export const PRIVACY_UPDATED = '20.12.2026';

export const privacySections = [
  {
    title: '1. Verantwortlicher',
    blocks: [
      'Verantwortlich für die Datenverarbeitung auf dieser Website und im Rahmen der Vereinsarbeit im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:',
      'Phoenix Athletics e.V.\nCurd-Jürgens-Str. 23\n89231 Neu-Ulm\nE-Mail: info@phoenix-athletics.de',
      'Der Verein wird gemäß § 26 BGB durch den Vorstand vertreten (siehe Impressum). Ein Datenschutzbeauftragter ist nicht benannt, da die gesetzlichen Voraussetzungen hierfür (§ 38 BDSG) nicht vorliegen. Bei Fragen zum Datenschutz wende dich bitte an die oben genannte E-Mail-Adresse.',
    ],
  },
  {
    title: '2. Grundsätze und Rechtsgrundlagen',
    blocks: [
      'Wir verarbeiten personenbezogene Daten nur, soweit dies für den Betrieb dieser Website, die Durchführung des Vereinslebens und die Erfüllung gesetzlicher Pflichten erforderlich ist. Rechtsgrundlagen sind insbesondere:',
      {
        list: [
          'Art. 6 Abs. 1 lit. a DSGVO – Einwilligung (z. B. für Fotos oder freiwillige Angaben),',
          'Art. 6 Abs. 1 lit. b DSGVO – Vertrag bzw. Mitgliedschaftsverhältnis (Satzung, Beitragsordnung, Buchungen),',
          'Art. 6 Abs. 1 lit. c DSGVO – rechtliche Verpflichtung (z. B. steuer- und handelsrechtliche Aufbewahrungspflichten),',
          'Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse (z. B. sicherer Betrieb der Website, Öffentlichkeitsarbeit des Vereins),',
          'Art. 9 Abs. 2 lit. a DSGVO – ausdrückliche Einwilligung bei Gesundheitsdaten.',
        ],
      },
      'Soweit Informationen im Endgerät gespeichert oder ausgelesen werden, erfolgt dies auf Grundlage von § 25 TDDDG – entweder mit Einwilligung oder weil es für einen ausdrücklich gewünschten Dienst unbedingt erforderlich ist.',
    ],
  },
  {
    title: '3. Hosting und Server-Logfiles',
    blocks: [
      'Diese Website wird über GitHub Pages bereitgestellt. Anbieter ist die GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf der Website verarbeitet GitHub technisch notwendige Daten, insbesondere:',
      {
        list: [
          'IP-Adresse des anfragenden Geräts,',
          'Datum und Uhrzeit des Zugriffs,',
          'aufgerufene Seite bzw. Datei und übertragene Datenmenge,',
          'Referrer-URL, Browsertyp und Betriebssystem.',
        ],
      },
      'Die Verarbeitung erfolgt, um die Website auszuliefern und ihre Sicherheit und Stabilität zu gewährleisten (Art. 6 Abs. 1 lit. f DSGVO). Eine Übermittlung in die USA ist möglich. GitHub ist unter dem EU-US Data Privacy Framework zertifiziert (Angemessenheitsbeschluss der EU-Kommission, Art. 45 DSGVO). Weitere Informationen: https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement',
      'Die Verbindung zu dieser Website ist per TLS (HTTPS) verschlüsselt.',
    ],
  },
  {
    title: '4. Keine Cookies, kein Tracking, lokale Schriftarten',
    blocks: [
      'Wir selbst setzen auf dieser Website keine Cookies und verwenden keine Analyse- oder Tracking-Werkzeuge (z. B. kein Google Analytics, keine Werbe-Pixel).',
      'Die verwendeten Schriftarten (Inter, Barlow Condensed) sowie alle Fotos und Videos werden direkt von unserem Webserver geladen. Es findet dabei keine Verbindung zu Servern von Google oder anderen Schriftanbietern statt.',
    ],
  },
  {
    title: '5. Kursplan und Buchung über Booklyfit',
    blocks: [
      'In unserem Kursplan binden wir den Live-Stundenplan der Buchungsplattform Booklyfit ein. Hierzu wird beim Aufruf der Startseite ein Skript von app.booklyfit.de geladen. Dabei werden technisch notwendige Daten (insbesondere deine IP-Adresse, Datum und Uhrzeit sowie Browserinformationen) an den Betreiber von Booklyfit übermittelt. Die Einbindung erfolgt, um dir den aktuellen Kursplan direkt anzeigen zu können (Art. 6 Abs. 1 lit. f DSGVO).',
      'Registrierung, Kursbuchungen und Teilnahmen (inkl. Drop-ins) laufen über Booklyfit. Die dort eingegebenen Daten (z. B. Name, E-Mail-Adresse, gebuchte Kurse) verarbeiten wir zur Organisation des Trainingsbetriebs (Art. 6 Abs. 1 lit. b DSGVO). Booklyfit ist für uns als Auftragsverarbeiter tätig (Art. 28 DSGVO). Für die Nutzung der Plattform selbst gilt ergänzend die Datenschutzerklärung von Booklyfit: https://app.booklyfit.de',
    ],
  },
  {
    title: '6. Spendenformular (Google Forms)',
    blocks: [
      'Für Spenden und Unterstützungsangebote verlinken wir auf ein Formular bei Google Forms. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Erst wenn du den Link anklickst, wirst du zu Google weitergeleitet; die dort eingegebenen Daten (z. B. Name, Kontaktdaten, Angaben zur Unterstützung) verwenden wir ausschließlich zur Bearbeitung deines Anliegens und ggf. zur Ausstellung einer Zuwendungsbestätigung (Art. 6 Abs. 1 lit. b und c DSGVO).',
      'Google kann Daten auch in die USA übermitteln; Google LLC ist unter dem EU-US Data Privacy Framework zertifiziert. Informationen zum Datenschutz bei Google: https://policies.google.com/privacy',
    ],
  },
  {
    title: '7. Externe Links (Instagram, Google Maps, Apple Maps)',
    blocks: [
      'Unsere Website enthält einfache Links zu Instagram sowie zu Routenplanern (Google Maps, Apple Maps). Es werden keine Inhalte dieser Dienste eingebettet. Erst wenn du einen Link anklickst, verlässt du unsere Website und der jeweilige Anbieter verarbeitet deine Daten in eigener Verantwortung:',
      {
        list: [
          'Instagram: Meta Platforms Ireland Ltd., Merrion Road, Dublin 4, D04 X2K5, Irland – https://privacycenter.instagram.com/policy',
          'Google Maps: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland – https://policies.google.com/privacy',
          'Apple Maps: Apple Distribution International Ltd., Hollyhill Industrial Estate, Hollyhill, Cork, Irland – https://www.apple.com/de/legal/privacy/',
        ],
      },
    ],
  },
  {
    title: '8. Unser Instagram-Auftritt',
    blocks: [
      'Wir betreiben einen Instagram-Account (@phoenixathletics.ev), um über das Vereinsleben zu informieren (Art. 6 Abs. 1 lit. f DSGVO). Für die von Meta bereitgestellten Statistiken (Insights) sind wir gemeinsam mit Meta verantwortlich (Art. 26 DSGVO). Meta hat sich in einer Vereinbarung verpflichtet, die primäre Verantwortung für diese Verarbeitung zu übernehmen und Betroffenenrechte zu erfüllen: https://www.facebook.com/legal/terms/page_controller_addendum',
      'Wenn du uns über Instagram Nachrichten schickst, verarbeiten wir diese zur Beantwortung deines Anliegens.',
    ],
  },
  {
    title: '9. Kontakt per E-Mail',
    blocks: [
      'Wenn du uns per E-Mail kontaktierst, verarbeiten wir deine E-Mail-Adresse, deinen Namen und den Inhalt deiner Nachricht, um dein Anliegen zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO bei Anfragen zu Mitgliedschaft und Training, sonst Art. 6 Abs. 1 lit. f DSGVO). Die Daten werden gelöscht, sobald das Anliegen erledigt ist und keine Aufbewahrungspflichten entgegenstehen.',
    ],
  },
  {
    title: '10. Mitgliedschaft und Vereinsverwaltung',
    blocks: [
      'Für die Aufnahme und Verwaltung von Mitgliedern (§§ 4–7 der Satzung, Beitragsordnung) verarbeiten wir insbesondere folgende Daten:',
      {
        list: [
          'Stammdaten: Name, Anschrift, Telefonnummer, E-Mail-Adresse sowie – soweit im Aufnahmeantrag abgefragt – Geburtsdatum,',
          'Angaben zur Mitgliedschaft: Mitgliedsart (aktiv, passiv, Ehrenmitglied), Eintritts- und Austrittsdatum, Wechsel der Mitgliedsart, Funktionen im Verein,',
          'Zahlungsdaten: Bankverbindung (IBAN, Kontoinhaber) und SEPA-Lastschriftmandat, Beitrags- und Zahlungshistorie, Drop-in-Gebühren,',
          'Nachweise für Ermäßigungen (z. B. Studierenden-, Ausbildungs- oder Sozialpass-Nachweis),',
          'bei Minderjährigen: Name und Kontaktdaten der gesetzlichen Vertreter,',
          'Angaben zur Trainingsteilnahme und zu Buchungen.',
        ],
      },
      'Rechtsgrundlage ist das Mitgliedschaftsverhältnis nach Satzung (Art. 6 Abs. 1 lit. b DSGVO). Ohne diese Angaben ist eine Mitgliedschaft nicht möglich. Mitglieder sind nach § 6 Abs. 4 der Satzung verpflichtet, Änderungen ihrer Kontaktdaten mitzuteilen.',
      'Zugriff auf die Daten haben nur die Mitglieder des Vorstands sowie Personen, die sie für ihre Vereinsaufgabe benötigen (z. B. Kassenwart, Rechnungsprüfer im Rahmen der Prüfung nach § 23 der Satzung, Übungsleiter für Teilnehmerlisten). Eine Weitergabe an Dritte erfolgt nur, soweit erforderlich: an Kreditinstitute zum Beitragseinzug, an Versicherungen im Schadensfall (§ 24 Abs. 4 der Satzung), an Steuerberater bzw. Finanzbehörden sowie an Behörden oder Zuschussgeber, soweit dies gesetzlich vorgeschrieben oder für Fördermittel erforderlich ist.',
      'Nach Ende der Mitgliedschaft löschen wir die Daten, sobald sie nicht mehr benötigt werden. Daten, die steuer- oder handelsrechtlichen Aufbewahrungspflichten unterliegen (insbesondere Buchungsbelege und Beitragsunterlagen nach § 147 AO), bewahren wir bis zum Ablauf der gesetzlichen Fristen (bis zu zehn Jahre) auf (Art. 6 Abs. 1 lit. c DSGVO).',
    ],
  },
  {
    title: '11. Gesundheitsdaten',
    blocks: [
      'Gesundheitsangaben sind besonders geschützt. Wir verarbeiten sie nur, wenn du sie uns freiwillig mitteilst, zum Beispiel:',
      {
        list: [
          'Hinweise auf Verletzungen oder Einschränkungen an Übungsleiter, damit das Training angepasst werden kann,',
          'Angaben in einem Antrag auf Beitragsruhe in Härtefällen (z. B. längere Krankheit oder Schwangerschaft, § 5 Abs. 3 Beitragsordnung).',
        ],
      },
      'Rechtsgrundlage ist deine ausdrückliche Einwilligung (Art. 9 Abs. 2 lit. a DSGVO), die du jederzeit widerrufen kannst. Wir verwenden diese Angaben nur für den jeweiligen Zweck, geben sie nicht weiter und löschen sie, sobald sie nicht mehr erforderlich sind.',
    ],
  },
  {
    title: '12. Fotos und Videos',
    blocks: [
      'Auf dieser Website und auf Instagram zeigen wir Fotos und Videos aus Training, Wettkämpfen und Vereinsveranstaltungen. Aufnahmen, auf denen einzelne Personen erkennbar im Mittelpunkt stehen (z. B. Porträts von Vorstand und Coaches), veröffentlichen wir nur mit Einwilligung der abgebildeten Personen (Art. 6 Abs. 1 lit. a DSGVO), bei Minderjährigen mit Einwilligung der gesetzlichen Vertreter. Übersichtsaufnahmen von Veranstaltungen veröffentlichen wir im Rahmen unserer Öffentlichkeitsarbeit (Art. 6 Abs. 1 lit. f DSGVO); unbeteiligte Personen machen wir nach Möglichkeit unkenntlich.',
      'Wenn du auf einer Aufnahme zu sehen bist und diese entfernt haben möchtest, schreib uns an info@phoenix-athletics.de. Wir entfernen die Aufnahme dann zeitnah von der Website und unseren Kanälen.',
    ],
  },
  {
    title: '13. Deine Rechte',
    blocks: [
      'Du hast im Rahmen der gesetzlichen Vorgaben jederzeit das Recht auf:',
      {
        list: [
          'Auskunft über deine gespeicherten Daten (Art. 15 DSGVO),',
          'Berichtigung unrichtiger Daten (Art. 16 DSGVO),',
          'Löschung (Art. 17 DSGVO) und Einschränkung der Verarbeitung (Art. 18 DSGVO),',
          'Datenübertragbarkeit (Art. 20 DSGVO),',
          'Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO),',
          'Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO).',
        ],
      },
      'Eine formlose Nachricht an info@phoenix-athletics.de genügt.',
      'Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren. Für uns zuständig ist das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach, https://www.lda.bayern.de',
    ],
  },
  {
    title: '14. Automatisierte Entscheidungen und Änderungen',
    blocks: [
      'Eine automatisierte Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO) findet nicht statt.',
      'Wir passen diese Datenschutzerklärung an, wenn sich unsere Website, unsere Abläufe oder die Rechtslage ändern. Es gilt jeweils die hier veröffentlichte Fassung.',
    ],
  },
];
