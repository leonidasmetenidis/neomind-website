// Legal documents (Privacy Policy and Terms of Service) for both languages.
// The privacy/ and terms/ pages render their body from here via renderLegal()
// in main.js, so the full text lives in one place and stays in sync across EN
// and DE. Each section's body is an HTML string (paragraphs and lists); the
// surrounding markup and styling come from the .legal__doc rules in styles.css.
window.LEGAL_CONTENT = {
  privacy: {
    meta: {
      updated: {
        en: 'Last updated: 26 December 2026 · Effective date: 26 December 2026',
        de: 'Zuletzt aktualisiert: 26. Dezember 2026 · Gültig ab: 26. Dezember 2026',
      },
      note: {
        en: 'This Privacy Policy is drafted to align with the EU General Data Protection Regulation (GDPR), the German Federal Data Protection Act (BDSG), and the German Telecommunications Digital Services Data Protection Act (TDDDG). Some sections describe third-party services that may not be active yet. Services that require your consent (in particular the analytics and advertising tools listed in Section 11) are only used after you have given consent, which can be withdrawn at any time.',
        de: 'Diese Datenschutzerklärung ist darauf ausgerichtet, im Einklang mit der EU-Datenschutz-Grundverordnung (DSGVO), dem Bundesdatenschutzgesetz (BDSG) und dem Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz (TDDDG) zu stehen. Einige Abschnitte beschreiben Dienste von Drittanbietern, die möglicherweise noch nicht aktiv sind. Dienste, die deine Einwilligung erfordern (insbesondere die in Abschnitt 11 aufgeführten Analyse- und Werbe-Tools), werden erst eingesetzt, nachdem du eingewilligt hast; die Einwilligung kann jederzeit widerrufen werden.',
      },
    },
    sections: [
      {
        en: {
          head: '1. Controller and Contact',
          body: `<p>The controller responsible for the processing of your personal data within the meaning of Article 4(7) GDPR is:</p>
<p>Leonidas Metenidis<br>Business designation: Neomind<br>Saligstraße 10, 63069 Offenbach am Main, Germany<br><br>Email: <a href="mailto:neomind.help@gmail.com">neomind.help@gmail.com</a><br>Website: <a href="https://getneomind.com">https://getneomind.com</a></p>
<p>For any questions or requests regarding data protection, please contact us at neomind.help@gmail.com.</p>
<p>We have not appointed a Data Protection Officer, as we are not legally required to do so. This does not affect your right to contact us directly at any time regarding data protection matters.</p>`,
        },
        de: {
          head: '1. Verantwortlicher und Kontakt',
          body: `<p>Verantwortlicher für die Verarbeitung deiner personenbezogenen Daten im Sinne von Art. 4 Abs. 7 DSGVO ist:</p>
<p>Leonidas Metenidis<br>Geschäftsbezeichnung: Neomind<br>Saligstraße 10, 63069 Offenbach am Main, Deutschland<br><br>E-Mail: <a href="mailto:neomind.help@gmail.com">neomind.help@gmail.com</a><br>Website: <a href="https://getneomind.com">https://getneomind.com</a></p>
<p>Bei Fragen oder Anliegen zum Datenschutz kannst du uns jederzeit unter neomind.help@gmail.com erreichen.</p>
<p>Wir haben keinen Datenschutzbeauftragten benannt, da wir gesetzlich nicht dazu verpflichtet sind. Dein Recht, dich in Datenschutzangelegenheiten jederzeit direkt an uns zu wenden, bleibt davon unberührt.</p>`,
        },
      },
      {
        en: {
          head: '2. Scope of this Policy',
          body: `<p>This Privacy Policy explains how we collect, use, share, store, and protect personal data when you use the Neomind mobile application and related services (the "Service"). It applies to all users of the Service, regardless of the device or platform used.</p>
<p>Where we integrate or link to third-party services, those providers may process data under their own privacy policies, to which we refer where relevant. This Policy does not cover the data practices of third parties that we do not control, including the operators of the Apple App Store and Google Play Store in respect of their own platforms.</p>`,
        },
        de: {
          head: '2. Geltungsbereich dieser Erklärung',
          body: `<p>Diese Datenschutzerklärung erläutert, wie wir personenbezogene Daten erheben, nutzen, weitergeben, speichern und schützen, wenn du die mobile Neomind-Anwendung und die damit verbundenen Dienste (den „Dienst") nutzt. Sie gilt für alle Nutzerinnen und Nutzer des Dienstes, unabhängig vom verwendeten Gerät oder von der verwendeten Plattform.</p>
<p>Soweit wir Dienste Dritter einbinden oder auf sie verlinken, können diese Anbieter Daten nach ihren eigenen Datenschutzerklärungen verarbeiten, auf die wir an den jeweils relevanten Stellen verweisen. Diese Erklärung erfasst nicht die Datenpraktiken von Dritten, die wir nicht kontrollieren, einschließlich der Betreiber des Apple App Store und des Google Play Store im Hinblick auf deren eigene Plattformen.</p>`,
        },
      },
      {
        en: {
          head: '3. Definitions',
          body: `<p>For clarity, the key terms used in this Policy have the meaning given in Art. 4 GDPR. In particular:</p>
<ul>
<li><strong>"Personal data"</strong> means any information relating to an identified or identifiable natural person.</li>
<li><strong>"Processing"</strong> means any operation performed on personal data, such as collection, storage, use, disclosure, or erasure.</li>
<li><strong>"Controller"</strong> means the party that determines the purposes and means of processing (here: us, see Section 1).</li>
<li><strong>"Processor"</strong> means a party that processes personal data on behalf of the controller (for example, our hosting provider).</li>
<li><strong>"Third country"</strong> means a country outside the European Economic Area (EEA).</li>
<li><strong>"User-generated content"</strong> means content you create, record, or upload through the Service.</li>
</ul>`,
        },
        de: {
          head: '3. Begriffsbestimmungen',
          body: `<p>Zur Klarstellung haben die in dieser Erklärung verwendeten Schlüsselbegriffe die in Art. 4 DSGVO festgelegte Bedeutung. Insbesondere:</p>
<ul>
<li><strong>„Personenbezogene Daten"</strong> bezeichnen alle Informationen, die sich auf eine identifizierte oder identifizierbare natürliche Person beziehen.</li>
<li><strong>„Verarbeitung"</strong> bezeichnet jeden mit personenbezogenen Daten ausgeführten Vorgang wie Erhebung, Speicherung, Nutzung, Offenlegung oder Löschung.</li>
<li><strong>„Verantwortlicher"</strong> bezeichnet die Stelle, die über die Zwecke und Mittel der Verarbeitung entscheidet (hier: wir, siehe Abschnitt 1).</li>
<li><strong>„Auftragsverarbeiter"</strong> bezeichnet eine Stelle, die personenbezogene Daten im Auftrag des Verantwortlichen verarbeitet (zum Beispiel unser Hosting-Anbieter).</li>
<li><strong>„Drittland"</strong> bezeichnet ein Land außerhalb des Europäischen Wirtschaftsraums (EWR).</li>
<li><strong>„Nutzergenerierte Inhalte"</strong> bezeichnen Inhalte, die du über den Dienst erstellst, aufnimmst oder hochlädst.</li>
</ul>`,
        },
      },
      {
        en: {
          head: '4. Principles We Follow',
          body: `<p>We process personal data in accordance with the principles of Art. 5 GDPR: lawfulness, fairness, and transparency; purpose limitation; data minimisation; accuracy; storage limitation; integrity and confidentiality; and accountability. We only collect data that we need to provide and improve the Service, and we limit access to those who need it.</p>`,
        },
        de: {
          head: '4. Grundsätze, die wir befolgen',
          body: `<p>Wir verarbeiten personenbezogene Daten im Einklang mit den Grundsätzen des Art. 5 DSGVO: Rechtmäßigkeit, Verarbeitung nach Treu und Glauben und Transparenz; Zweckbindung; Datenminimierung; Richtigkeit; Speicherbegrenzung; Integrität und Vertraulichkeit sowie Rechenschaftspflicht. Wir erheben nur Daten, die wir zur Bereitstellung und Verbesserung des Dienstes benötigen, und beschränken den Zugriff auf diejenigen, die ihn benötigen.</p>`,
        },
      },
      {
        en: {
          head: '5. Categories of Personal Data We Process',
          body: `<p>Depending on how you use the Service, we process the following categories of personal data:</p>
<p><strong>5.1 Account and profile data</strong></p>
<ul>
<li>Name and email address (for email registration)</li>
<li>Authentication identifiers when you sign in with Apple or Google (e.g. a provider user identifier and, depending on your choice, your name or a private relay email address)</li>
<li>Account settings and preferences (e.g. language, theme, selected voice, reminder settings, subscription/access tier)</li>
<li>Your "My Mix" list (which of our built-in affirmations were picked for you) and your answer to how you found us, both from the onboarding (see Section 8.12)</li>
</ul>
<p><strong>5.2 User-generated content</strong></p>
<ul>
<li>Content you create or upload, such as custom affirmations and visualizations, categories and sets, recorded audio, and uploaded images</li>
<li>Favourites and other personalisation choices</li>
</ul>
<p><strong>5.3 AI generation and narration data</strong></p>
<ul>
<li>Your AI profile, if you fill it in (age range, gender unless you choose "prefer not to say", what you do, interests, values, and traits)</li>
<li>Your answers in the AI generation questionnaire (life area, feelings, style, situation, and intention; situation and intention are free text), an optional focus note, sample items from the set you are generating for, and the AI data saved with that set, together with the generated output</li>
<li>The text of affirmations and visualizations that the app reads aloud (narration), and the generated audio</li>
<li>Your AI consent choice and the time you gave it (see Section 18)</li>
<li>Counters and timestamps relating to your monthly AI generation and narration usage</li>
</ul>
<p><strong>5.4 Subscription and purchase data</strong></p>
<ul>
<li>Subscription status and entitlements (e.g. trial, active, cancelled, expired, never subscribed)</li>
<li>Purchase and renewal events and identifiers provided to us by the App Stores and our subscription provider</li>
<li>On iOS only, if you installed Neomind after tapping or seeing one of our ads in the App Store: information about that ad, for example the ad campaign, ad group and search keyword that led to the install, and whether you tapped or viewed the ad (Apple Ads attribution, see Section 8.8)</li>
<li>Note: Payment card and billing details are processed by Apple and Google, not by us (see Sections 9.4 and 13)</li>
</ul>
<p><strong>5.5 Device and technical data</strong></p>
<ul>
<li>Technical information necessary to operate the app and connect to our backend (e.g. device model and operating-system information, app version, language and region settings, time zone, the IP address used to establish the connection, and timestamps of requests). The platform, app and operating-system version, language and region settings and time zone are also stored with your account for app statistics (see Section 8.9)</li>
<li>Push/notification tokens where remote notifications are used (currently reminders are scheduled locally on your device; see Section 12)</li>
<li>Crash and error diagnostic data, generated when the app encounters a crash or technical error, used to keep the Service stable and secure (see Section 9.7)</li>
<li>When an onboarding screen is opened: the screen number, the app version and the platform, stored only as anonymous daily totals (see Section 8.13)</li>
</ul>
<p><strong>5.6 Optional analytics and advertising data (only with your consent)</strong></p>
<ul>
<li>Usage and event data, interaction patterns, approximate analytics or advertising identifiers, and similar information processed by analytics and advertising tools, if and to the extent you have consented (see Sections 10 and 11)</li>
<li>Only if you agree (iPhone and Android): on iPhone your advertising identifier (IDFA) and Apple's vendor device ID (IDFV), a random Meta ID, technical device data, a pseudonymous app user ID, on Android information about where your install came from (install referrer), and your trial, subscription and purchase events including price and currency, sent to Meta to measure our ads (see Section 8.10)</li>
</ul>
<p><strong>5.7 Communications and support data</strong></p>
<ul>
<li>The content of messages you send us (e.g. support emails) and the email address you use, together with any information you choose to include</li>
</ul>
<p><strong>5.8 Device permission data</strong></p>
<ul>
<li>Microphone input (only while you record voice affirmations)</li>
<li>Photo library and media library access (only when you select images to add, or save images/visualizations to your device)</li>
</ul>
<p>These permissions are used solely to provide the requested feature. Content you choose to upload becomes User-generated content (Section 5.2). We do not access your microphone, photos, or media library in the background.</p>
<p>We do not intentionally collect special categories of personal data (Art. 9 GDPR). Free-text fields (for example, the situation and intention in the AI questionnaire, or your own affirmations) can contain whatever you type, and that text is sent to our AI providers when you generate or play content (Sections 9.2 and 9.8). Please avoid including sensitive information (for example, about health, religion, or sexual orientation) in free-text fields or other content if you do not wish to process it through the Service.</p>
<p>The onboarding asks, for example, how you feel or what you want to let go of. We do not receive these answers (Section 8.12). The "My Mix" list saved to your account only contains built-in affirmations, but it can hint at topics that matter to you. We use it only to provide My Mix, not to draw conclusions about your health or other sensitive matters.</p>`,
        },
        de: {
          head: '5. Kategorien personenbezogener Daten, die wir verarbeiten',
          body: `<p>Je nachdem, wie du den Dienst nutzt, verarbeiten wir die folgenden Kategorien personenbezogener Daten:</p>
<p><strong>5.1 Konto- und Profildaten</strong></p>
<ul>
<li>Name und E-Mail-Adresse (bei Registrierung per E-Mail)</li>
<li>Authentifizierungskennungen, wenn du dich mit Apple oder Google anmeldest (z. B. eine Nutzerkennung des Anbieters und, je nach deiner Wahl, dein Name oder eine private Relay-E-Mail-Adresse)</li>
<li>Kontoeinstellungen und Präferenzen (z. B. Sprache, Design, ausgewählte Stimme, Erinnerungseinstellungen, Abonnement-/Zugangsstufe)</li>
<li>Deine Liste „Mein Mix" (welche unserer integrierten Affirmationen für dich ausgewählt wurden) und deine Antwort darauf, wie du uns gefunden hast, beides aus dem Onboarding (siehe Abschnitt 8.12)</li>
</ul>
<p><strong>5.2 Nutzergenerierte Inhalte</strong></p>
<ul>
<li>Inhalte, die du erstellst oder hochlädst, etwa eigene Affirmationen und Visualisierungen, Kategorien und Sets, aufgenommene Audiodateien und hochgeladene Bilder</li>
<li>Favoriten und andere Personalisierungsentscheidungen</li>
</ul>
<p><strong>5.3 Daten zur KI-Generierung und Vertonung</strong></p>
<ul>
<li>Dein KI-Profil, sofern du es ausfüllst (Altersgruppe, Geschlecht, außer du wählst „keine Angabe", was du machst, Interessen, Werte und Eigenschaften)</li>
<li>Deine Antworten im Fragebogen zur KI-Generierung (Lebensbereich, Gefühle, Stil, Situation und Absicht; Situation und Absicht sind Freitext), ein optionaler Fokushinweis, Beispieleinträge aus dem Set, für das du generierst, und die mit diesem Set gespeicherten KI-Daten, zusammen mit dem generierten Ergebnis</li>
<li>Der Text von Affirmationen und Visualisierungen, die die App vorliest (Vertonung), und das erzeugte Audio</li>
<li>Deine Entscheidung zur KI-Einwilligung und der Zeitpunkt, zu dem du sie erteilt hast (siehe Abschnitt 18)</li>
<li>Zähler und Zeitstempel zu deiner monatlichen Nutzung der KI-Generierung und Vertonung</li>
</ul>
<p><strong>5.4 Abonnement- und Kaufdaten</strong></p>
<ul>
<li>Abonnementstatus und Berechtigungen (z. B. Testphase, aktiv, gekündigt, abgelaufen, nie abonniert)</li>
<li>Kauf- und Verlängerungsereignisse sowie Kennungen, die uns von den App Stores und unserem Abonnement-Anbieter bereitgestellt werden</li>
<li>Nur unter iOS, wenn du Neomind installiert hast, nachdem du im App Store eine unserer Anzeigen angetippt oder gesehen hast: Informationen zu dieser Anzeige, zum Beispiel die Werbekampagne, die Anzeigengruppe und das Suchwort, die zur Installation geführt haben, sowie ob du die Anzeige angetippt oder gesehen hast (Apple-Ads-Attribution, siehe Abschnitt 8.8)</li>
<li>Hinweis: Zahlungskarten- und Abrechnungsdaten werden von Apple und Google verarbeitet, nicht von uns (siehe Abschnitte 9.4 und 13)</li>
</ul>
<p><strong>5.5 Geräte- und technische Daten</strong></p>
<ul>
<li>Technische Informationen, die zum Betrieb der App und zur Verbindung mit unserem Backend erforderlich sind (z. B. Gerätemodell und Informationen zum Betriebssystem, App-Version, Sprach- und Regionseinstellungen, Zeitzone, die zur Verbindungsherstellung verwendete IP-Adresse und Zeitstempel von Anfragen). Plattform, App- und Betriebssystemversion, Sprach- und Regionseinstellungen und Zeitzone werden für App-Statistiken außerdem mit deinem Konto gespeichert (siehe Abschnitt 8.9)</li>
<li>Push-/Benachrichtigungs-Tokens, sofern Remote-Benachrichtigungen genutzt werden (derzeit werden Erinnerungen lokal auf deinem Gerät geplant; siehe Abschnitt 12)</li>
<li>Absturz- und Fehlerdiagnosedaten, die entstehen, wenn in der App ein Absturz oder technischer Fehler auftritt, und die dazu dienen, den Dienst stabil und sicher zu halten (siehe Abschnitt 9.7)</li>
<li>Wenn ein Bildschirm des Onboardings geöffnet wird: die Nummer des Bildschirms, die App-Version und die Plattform, gespeichert nur als anonyme Tagessummen (siehe Abschnitt 8.13)</li>
</ul>
<p><strong>5.6 Optionale Analyse- und Werbedaten (nur mit deiner Einwilligung)</strong></p>
<ul>
<li>Nutzungs- und Ereignisdaten, Interaktionsmuster, ungefähre Analyse- oder Werbekennungen und ähnliche Informationen, die von Analyse- und Werbe-Tools verarbeitet werden, sofern und soweit du eingewilligt hast (siehe Abschnitte 10 und 11)</li>
<li>Nur wenn du zustimmst (iPhone und Android): auf dem iPhone deine Werbe-ID (IDFA) und die gerätebezogene Anbieter-ID von Apple (IDFV), eine zufällige Meta-ID, technische Gerätedaten, eine pseudonyme App-Nutzerkennung, unter Android Informationen dazu, woher deine Installation kam (Install-Referrer), sowie deine Testphasen-, Abonnement- und Kaufereignisse mit Preis und Währung, die zur Messung unserer Anzeigen an Meta gesendet werden (siehe Abschnitt 8.10)</li>
</ul>
<p><strong>5.7 Kommunikations- und Supportdaten</strong></p>
<ul>
<li>Der Inhalt von Nachrichten, die du uns sendest (z. B. Support-E-Mails), und die von dir verwendete E-Mail-Adresse, zusammen mit allen Informationen, die du angeben möchtest</li>
</ul>
<p><strong>5.8 Daten aus Geräteberechtigungen</strong></p>
<ul>
<li>Mikrofoneingabe (nur während du Sprach-Affirmationen aufnimmst)</li>
<li>Zugriff auf die Fotomediathek und Medienbibliothek (nur wenn du Bilder zum Hinzufügen auswählst oder Bilder/Visualisierungen auf deinem Gerät speicherst)</li>
</ul>
<p>Diese Berechtigungen werden ausschließlich zur Bereitstellung der angeforderten Funktion verwendet. Inhalte, die du hochlädst, werden zu nutzergenerierten Inhalten (Abschnitt 5.2). Wir greifen nicht im Hintergrund auf dein Mikrofon, deine Fotos oder deine Medienbibliothek zu.</p>
<p>Wir erheben nicht absichtlich besondere Kategorien personenbezogener Daten (Art. 9 DSGVO). Freitextfelder (zum Beispiel Situation und Absicht im KI-Fragebogen oder deine eigenen Affirmationen) können alles enthalten, was du eingibst, und dieser Text wird an unsere KI-Anbieter gesendet, wenn du Inhalte generierst oder abspielst (Abschnitte 9.2 und 9.8). Bitte vermeide es, sensible Informationen (zum Beispiel über Gesundheit, Religion oder sexuelle Orientierung) in Freitextfeldern oder anderen Inhalten anzugeben, wenn du sie nicht über den Dienst verarbeiten lassen möchtest.</p>
<p>Das Onboarding fragt zum Beispiel, wie du dich fühlst oder was du loslassen möchtest. Diese Antworten erhalten wir nicht (Abschnitt 8.12). Die in deinem Konto gespeicherte Liste „Mein Mix" enthält nur integrierte Affirmationen, kann aber einen Hinweis auf Themen geben, die dich beschäftigen. Wir nutzen sie nur, um dir „Mein Mix" bereitzustellen, und nicht, um Rückschlüsse auf deine Gesundheit oder andere sensible Themen zu ziehen.</p>`,
        },
      },
      {
        en: {
          head: '6. Sources of Data',
          body: `<p>We receive data primarily:</p>
<ul>
<li>directly from you, when you complete the onboarding, register, configure settings, create or upload content, use AI features, or contact us;</li>
<li>from the App Stores and our subscription provider, regarding your subscription status and purchase events;</li>
<li>from Apple or Google, when you choose to sign in using those providers (limited authentication data, see Section 13); and</li>
<li>on iOS, from Apple via our subscription provider, regarding which of our App Store ads, if any, led to your install (see Section 8.8).</li>
</ul>`,
        },
        de: {
          head: '6. Datenquellen',
          body: `<p>Wir erhalten Daten in erster Linie:</p>
<ul>
<li>direkt von dir, wenn du das Onboarding abschließt, dich registrierst, Einstellungen vornimmst, Inhalte erstellst oder hochlädst, KI-Funktionen nutzt oder uns kontaktierst;</li>
<li>von den App Stores und unserem Abonnement-Anbieter, hinsichtlich deines Abonnementstatus und deiner Kaufereignisse;</li>
<li>von Apple oder Google, wenn du dich für die Anmeldung über diese Anbieter entscheidest (begrenzte Authentifizierungsdaten, siehe Abschnitt 13); und</li>
<li>unter iOS von Apple über unseren Abonnement-Anbieter, hinsichtlich der Frage, ob und welche unserer App-Store-Anzeigen zu deiner Installation geführt hat (siehe Abschnitt 8.8).</li>
</ul>`,
        },
      },
      {
        en: {
          head: '7. Purposes and Legal Bases of Processing',
          body: `<p>We process personal data for the following purposes and on the following legal bases under Art. 6(1) GDPR. Section 8 describes the individual activities in more detail.</p>
<ul>
<li><strong>(a) Providing the Service and your account</strong>. Legal basis: performance of a contract, Art. 6(1)(b) GDPR.</li>
<li><strong>(b) AI content generation and narration requested by you</strong>. Legal basis: performance of a contract, Art. 6(1)(b) GDPR. In addition, we ask for your permission in the app before any of your data is shared with our AI providers (Section 18). In app versions after 1.0.4, the first practice session right after the onboarding plays without this request, because it only contains our own built-in affirmations and none of your data (Section 8.3).</li>
<li><strong>(c) Subscriptions, trials, and access management</strong>. Legal basis: performance of a contract, Art. 6(1)(b) GDPR; compliance with legal obligations, Art. 6(1)(c) GDPR.</li>
<li><strong>(d) Transactional and service communications</strong>. Legal basis: performance of a contract, Art. 6(1)(b) GDPR; our legitimate interest in communicating with you, Art. 6(1)(f) GDPR.</li>
<li><strong>(e) Security, stability, and abuse prevention</strong>. Legal basis: our legitimate interest in a secure and functioning service, Art. 6(1)(f) GDPR.</li>
<li><strong>(f) Analytics and advertising</strong>. Legal basis: your consent, Art. 6(1)(a) GDPR, and § 25(1) TDDDG for the storage of or access to information on your device. Exceptions: measuring our own App Store ads through Apple Ads attribution on iOS (Section 8.8), Apple's SKAdNetwork reports (Section 8.11), the app statistics described in Section 8.9, your answer to how you found us (Section 8.12) and the anonymous screen counter in the onboarding (Section 8.13) are based on our legitimate interest, Art. 6(1)(f) GDPR.</li>
<li><strong>(g) Marketing emails (where offered)</strong>. Legal basis: your consent, Art. 6(1)(a) GDPR.</li>
<li><strong>(h) Legal compliance and defence of claims</strong>. Legal basis: legal obligation, Art. 6(1)(c) GDPR; legitimate interest, Art. 6(1)(f) GDPR.</li>
</ul>
<p>Where we rely on legitimate interests (Art. 6(1)(f) GDPR), our legitimate interest is the secure, reliable, and efficient operation and improvement of the Service, measuring the effectiveness of our own advertising, knowing how people find us, knowing which platforms, operating-system versions, languages and regions we need to support, seeing at which onboarding screen people stop, and the protection of our rights. You may object to such processing as described in Section 17.</p>`,
        },
        de: {
          head: '7. Zwecke und Rechtsgrundlagen der Verarbeitung',
          body: `<p>Wir verarbeiten personenbezogene Daten zu den folgenden Zwecken und auf den folgenden Rechtsgrundlagen nach Art. 6 Abs. 1 DSGVO. Abschnitt 8 beschreibt die einzelnen Tätigkeiten ausführlicher.</p>
<ul>
<li><strong>(a) Bereitstellung des Dienstes und deines Kontos</strong>. Rechtsgrundlage: Vertragserfüllung, Art. 6 Abs. 1 lit. b DSGVO.</li>
<li><strong>(b) Von dir angeforderte KI-Inhaltserstellung und Vertonung</strong>. Rechtsgrundlage: Vertragserfüllung, Art. 6 Abs. 1 lit. b DSGVO. Zusätzlich bitten wir dich in der App um deine Erlaubnis, bevor Daten von dir an unsere KI-Anbieter weitergegeben werden (Abschnitt 18). In App-Versionen nach 1.0.4 wird die erste Übung direkt nach dem Onboarding ohne diese Anfrage abgespielt, weil sie nur unsere eigenen integrierten Affirmationen und keine Daten von dir enthält (Abschnitt 8.3).</li>
<li><strong>(c) Abonnements, Testphasen und Zugangsverwaltung</strong>. Rechtsgrundlage: Vertragserfüllung, Art. 6 Abs. 1 lit. b DSGVO; Erfüllung rechtlicher Verpflichtungen, Art. 6 Abs. 1 lit. c DSGVO.</li>
<li><strong>(d) Transaktions- und Servicekommunikation</strong>. Rechtsgrundlage: Vertragserfüllung, Art. 6 Abs. 1 lit. b DSGVO; unser berechtigtes Interesse an der Kommunikation mit dir, Art. 6 Abs. 1 lit. f DSGVO.</li>
<li><strong>(e) Sicherheit, Stabilität und Missbrauchsverhinderung</strong>. Rechtsgrundlage: unser berechtigtes Interesse an einem sicheren und funktionierenden Dienst, Art. 6 Abs. 1 lit. f DSGVO.</li>
<li><strong>(f) Analyse und Werbung</strong>. Rechtsgrundlage: deine Einwilligung, Art. 6 Abs. 1 lit. a DSGVO, und § 25 Abs. 1 TDDDG für das Speichern von oder den Zugriff auf Informationen auf deinem Gerät. Ausnahmen: Die Messung unserer eigenen App-Store-Anzeigen über die Apple-Ads-Attribution unter iOS (Abschnitt 8.8), die Berichte über das SKAdNetwork von Apple (Abschnitt 8.11), die in Abschnitt 8.9 beschriebenen App-Statistiken, deine Antwort darauf, wie du uns gefunden hast (Abschnitt 8.12), und der anonyme Bildschirmzähler im Onboarding (Abschnitt 8.13) beruhen auf unserem berechtigten Interesse, Art. 6 Abs. 1 lit. f DSGVO.</li>
<li><strong>(g) Marketing-E-Mails (sofern angeboten)</strong>. Rechtsgrundlage: deine Einwilligung, Art. 6 Abs. 1 lit. a DSGVO.</li>
<li><strong>(h) Rechtliche Compliance und Verteidigung von Ansprüchen</strong>. Rechtsgrundlage: rechtliche Verpflichtung, Art. 6 Abs. 1 lit. c DSGVO; berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO.</li>
</ul>
<p>Soweit wir uns auf berechtigte Interessen stützen (Art. 6 Abs. 1 lit. f DSGVO), ist unser berechtigtes Interesse der sichere, zuverlässige und effiziente Betrieb sowie die Verbesserung des Dienstes, die Messung der Wirksamkeit unserer eigenen Werbung, das Wissen darüber, welche Plattformen, Betriebssystemversionen, Sprachen und Regionen wir unterstützen müssen, wie Menschen uns finden und an welchem Bildschirm des Onboardings sie aufhören, und der Schutz unserer Rechte. Du kannst einer solchen Verarbeitung wie in Abschnitt 17 beschrieben widersprechen.</p>`,
        },
      },
      {
        en: {
          head: '8. Detailed Description of Processing Activities',
          body: `<p><strong>8.1 Registration and authentication</strong><br>When you create an account, we process your email address or your Apple/Google authentication identifier to create and secure your account, to authenticate you on each sign-in, and to associate your content and settings with your account. Without this data, we cannot provide an account-based service. Legal basis: Art. 6(1)(b) GDPR.</p>
<p><strong>8.2 Providing app functionality and storing content</strong><br>We store your settings and your User-generated content in our backend so that they are available across sessions and devices. User data is protected by access controls and row-level security so that it is scoped to your account. Legal basis: Art. 6(1)(b) GDPR.</p>
<p><strong>8.3 AI content generation and narration</strong><br>When you use the AI feature, your AI profile, your questionnaire answers, your focus note, and sample items from the set (Section 5.3) are transmitted through our backend to our AI provider (Anthropic) to generate the requested content, which is returned to you and stored with your content. When the app reads your practice aloud, or when you download a set for offline use, the text to be read is transmitted through our backend to Google to generate the audio. Narration of your own content is stored in our backend so it does not have to be generated again; downloaded audio is also stored on your device. We also maintain usage counters to enforce the monthly limits associated with your access tier. None of this happens before you have given your permission in the app (Section 18), with one exception: in app versions after 1.0.4, the first practice session right after the onboarding plays without asking. It only contains our own built-in affirmations, which contain none of your data. If the audio for one of these texts does not exist yet, only that text, the language and the voice are sent to Google through our backend, and no account data. Legal basis: Art. 6(1)(b) GDPR. See Sections 9.2 and 9.8 for details on the providers and Section 14 for international transfers.</p>
<p><strong>8.4 Subscriptions and entitlements</strong><br>We process your subscription status and related identifiers, provided by the App Stores and our subscription provider, to grant the correct access tier, manage trials and renewals, and restore purchases. Payment processing is carried out by Apple and Google. Legal basis: Art. 6(1)(b) and (c) GDPR.</p>
<p><strong>8.5 Communications</strong><br>When you contact us by email, we process your message and contact details to handle your request. Service-related emails (for example, security or account notices) are sent via our email provider. Legal basis: Art. 6(1)(b) and (f) GDPR.</p>
<p><strong>8.6 Security and operation</strong><br>We process technical and connection data to operate, secure, and troubleshoot the Service, to prevent and detect misuse and fraud, and to ensure stability. This includes protecting our authentication and account forms with a bot-prevention service (see Section 9.6). Legal basis: Art. 6(1)(f) GDPR.</p>
<p><strong>8.7 Analytics and advertising (only with consent)</strong><br>Subject to your consent, we and the providers listed in Section 11 process usage and event data to understand how the Service is used, improve it, and measure marketing campaigns. This does not cover the app statistics described in Section 8.9 or the screen counter described in Section 8.13. These tools are not loaded before you consent. Legal basis: Art. 6(1)(a) GDPR and § 25(1) TDDDG.</p>
<p><strong>8.8 Measuring our App Store ads (Apple Ads attribution, iOS only)</strong><br>We advertise Neomind in Apple's App Store (Apple Ads). To know which of our ads lead to installs, trials and subscriptions, the iOS app retrieves an attribution token from Apple's AdServices framework when it starts after installation and passes it to our subscription provider RevenueCat (Section 9.3). RevenueCat uses this token to obtain from Apple whether your install came from one of our ads and, if so, information about that ad, for example the campaign, ad group and search keyword, and whether you tapped or viewed the ad. This information is stored together with your pseudonymous app user identifier and your subscription events. We use it only to measure and manage our own App Store ads, not to show you ads or build advertising profiles. This measurement does not use the advertising identifier (IDFA), does not depend on your choice in Apple's tracking prompt, and the data is not combined with data from other companies' apps or websites. Measuring our Meta ads, which does depend on that choice, is described in Section 8.10. If you did not install the app through one of our ads, the install is simply recorded as not attributed. Apple processes the underlying ad interaction data as an independent controller under its own privacy policy. Legal basis: our legitimate interest in measuring the effectiveness of our own advertising, Art. 6(1)(f) GDPR. You can object to this processing at any time (see Section 17) by contacting us at neomind.help@gmail.com.</p>
<p><strong>8.9 App statistics</strong><br>To know which platforms, operating-system versions, languages and regions we need to support, the app stores the following information together with your account: the platform (iOS or Android), the app version and build number, the operating-system version, the language and region settings of your device, your device's time zone, and the language you selected in the app. The app reads these settings from your device's operating system and only sends them again when one of them has changed or after you sign in. We use this information only in aggregated form, for example how many users use iOS or Android, or which languages and regions are most common. The region setting is a setting on your device, not your location: we do not collect location data and do not derive a location from your IP address. No device or advertising identifier is read, the information is not shared with third parties (apart from our hosting provider Supabase as our processor, see Section 9.1), and it is not used for advertising. It is deleted together with your account. Legal basis: our legitimate interest in developing and maintaining the Service for the platforms, languages and regions our users actually use, Art. 6(1)(f) GDPR. You can object to this processing at any time (see Section 17) by contacting us at neomind.help@gmail.com. The language you select in the app is also used to send you service emails, such as the reminder before your free trial ends, in that language. Legal basis for this: Art. 6(1)(b) GDPR.</p>
<p><strong>8.10 Measuring our Meta ads (iPhone and Android, only with your consent)</strong><br>We advertise Neomind on Facebook and Instagram. To find out which of these ads lead to installs, trials and subscriptions, and to improve our ads, the app uses Meta's software development kit (Meta SDK), and our subscription provider RevenueCat (Section 9.3) reports subscription events to Meta.</p>
<p><strong>Asking for your consent.</strong> Nothing is sent to Meta before you agree:</p>
<ul>
<li>On iPhone, the app shows Apple's tracking prompt (App Tracking Transparency). Data is only sent if you tap "Allow". If you decline, for example with "Ask App Not to Track", nothing is sent to Meta.</li>
<li>On Android, the app shows its own pop-up with two equal buttons, "Allow" and "No thanks". Data is only sent if you tap "Allow". If you tap "No thanks", nothing is sent to Meta.</li>
</ul>
<p>The only exception is Apple's anonymous reports on iPhone, described in Section 8.11.</p>
<p><strong>What is sent after you agree.</strong></p>
<ul>
<li>The Meta SDK tells Meta that the app was installed and opened.</li>
<li>RevenueCat tells Meta when you start a free trial, when you subscribe, when your free trial turns into a paid subscription, or when you make a purchase, including the price and currency.</li>
</ul>
<p>Sent with these events: a random ID created by the Meta SDK, technical device data (for example device model, operating-system and app version, language, time zone and IP address) and a pseudonymous app user ID. On iPhone, your advertising identifier (IDFA) and Apple's vendor device ID (IDFV) are also sent. On Android, information about where your install came from (install referrer, for example which ad campaign led to the install) and, if the Facebook app is installed, an ID from that app can also be sent.</p>
<p>We never send Meta anything you write, read, record or work on in the app, such as your affirmations, visualizations, AI profile or questionnaire answers, and nothing about what you are struggling with.</p>
<p>Meta Platforms Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Ireland ("Meta") and we are jointly responsible (Art. 26 GDPR) for collecting this data in the app and sending it to Meta. We have agreed with Meta which of us fulfils which data protection duties (<a href="https://www.facebook.com/legal/controller_addendum" rel="noopener noreferrer" target="_blank">Meta Controller Addendum</a>). What Meta does with the data after receiving it, for example measuring and delivering ads and improving its products, is Meta's sole responsibility. You can read how Meta processes data in <a href="https://www.facebook.com/privacy/policy/" rel="noopener noreferrer" target="_blank">Meta's Privacy Policy</a>. You can exercise your rights with us or with Meta. Meta may transfer the data to Meta Platforms, Inc. in the United States (see Section 14).</p>
<p><strong>Withdrawing your consent.</strong> You can withdraw your consent at any time, with effect for the future:</p>
<ul>
<li>On iPhone: turn off tracking for Neomind under Settings → Privacy & Security → Tracking. Then open the app once so the change takes effect.</li>
<li>On Android: in the Neomind app, open Account → Legal → Ad preferences and choose "No thanks".</li>
</ul>
<p>After that, nothing more is sent to Meta from that device under this Section 8.10. Your choice applies to each device separately. If you use the same account on several devices and allowed it on one of them, subscription events of your account can still be sent to Meta. To stop this completely, withdraw your consent on every device. Legal basis: your consent, Art. 6(1)(a) GDPR, and § 25(1) TDDDG. Our website has no Meta pixel and sets no Meta cookies.</p>
<p><strong>8.11 Apple's SKAdNetwork (iPhone only)</strong><br>Whether or not you allow tracking, Apple's SKAdNetwork can send Meta a report when an install came from one of our Meta ads, and whether a free trial was started afterwards. Apple sends these reports itself, with a delay and without any identifier, so neither Meta nor we can tell from them who you are. These reports contain no personal data. For this, the app only tells Apple's operating system that it was installed and that a trial has started; Apple decides when and in what form the report is sent. Legal basis: our legitimate interest in measuring the effectiveness of our own advertising, Art. 6(1)(f) GDPR. You can object at any time (see Section 17).</p>
<p><strong>8.12 Onboarding questions and My Mix</strong><br>In app versions after 1.0.4, the app asks you some questions when you first set it up (onboarding), for example what you want to improve, about your relationship, how you feel and what you want to let go of. The app uses these answers only on your device to pick 50 of our built-in affirmations for you, without AI, and to adapt the texts of the onboarding. The answers are not saved to your account and not sent to us or anyone else. This is not the questionnaire for AI generation, whose answers are sent to Anthropic (Sections 5.3 and 8.3).</p>
<p>The following choices are kept:</p>
<ul>
<li>Saved to your account after you sign up: the list of the 50 affirmations ("My Mix"), your practice reminder if you set one up (times and number per day), and your answer to how you found us. Until then, they are stored on your device.</li>
<li>Saved on your device as app settings: the practice length and the background you chose.</li>
<li>If you enter your first name, it is filled in for you in the form when you sign up by email. It is only saved to your account if you submit it with that form.</li>
</ul>
<p>You can create a new mix later by answering questions again. These answers are also used only on your device, and the new list replaces the old one. The list is deleted together with your account. Legal basis for My Mix and the reminder: Art. 6(1)(b) GDPR. Legal basis for your answer to how you found us: our legitimate interest in knowing how people find Neomind, Art. 6(1)(f) GDPR. You can object to this at any time (see Section 17).</p>
<p><strong>8.13 Anonymous screen counter in the onboarding</strong><br>To see at which point people stop the onboarding and to improve it, app versions after 1.0.4 send the number of the screen, the app version and the platform (iOS or Android) to our backend (Supabase, hosted in the EU, see Section 9.1) when an onboarding screen is opened. We only store daily totals, for example how many times screen 7 was opened on iOS on one day. This table contains no user ID, name, device ID, IP address or answers, and nothing is stored on your device for the counter. As with every request over the internet, your IP address is technically transmitted when the number is sent. Legal basis: our legitimate interest in improving the onboarding, Art. 6(1)(f) GDPR. The totals are anonymous. They contain no personal data, and we cannot link them to you or to any other person.</p>`,
        },
        de: {
          head: '8. Ausführliche Beschreibung der Verarbeitungstätigkeiten',
          body: `<p><strong>8.1 Registrierung und Authentifizierung</strong><br>Wenn du ein Konto erstellst, verarbeiten wir deine E-Mail-Adresse oder deine Apple-/Google-Authentifizierungskennung, um dein Konto zu erstellen und zu sichern, dich bei jeder Anmeldung zu authentifizieren und deine Inhalte und Einstellungen deinem Konto zuzuordnen. Ohne diese Daten können wir keinen kontobasierten Dienst bereitstellen. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO.</p>
<p><strong>8.2 Bereitstellung der App-Funktionen und Speicherung von Inhalten</strong><br>Wir speichern deine Einstellungen und deine nutzergenerierten Inhalte in unserem Backend, damit sie sitzungs- und geräteübergreifend verfügbar sind. Nutzerdaten werden durch Zugriffskontrollen und Row-Level-Security geschützt, sodass sie auf dein Konto beschränkt sind. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO.</p>
<p><strong>8.3 KI-Inhaltserstellung und Vertonung</strong><br>Wenn du die KI-Funktion nutzt, werden dein KI-Profil, deine Antworten im Fragebogen, dein Fokushinweis und Beispieleinträge aus dem Set (Abschnitt 5.3) über unser Backend an unseren KI-Anbieter (Anthropic) übermittelt, um die angeforderten Inhalte zu erzeugen, die dir zurückgegeben und mit deinen Inhalten gespeichert werden. Wenn die App deine Übung vorliest oder du ein Set für die Offline-Nutzung herunterlädst, wird der vorzulesende Text über unser Backend an Google übermittelt, um das Audio zu erzeugen. Die Vertonung deiner eigenen Inhalte wird in unserem Backend gespeichert, damit sie nicht erneut erzeugt werden muss; heruntergeladenes Audio wird außerdem auf deinem Gerät gespeichert. Außerdem führen wir Nutzungszähler, um die monatlichen Limits deiner Zugangsstufe durchzusetzen. Nichts davon geschieht, bevor du in der App deine Erlaubnis erteilt hast (Abschnitt 18), mit einer Ausnahme: In App-Versionen nach 1.0.4 wird die erste Übung direkt nach dem Onboarding ohne Nachfrage abgespielt. Sie enthält nur unsere eigenen integrierten Affirmationen, in denen keine Daten von dir stehen. Wenn es das Audio zu einem dieser Texte noch nicht gibt, werden nur dieser Text, die Sprache und die Stimme über unser Backend an Google gesendet, keine Kontodaten. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO. Einzelheiten zu den Anbietern findest du in den Abschnitten 9.2 und 9.8 und zu internationalen Übermittlungen in Abschnitt 14.</p>
<p><strong>8.4 Abonnements und Berechtigungen</strong><br>Wir verarbeiten deinen Abonnementstatus und zugehörige Kennungen, die uns von den App Stores und unserem Abonnement-Anbieter bereitgestellt werden, um die richtige Zugangsstufe zu gewähren, Testphasen und Verlängerungen zu verwalten und Käufe wiederherzustellen. Die Zahlungsabwicklung erfolgt durch Apple und Google. Rechtsgrundlage: Art. 6 Abs. 1 lit. b und c DSGVO.</p>
<p><strong>8.5 Kommunikation</strong><br>Wenn du uns per E-Mail kontaktierst, verarbeiten wir deine Nachricht und Kontaktdaten, um dein Anliegen zu bearbeiten. Servicebezogene E-Mails (zum Beispiel Sicherheits- oder Kontohinweise) werden über unseren E-Mail-Anbieter versendet. Rechtsgrundlage: Art. 6 Abs. 1 lit. b und f DSGVO.</p>
<p><strong>8.6 Sicherheit und Betrieb</strong><br>Wir verarbeiten technische und Verbindungsdaten, um den Dienst zu betreiben, zu sichern und Störungen zu beheben, Missbrauch und Betrug zu verhindern und zu erkennen und Stabilität zu gewährleisten. Dazu gehört der Schutz unserer Authentifizierungs- und Kontoformulare durch einen Bot-Schutzdienst (siehe Abschnitt 9.6). Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.</p>
<p><strong>8.7 Analyse und Werbung (nur mit Einwilligung)</strong><br>Vorbehaltlich deiner Einwilligung verarbeiten wir und die in Abschnitt 11 aufgeführten Anbieter Nutzungs- und Ereignisdaten, um zu verstehen, wie der Dienst genutzt wird, ihn zu verbessern und Marketingkampagnen zu messen. Die in Abschnitt 8.9 beschriebenen App-Statistiken und der in Abschnitt 8.13 beschriebene Bildschirmzähler fallen nicht hierunter. Diese Tools werden nicht geladen, bevor du einwilligst. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG.</p>
<p><strong>8.8 Messung unserer App-Store-Anzeigen (Apple-Ads-Attribution, nur iOS)</strong><br>Wir bewerben Neomind im App Store von Apple (Apple Ads). Um zu erkennen, welche unserer Anzeigen zu Installationen, Testphasen und Abonnements führen, ruft die iOS-App nach der Installation beim Start ein Attributions-Token über das AdServices-Framework von Apple ab und übergibt es an unseren Abonnement-Anbieter RevenueCat (Abschnitt 9.3). RevenueCat fragt mit diesem Token bei Apple ab, ob deine Installation auf eine unserer Anzeigen zurückgeht, und wenn ja, Informationen zu dieser Anzeige, zum Beispiel über welche Kampagne, welche Anzeigengruppe und welches Suchwort sowie ob du die Anzeige angetippt oder gesehen hast. Diese Informationen werden zusammen mit deiner pseudonymen App-Nutzerkennung und deinen Abonnementereignissen gespeichert. Wir nutzen sie ausschließlich, um unsere eigenen App-Store-Anzeigen zu messen und zu steuern, nicht, um dir Werbung anzuzeigen oder Werbeprofile zu bilden. Diese Messung nutzt keine Werbe-ID (IDFA), hängt nicht von deiner Entscheidung in der Tracking-Abfrage von Apple ab, und die Daten werden nicht mit Daten aus Apps oder Websites anderer Unternehmen zusammengeführt. Die Messung unserer Meta-Anzeigen, die von dieser Entscheidung abhängt, ist in Abschnitt 8.10 beschrieben. Hast du die App nicht über eine unserer Anzeigen installiert, wird die Installation lediglich als nicht zugeordnet erfasst. Apple verarbeitet die zugrunde liegenden Daten zur Anzeigeninteraktion als eigenständiger Verantwortlicher nach seiner eigenen Datenschutzerklärung. Rechtsgrundlage: unser berechtigtes Interesse an der Messung der Wirksamkeit unserer eigenen Werbung, Art. 6 Abs. 1 lit. f DSGVO. Du kannst dieser Verarbeitung jederzeit widersprechen (siehe Abschnitt 17), indem du uns unter neomind.help@gmail.com kontaktierst.</p>
<p><strong>8.9 App-Statistiken</strong><br>Um zu wissen, welche Plattformen, Betriebssystemversionen, Sprachen und Regionen wir unterstützen müssen, speichert die App die folgenden Informationen zusammen mit deinem Konto: die Plattform (iOS oder Android), die App-Version und Build-Nummer, die Betriebssystemversion, die Sprach- und Regionseinstellungen deines Geräts, die Zeitzone deines Geräts und die Sprache, die du in der App ausgewählt hast. Die App liest diese Einstellungen aus dem Betriebssystem deines Geräts aus und sendet sie nur dann erneut, wenn sich eine davon geändert hat oder nachdem du dich angemeldet hast. Wir nutzen diese Informationen nur in zusammengefasster Form, zum Beispiel wie viele Nutzer iOS oder Android verwenden oder welche Sprachen und Regionen am häufigsten sind. Die Regionseinstellung ist eine Einstellung auf deinem Gerät, nicht dein Standort: Wir erheben keine Standortdaten und leiten keinen Standort aus deiner IP-Adresse ab. Es wird keine Geräte- oder Werbekennung ausgelesen, die Informationen werden nicht an Dritte weitergegeben (abgesehen von unserem Hosting-Anbieter Supabase als Auftragsverarbeiter, siehe Abschnitt 9.1) und nicht für Werbung genutzt. Sie werden zusammen mit deinem Konto gelöscht. Rechtsgrundlage: unser berechtigtes Interesse, den Dienst für die Plattformen, Sprachen und Regionen zu entwickeln und zu pflegen, die unsere Nutzer tatsächlich verwenden, Art. 6 Abs. 1 lit. f DSGVO. Du kannst dieser Verarbeitung jederzeit widersprechen (siehe Abschnitt 17), indem du uns unter neomind.help@gmail.com kontaktierst. Die Sprache, die du in der App auswählst, wird außerdem genutzt, um dir Service-E-Mails, etwa die Erinnerung vor dem Ende deiner kostenlosen Testphase, in dieser Sprache zu senden. Rechtsgrundlage hierfür: Art. 6 Abs. 1 lit. b DSGVO.</p>
<p><strong>8.10 Messung unserer Meta-Anzeigen (iPhone und Android, nur mit deiner Einwilligung)</strong><br>Wir bewerben Neomind auf Facebook und Instagram. Um zu erkennen, welche dieser Anzeigen zu Installationen, Testphasen und Abonnements führen, und um unsere Anzeigen zu verbessern, nutzt die App das Software Development Kit von Meta (Meta SDK), und unser Abonnement-Anbieter RevenueCat (Abschnitt 9.3) meldet Abonnementereignisse an Meta.</p>
<p><strong>Wie wir dich um Einwilligung bitten.</strong> Bevor du zustimmst, wird nichts an Meta gesendet:</p>
<ul>
<li>Auf dem iPhone zeigt die App die Tracking-Abfrage von Apple (App Tracking Transparency). Daten werden nur gesendet, wenn du auf „Erlauben" tippst. Lehnst du ab, zum Beispiel mit „App bitten, kein Tracking durchzuführen", wird nichts an Meta gesendet.</li>
<li>Unter Android zeigt die App ein eigenes Pop-up mit zwei gleichwertigen Schaltflächen, „Erlauben" und „Nein danke". Daten werden nur gesendet, wenn du auf „Erlauben" tippst. Tippst du auf „Nein danke", wird nichts an Meta gesendet.</li>
</ul>
<p>Die einzige Ausnahme sind die anonymen Berichte von Apple auf dem iPhone, die in Abschnitt 8.11 beschrieben sind.</p>
<p><strong>Was nach deiner Zustimmung gesendet wird.</strong></p>
<ul>
<li>Das Meta SDK meldet an Meta, dass die App installiert und geöffnet wurde.</li>
<li>RevenueCat meldet an Meta, wenn du eine kostenlose Testphase startest, ein Abonnement abschließt, deine kostenlose Testphase in ein kostenpflichtiges Abonnement übergeht oder du einen Kauf tätigst, jeweils mit Preis und Währung.</li>
</ul>
<p>Mit diesen Ereignissen werden gesendet: eine zufällige ID, die das Meta SDK erzeugt, technische Gerätedaten (zum Beispiel Gerätemodell, Betriebssystem- und App-Version, Sprache, Zeitzone und IP-Adresse) und eine pseudonyme App-Nutzerkennung. Auf dem iPhone werden außerdem deine Werbe-ID (IDFA) und die gerätebezogene Anbieter-ID von Apple (IDFV) gesendet. Unter Android können außerdem Informationen darüber gesendet werden, woher deine Installation kam (Install-Referrer, zum Beispiel welche Werbekampagne zur Installation geführt hat), und, falls die Facebook-App installiert ist, eine ID aus dieser App.</p>
<p>Wir senden Meta niemals etwas, das du in der App schreibst, liest, aufnimmst oder bearbeitest, etwa deine Affirmationen, Visualisierungen, dein KI-Profil oder deine Antworten im Fragebogen, und nichts darüber, womit du gerade kämpfst.</p>
<p>Meta Platforms Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland („Meta") und wir sind gemeinsam verantwortlich (Art. 26 DSGVO) für die Erhebung dieser Daten in der App und ihre Übermittlung an Meta. Wir haben mit Meta vereinbart, wer von uns welche Datenschutzpflichten erfüllt (<a href="https://www.facebook.com/legal/controller_addendum" rel="noopener noreferrer" target="_blank">Vereinbarung von Meta für gemeinsam Verantwortliche</a>). Für die weitere Verarbeitung nach dem Empfang, zum Beispiel um Anzeigen zu messen und auszuspielen und eigene Produkte zu verbessern, ist Meta allein verantwortlich. Wie Meta Daten verarbeitet, erfährst du in der <a href="https://www.facebook.com/privacy/policy/" rel="noopener noreferrer" target="_blank">Datenschutzrichtlinie von Meta</a>. Du kannst deine Rechte bei uns oder bei Meta geltend machen. Meta kann die Daten an Meta Platforms, Inc. in den USA übermitteln (siehe Abschnitt 14).</p>
<p><strong>Wie du deine Einwilligung widerrufst.</strong> Du kannst deine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen:</p>
<ul>
<li>Auf dem iPhone: Schalte das Tracking für Neomind unter Einstellungen → Datenschutz & Sicherheit → Tracking aus. Öffne danach die App einmal, damit die Änderung wirksam wird.</li>
<li>Unter Android: Öffne in der Neomind-App Konto → Rechtliches → Werbeeinstellungen und wähle „Nein danke".</li>
</ul>
<p>Danach sendet dieses Gerät nichts mehr nach Abschnitt 8.10 an Meta. Deine Entscheidung gilt für jedes Gerät einzeln. Wenn du dasselbe Konto auf mehreren Geräten nutzt und es auf einem davon erlaubt hast, können Abonnementereignisse deines Kontos weiterhin an Meta gesendet werden. Um das vollständig zu beenden, widerrufe deine Einwilligung auf jedem Gerät. Rechtsgrundlage: deine Einwilligung, Art. 6 Abs. 1 lit. a DSGVO, und § 25 Abs. 1 TDDDG. Unsere Website verwendet kein Meta-Pixel und setzt keine Meta-Cookies.</p>
<p><strong>8.11 SKAdNetwork von Apple (nur iPhone)</strong><br>Unabhängig davon, ob du Tracking erlaubst, kann das SKAdNetwork von Apple an Meta einen Bericht senden, wenn eine Installation auf eine unserer Meta-Anzeigen zurückgeht, und ob danach eine kostenlose Testphase gestartet wurde. Apple sendet diese Berichte selbst, zeitverzögert und ohne Kennung, sodass weder Meta noch wir daraus erkennen können, wer du bist. Diese Berichte enthalten keine personenbezogenen Daten. Dafür teilt die App dem Betriebssystem von Apple nur mit, dass sie installiert und dass eine Testphase gestartet wurde; Apple entscheidet, wann und in welcher Form der Bericht gesendet wird. Rechtsgrundlage: unser berechtigtes Interesse an der Messung der Wirksamkeit unserer eigenen Werbung, Art. 6 Abs. 1 lit. f DSGVO. Du kannst jederzeit widersprechen (siehe Abschnitt 17).</p>
<p><strong>8.12 Fragen im Onboarding und „Mein Mix"</strong><br>In App-Versionen nach 1.0.4 stellt dir die App beim ersten Einrichten (Onboarding) einige Fragen, zum Beispiel was du verbessern möchtest, zu deiner Beziehung, wie du dich fühlst und was du loslassen möchtest. Die App nutzt diese Antworten nur auf deinem Gerät, um ohne KI 50 unserer integrierten Affirmationen für dich auszuwählen und die Texte des Onboardings anzupassen. Die Antworten werden nicht in deinem Konto gespeichert und weder an uns noch an andere gesendet. Das ist nicht der Fragebogen zur KI-Generierung, dessen Antworten an Anthropic gesendet werden (Abschnitte 5.3 und 8.3).</p>
<p>Folgende Angaben bleiben erhalten:</p>
<ul>
<li>Nach der Registrierung in deinem Konto gespeichert: die Liste der 50 Affirmationen („Mein Mix"), deine Übungserinnerung, falls du eine einrichtest (Uhrzeiten und Anzahl pro Tag), und deine Antwort darauf, wie du uns gefunden hast. Bis dahin werden sie auf deinem Gerät gespeichert.</li>
<li>Als App-Einstellungen auf deinem Gerät gespeichert: die gewählte Übungsdauer und der gewählte Hintergrund.</li>
<li>Wenn du deinen Vornamen eingibst, wird er bei der Registrierung per E-Mail für dich im Formular eingetragen. In deinem Konto wird er nur gespeichert, wenn du ihn mit diesem Formular absendest.</li>
</ul>
<p>Du kannst später einen neuen Mix erstellen, indem du erneut Fragen beantwortest. Auch diese Antworten werden nur auf deinem Gerät genutzt, und die neue Liste ersetzt die alte. Die Liste wird zusammen mit deinem Konto gelöscht. Rechtsgrundlage für „Mein Mix" und die Erinnerung: Art. 6 Abs. 1 lit. b DSGVO. Rechtsgrundlage für deine Antwort darauf, wie du uns gefunden hast: unser berechtigtes Interesse zu wissen, wie Menschen Neomind finden, Art. 6 Abs. 1 lit. f DSGVO. Dem kannst du jederzeit widersprechen (siehe Abschnitt 17).</p>
<p><strong>8.13 Anonymer Bildschirmzähler im Onboarding</strong><br>Um zu sehen, an welcher Stelle Menschen das Onboarding abbrechen, und um es zu verbessern, senden App-Versionen nach 1.0.4 beim Öffnen eines Bildschirms im Onboarding die Nummer des Bildschirms, die App-Version und die Plattform (iOS oder Android) an unser Backend (Supabase, gehostet in der EU, siehe Abschnitt 9.1). Wir speichern nur Tagessummen, zum Beispiel wie oft Bildschirm 7 an einem Tag unter iOS geöffnet wurde. Diese Tabelle enthält keine Nutzer-ID, keinen Namen, keine Geräte-ID, keine IP-Adresse und keine Antworten, und für den Zähler wird nichts auf deinem Gerät gespeichert. Wie bei jeder Anfrage über das Internet wird beim Senden der Nummer technisch bedingt deine IP-Adresse übertragen. Rechtsgrundlage: unser berechtigtes Interesse an der Verbesserung des Onboardings, Art. 6 Abs. 1 lit. f DSGVO. Die Summen sind anonym. Sie enthalten keine personenbezogenen Daten, und wir können sie weder dir noch einer anderen Person zuordnen.</p>`,
        },
      },
      {
        en: {
          head: '9. Third-Party Service Providers (Detailed)',
          body: `<p>To operate the Service, we use carefully selected service providers. Where they process personal data on our behalf, we conclude data processing agreements with them in accordance with Art. 28 GDPR. We do not sell your personal data. The following describes each provider, the data involved, and the safeguards.</p>
<p><strong>9.1 Supabase: backend hosting, authentication, database, and storage</strong><br>Data processed: account data, settings, your My Mix list, User-generated content, AI input and output, subscription status, technical/connection data, and the anonymous daily totals of the onboarding screen counter. Purpose: hosting our application backend; authenticating users; storing the database and uploaded files (images and audio). Legal basis: Art. 6(1)(b) GDPR (and Art. 6(1)(f) for security/operation, for app statistics, Section 8.9, for your answer to how you found us, Section 8.12, and for the screen counter, Section 8.13). Location: hosted on Amazon Web Services (AWS) infrastructure in the European Union (Frankfurt, Germany). Your account data, your content, and your uploaded files are therefore stored within the EU. Supabase Inc. is established in the United States, so limited remote access from outside the EEA (for example for support or maintenance) cannot be entirely excluded; such access is covered by the safeguards described in Section 14. Relationship: processor under Art. 28 GDPR.</p>
<p><strong>9.2 Anthropic: AI content generation</strong><br>Data processed: your AI profile, your questionnaire answers (including free text), your focus note, sample items from the set, the set's saved AI data, and the generated output (Section 5.3). The questionnaire here is the one for AI generation; your answers in the onboarding are not sent to Anthropic (Section 8.12). Purpose: generating affirmations and visualizations based on your input, accessed server-side through our backend. Legal basis: Art. 6(1)(b) GDPR. Location: may process data in the United States (see Section 14). Relationship: processor under Art. 28 GDPR. We use the provider's API and do not permit the use of your input to train its general models beyond what is contractually agreed for providing the service.</p>
<p><strong>9.3 RevenueCat: subscription management</strong><br>Data processed: subscription and purchase identifiers and entitlement status, and a pseudonymous app user identifier; on iOS also Apple Ads attribution data (for example campaign, ad group, search keyword, and whether the ad was tapped or viewed; see Section 8.8); only if you agreed to Meta ad measurement, also the identifiers and events described in Section 8.10, which RevenueCat sends to Meta on our behalf. App versions 1.0.0 to 1.0.4 also stored your email address there for customer support. Version 1.0.5 and later no longer do this and remove the stored address once you use the updated app while signed in. Purpose: validating and managing subscriptions and entitlements across the App Stores, and measuring our own App Store and Meta ads. Legal basis: Art. 6(1)(b) GDPR; Art. 6(1)(f) GDPR for the App Store ad measurement; Art. 6(1)(a) GDPR for sending events to Meta. Location: stores data in the United States (see Section 14). Relationship: processor under Art. 28 GDPR.</p>
<p><strong>9.4 Apple and Google: App Stores, payments, and platform sign-in</strong><br>Data processed: purchase, payment, and platform-authentication data that you provide directly to these platforms. Purpose: distributing the app, processing payments and subscriptions, and providing Sign in with Apple / Google Sign-In. Role: Apple and Google act as independent controllers for the platform and payment processes they operate. We do not receive your full payment details. Their processing is governed by their own privacy policies.</p>
<p><strong>9.5 Maileroo: email delivery</strong><br>Data processed: your email address and the content of the emails sent. Purpose: delivering transactional emails and, where applicable and with consent, other emails. Legal basis: Art. 6(1)(b) GDPR; Art. 6(1)(a) GDPR for marketing emails. Relationship: processor under Art. 28 GDPR.</p>
<p><strong>9.6 Cloudflare Turnstile: bot and abuse prevention</strong><br>Data processed: your IP address, basic technical and browser/device information, and interaction signals needed to tell humans apart from automated bots, together with a challenge token. Purpose: protecting our authentication and account forms (sign-up, sign-in, password reset, and email/password changes) against automated abuse, credential-stuffing, and spam. Legal basis: our legitimate interest in the security and integrity of the Service, Art. 6(1)(f) GDPR; this is a strictly necessary security measure and does not require consent. Provider: Cloudflare, Inc. Location: may process data in the United States (see Section 14). Relationship: processor under Art. 28 GDPR. Cloudflare Turnstile is designed to operate without tracking you across websites and without serving advertising.</p>
<p><strong>9.7 Sentry: crash and error monitoring</strong><br>Data processed: crash and error reports and related diagnostic information, such as the error type and stack trace, the app version and the screen or action in use at the time, device and operating-system information, a pseudonymous installation/user identifier, the IP address used to establish the connection, and a limited trail of preceding in-app events ("breadcrumbs") that may incidentally include content you were interacting with. Purpose: detecting, diagnosing, and fixing crashes and technical errors so we can keep the Service stable and secure. Legal basis: our legitimate interest in the stability, security, and correct operation of the Service, Art. 6(1)(f) GDPR; this is diagnostic error monitoring, not analytics or advertising, and does not require consent. Provider: Functional Software, Inc. (Sentry). Location: hosted in Sentry's European Union data region (Germany), so this does not involve a transfer to a third country. Relationship: processor under Art. 28 GDPR.</p>
<p><strong>9.8 Google: narration (Cloud Text-to-Speech and Gemini via Vertex AI)</strong><br>Data processed: the text of the affirmation or visualization to be read aloud, and the language and voice selected. No account data, AI profile, or questionnaire answers are sent. This also applies to the first practice session right after the onboarding, which in app versions after 1.0.4 plays without asking for your AI consent and only contains built-in affirmations (Sections 8.3 and 18). Purpose: generating the spoken audio for practice mode and offline downloads, accessed server-side through our backend. Legal basis: Art. 6(1)(b) GDPR. Provider: Google Cloud (Google Ireland Limited / Google LLC). Location: may process data outside the EU, including in the United States (see Section 14). Relationship: processor under Art. 28 GDPR. Under Google Cloud's terms, this data is not used to train Google's models.</p>
<p><strong>9.9 Analytics and advertising providers (only with consent)</strong><br>Measuring our Meta ads in the app is described in Section 8.10. See Section 11 for the full list of tools and conditions.</p>
<p>We may engage additional or alternative providers in the future for the same purposes; we will update this Policy accordingly and, where required, obtain your consent before activating them.</p>`,
        },
        de: {
          head: '9. Drittanbieter von Diensten (im Detail)',
          body: `<p>Zum Betrieb des Dienstes setzen wir sorgfältig ausgewählte Dienstleister ein. Soweit diese personenbezogene Daten in unserem Auftrag verarbeiten, schließen wir mit ihnen Auftragsverarbeitungsverträge nach Art. 28 DSGVO. Wir verkaufen deine personenbezogenen Daten nicht. Im Folgenden werden die einzelnen Anbieter, die betroffenen Daten und die Schutzmaßnahmen beschrieben.</p>
<p><strong>9.1 Supabase: Backend-Hosting, Authentifizierung, Datenbank und Speicher</strong><br>Verarbeitete Daten: Kontodaten, Einstellungen, deine Liste „Mein Mix", nutzergenerierte Inhalte, KI-Eingaben und -Ausgaben, Abonnementstatus, technische Daten/Verbindungsdaten sowie die anonymen Tagessummen des Bildschirmzählers im Onboarding. Zweck: Hosting unseres Anwendungs-Backends; Authentifizierung von Nutzern; Speicherung der Datenbank und hochgeladener Dateien (Bilder und Audio). Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (und Art. 6 Abs. 1 lit. f für Sicherheit/Betrieb, für App-Statistiken, Abschnitt 8.9, für deine Antwort darauf, wie du uns gefunden hast, Abschnitt 8.12, sowie für den Bildschirmzähler, Abschnitt 8.13). Standort: gehostet auf der Infrastruktur von Amazon Web Services (AWS) in der Europäischen Union (Frankfurt, Deutschland). Deine Kontodaten, deine Inhalte und deine hochgeladenen Dateien werden somit innerhalb der EU gespeichert. Supabase Inc. hat seinen Sitz in den Vereinigten Staaten, sodass ein eingeschränkter Fernzugriff von außerhalb des EWR (etwa zu Support- oder Wartungszwecken) nicht vollständig ausgeschlossen werden kann; ein solcher Zugriff ist durch die in Abschnitt 14 beschriebenen Garantien abgedeckt. Verhältnis: Auftragsverarbeiter nach Art. 28 DSGVO.</p>
<p><strong>9.2 Anthropic: KI-Inhaltserstellung</strong><br>Verarbeitete Daten: dein KI-Profil, deine Antworten im Fragebogen (einschließlich Freitext), dein Fokushinweis, Beispieleinträge aus dem Set, die gespeicherten KI-Daten des Sets und das generierte Ergebnis (Abschnitt 5.3). Gemeint ist hier der Fragebogen zur KI-Generierung; deine Antworten im Onboarding werden nicht an Anthropic gesendet (Abschnitt 8.12). Zweck: Erstellung von Affirmationen und Visualisierungen auf Grundlage deiner Eingaben, serverseitig über unser Backend aufgerufen. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO. Standort: kann Daten in den Vereinigten Staaten verarbeiten (siehe Abschnitt 14). Verhältnis: Auftragsverarbeiter nach Art. 28 DSGVO. Wir nutzen die API des Anbieters und gestatten nicht, deine Eingaben über das zur Erbringung des Dienstes vertraglich Vereinbarte hinaus zum Training seiner allgemeinen Modelle zu verwenden.</p>
<p><strong>9.3 RevenueCat: Abonnementverwaltung</strong><br>Verarbeitete Daten: Abonnement- und Kaufkennungen sowie Berechtigungsstatus und eine pseudonyme App-Nutzerkennung; unter iOS außerdem Apple-Ads-Attributionsdaten (zum Beispiel Kampagne, Anzeigengruppe, Suchwort und ob die Anzeige angetippt oder gesehen wurde; siehe Abschnitt 8.8); nur wenn du der Messung unserer Meta-Anzeigen zugestimmt hast, außerdem die in Abschnitt 8.10 beschriebenen Kennungen und Ereignisse, die RevenueCat in unserem Auftrag an Meta sendet. Die App-Versionen 1.0.0 bis 1.0.4 haben dort außerdem deine E-Mail-Adresse für den Kundensupport gespeichert. Ab Version 1.0.5 geschieht das nicht mehr, und die gespeicherte Adresse wird entfernt, sobald du die aktualisierte App angemeldet nutzt. Zweck: Validierung und Verwaltung von Abonnements und Berechtigungen über die App Stores hinweg sowie Messung unserer eigenen App-Store- und Meta-Anzeigen. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO; Art. 6 Abs. 1 lit. f DSGVO für die App-Store-Anzeigenmessung; Art. 6 Abs. 1 lit. a DSGVO für das Senden von Ereignissen an Meta. Standort: speichert Daten in den Vereinigten Staaten (siehe Abschnitt 14). Verhältnis: Auftragsverarbeiter nach Art. 28 DSGVO.</p>
<p><strong>9.4 Apple und Google: App Stores, Zahlungen und Plattform-Anmeldung</strong><br>Verarbeitete Daten: Kauf-, Zahlungs- und Plattform-Authentifizierungsdaten, die du direkt an diese Plattformen übermittelst. Zweck: Vertrieb der App, Abwicklung von Zahlungen und Abonnements sowie Bereitstellung von „Anmelden mit Apple" / „Google-Anmeldung". Rolle: Apple und Google handeln als eigenständige Verantwortliche für die von ihnen betriebenen Plattform- und Zahlungsprozesse. Wir erhalten deine vollständigen Zahlungsdaten nicht. Ihre Verarbeitung richtet sich nach ihren eigenen Datenschutzerklärungen.</p>
<p><strong>9.5 Maileroo: E-Mail-Zustellung</strong><br>Verarbeitete Daten: deine E-Mail-Adresse und der Inhalt der versendeten E-Mails. Zweck: Zustellung transaktionaler E-Mails und, sofern zutreffend und mit Einwilligung, sonstiger E-Mails. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO; Art. 6 Abs. 1 lit. a DSGVO für Marketing-E-Mails. Verhältnis: Auftragsverarbeiter nach Art. 28 DSGVO.</p>
<p><strong>9.6 Cloudflare Turnstile: Bot- und Missbrauchsschutz</strong><br>Verarbeitete Daten: deine IP-Adresse, grundlegende technische sowie Browser-/Geräteinformationen und Interaktionssignale, die erforderlich sind, um Menschen von automatisierten Bots zu unterscheiden, zusammen mit einem Challenge-Token. Zweck: Schutz unserer Authentifizierungs- und Kontoformulare (Registrierung, Anmeldung, Passwort-Zurücksetzung sowie E-Mail-/Passwortänderungen) vor automatisiertem Missbrauch, Credential-Stuffing und Spam. Rechtsgrundlage: unser berechtigtes Interesse an der Sicherheit und Integrität des Dienstes, Art. 6 Abs. 1 lit. f DSGVO; es handelt sich um eine unbedingt erforderliche Sicherheitsmaßnahme, die keiner Einwilligung bedarf. Anbieter: Cloudflare, Inc. Standort: kann Daten in den Vereinigten Staaten verarbeiten (siehe Abschnitt 14). Verhältnis: Auftragsverarbeiter nach Art. 28 DSGVO. Cloudflare Turnstile ist darauf ausgelegt, ohne seitenübergreifendes Tracking und ohne Ausspielung von Werbung zu funktionieren.</p>
<p><strong>9.7 Sentry: Absturz- und Fehlerüberwachung</strong><br>Verarbeitete Daten: Absturz- und Fehlerberichte sowie zugehörige Diagnoseinformationen, etwa Fehlertyp und Stack-Trace, die App-Version und der zum jeweiligen Zeitpunkt genutzte Bildschirm bzw. die genutzte Aktion, Geräte- und Betriebssysteminformationen, eine pseudonyme Installations-/Nutzerkennung, die zum Verbindungsaufbau verwendete IP-Adresse sowie eine begrenzte Abfolge vorangegangener In-App-Ereignisse („Breadcrumbs"), die beiläufig Inhalte enthalten kann, mit denen du interagiert hast. Zweck: Erkennung, Diagnose und Behebung von Abstürzen und technischen Fehlern, um den Dienst stabil und sicher zu halten. Rechtsgrundlage: unser berechtigtes Interesse an der Stabilität, Sicherheit und dem ordnungsgemäßen Betrieb des Dienstes, Art. 6 Abs. 1 lit. f DSGVO; hierbei handelt es sich um diagnostische Fehlerüberwachung, nicht um Analyse oder Werbung, sodass keine Einwilligung erforderlich ist. Anbieter: Functional Software, Inc. (Sentry). Standort: gehostet in der EU-Datenregion von Sentry (Deutschland), sodass keine Übermittlung in ein Drittland erfolgt. Verhältnis: Auftragsverarbeiter nach Art. 28 DSGVO.</p>
<p><strong>9.8 Google: Vertonung (Cloud Text-to-Speech und Gemini über Vertex AI)</strong><br>Verarbeitete Daten: der Text der Affirmation oder Visualisierung, die vorgelesen werden soll, sowie die gewählte Sprache und Stimme. Es werden keine Kontodaten, kein KI-Profil und keine Antworten aus dem Fragebogen übermittelt. Das gilt auch für die erste Übung direkt nach dem Onboarding, die in App-Versionen nach 1.0.4 ohne Frage nach deiner KI-Einwilligung abgespielt wird und nur integrierte Affirmationen enthält (Abschnitte 8.3 und 18). Zweck: Erzeugung des gesprochenen Audios für den Übungsmodus und für Offline-Downloads, serverseitig über unser Backend aufgerufen. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO. Anbieter: Google Cloud (Google Ireland Limited / Google LLC). Standort: kann Daten außerhalb der EU verarbeiten, auch in den Vereinigten Staaten (siehe Abschnitt 14). Verhältnis: Auftragsverarbeiter nach Art. 28 DSGVO. Nach den Bedingungen von Google Cloud werden diese Daten nicht zum Training der Modelle von Google verwendet.</p>
<p><strong>9.9 Analyse- und Werbeanbieter (nur mit Einwilligung)</strong><br>Die Messung unserer Meta-Anzeigen in der App ist in Abschnitt 8.10 beschrieben. Die vollständige Liste der Tools und die Bedingungen findest du in Abschnitt 11.</p>
<p>Wir können künftig zusätzliche oder alternative Anbieter für dieselben Zwecke einsetzen; wir werden diese Erklärung entsprechend aktualisieren und, soweit erforderlich, deine Einwilligung einholen, bevor wir sie aktivieren.</p>`,
        },
      },
      {
        en: {
          head: '10. Local Storage, SDKs, and Device Identifiers',
          body: `<p>As a mobile application, Neomind does not use browser cookies in the traditional sense. However, to function, the app stores certain information on your device, such as:</p>
<ul>
<li>Authentication tokens and session information, stored securely on the device (for example, in the operating system's secure storage), so that you remain signed in.</li>
<li>Local app settings and cached content, to provide a smooth experience and enable offline access to some content.</li>
<li>Locally scheduled reminder/notification data (see Section 12).</li>
<li>Your My Mix list and the reminder from the onboarding, until they are saved to your account after you sign up. A copy of the list then stays on your device so that My Mix also works offline (see Section 8.12).</li>
</ul>
<p>This storage that is strictly necessary to provide the Service you requested does not require consent. Any storage of, or access to, information on your device by analytics or advertising tools (Section 11) is not strictly necessary and is therefore only carried out with your consent in accordance with § 25(1) TDDDG.</p>
<p>Apple Ads attribution is not one of the tools in Section 11: on iOS, the app also retrieves an attribution token from Apple's AdServices framework to measure our own App Store ads (Section 8.8). This token is generated by Apple's operating system; for this measurement, no advertising identifier (IDFA) is read and no tracking across other companies' apps or websites takes place.</p>
<p>If you agree to Meta ad measurement (Section 8.10), the Meta SDK stores a random Meta ID on your device. On iPhone, your advertising identifier (IDFA) and Apple's vendor device ID (IDFV) are also read and sent to Meta. On Android, the Meta SDK can also read where your install came from (install referrer) and, if the Facebook app is installed, an ID from that app. This only happens with your consent under § 25(1) TDDDG.</p>
<p>For the app statistics described in Section 8.9, the app reads its platform, app version, operating-system version, language and region settings and time zone from your device's operating system, and keeps a copy of the values it last sent on your device so that it only sends them again when something has changed or after you sign in. No device or advertising identifier is read.</p>
<p>For the screen counter described in Section 8.13, the app only sends the screen number, its own version and its platform, and stores nothing on your device.</p>`,
        },
        de: {
          head: '10. Lokale Speicherung, SDKs und Gerätekennungen',
          body: `<p>Als mobile Anwendung verwendet Neomind keine Browser-Cookies im herkömmlichen Sinne. Um zu funktionieren, speichert die App jedoch bestimmte Informationen auf deinem Gerät, etwa:</p>
<ul>
<li>Authentifizierungs-Tokens und Sitzungsinformationen, sicher auf dem Gerät gespeichert (zum Beispiel im sicheren Speicher des Betriebssystems), damit du angemeldet bleibst.</li>
<li>Lokale App-Einstellungen und zwischengespeicherte Inhalte, um ein reibungsloses Erlebnis zu bieten und den Offline-Zugriff auf einige Inhalte zu ermöglichen.</li>
<li>Lokal geplante Erinnerungs-/Benachrichtigungsdaten (siehe Abschnitt 12).</li>
<li>Deine Liste „Mein Mix" und die Erinnerung aus dem Onboarding, bis sie nach der Registrierung in deinem Konto gespeichert sind. Danach bleibt eine Kopie der Liste auf deinem Gerät, damit „Mein Mix" auch offline funktioniert (siehe Abschnitt 8.12).</li>
</ul>
<p>Diese Speicherung, die zur Bereitstellung des von dir angeforderten Dienstes unbedingt erforderlich ist, bedarf keiner Einwilligung. Jede Speicherung von oder jeder Zugriff auf Informationen auf deinem Gerät durch Analyse- oder Werbe-Tools (Abschnitt 11) ist nicht unbedingt erforderlich und erfolgt daher nur mit deiner Einwilligung gemäß § 25 Abs. 1 TDDDG.</p>
<p>Die Apple-Ads-Attribution gehört nicht zu den Tools in Abschnitt 11: Unter iOS ruft die App außerdem ein Attributions-Token über das AdServices-Framework von Apple ab, um unsere eigenen App-Store-Anzeigen zu messen (Abschnitt 8.8). Dieses Token wird vom Betriebssystem von Apple erzeugt; für diese Messung wird keine Werbe-ID (IDFA) ausgelesen und es findet kein Tracking über Apps oder Websites anderer Unternehmen statt.</p>
<p>Wenn du der Messung unserer Meta-Anzeigen zustimmst (Abschnitt 8.10), speichert das Meta SDK eine zufällige Meta-ID auf deinem Gerät. Auf dem iPhone werden außerdem deine Werbe-ID (IDFA) und die gerätebezogene Anbieter-ID von Apple (IDFV) ausgelesen und an Meta gesendet. Unter Android kann das Meta SDK außerdem auslesen, woher deine Installation kam (Install-Referrer), und, falls die Facebook-App installiert ist, eine ID aus dieser App. Das geschieht nur mit deiner Einwilligung nach § 25 Abs. 1 TDDDG.</p>
<p>Für die in Abschnitt 8.9 beschriebenen App-Statistiken liest die App ihre Plattform, App-Version, Betriebssystemversion, Sprach- und Regionseinstellungen und Zeitzone aus dem Betriebssystem deines Geräts aus und speichert auf deinem Gerät eine Kopie der zuletzt gesendeten Werte, damit sie diese nur dann erneut sendet, wenn sich etwas geändert hat oder nachdem du dich angemeldet hast. Es wird keine Geräte- oder Werbekennung ausgelesen.</p>
<p>Für den in Abschnitt 8.13 beschriebenen Bildschirmzähler sendet die App nur die Nummer des Bildschirms, ihre eigene Version und ihre Plattform und speichert nichts auf deinem Gerät.</p>`,
        },
      },
      {
        en: {
          head: '11. Analytics and Advertising Tools (Consent-Based)',
          body: `<p>We may use the following tools to analyse usage and to measure marketing. These tools are only activated if and after you have given your consent, and you can withdraw your consent at any time with effect for the future. Until you consent, these tools are not loaded and do not collect data through the Service. Some of these providers are located in or transfer data to the United States (see Section 14). Each provider's own privacy policy governs its processing as a controller or joint controller for its own purposes.</p>
<p><strong>11.1 Analytics</strong></p>
<ul>
<li><strong>Google Analytics / Google Analytics for Firebase (Google)</strong>. Purpose: usage and event analytics, understanding feature use and retention. Provider: Google (United States / EU). Legal basis: your consent, Art. 6(1)(a) GDPR; § 25(1) TDDDG.</li>
<li><strong>PostHog</strong>. Purpose: product analytics (funnels, retention, feature usage). Provider: PostHog; may be hosted in the EU or the US depending on our configuration. Legal basis: your consent, Art. 6(1)(a) GDPR; § 25(1) TDDDG.</li>
</ul>
<p><strong>11.2 Advertising and conversion measurement</strong></p>
<ul>
<li><strong>Meta SDK and Conversions API (Meta Platforms Ireland)</strong>. Active in the app on iPhone and Android, only after you agree. Details in Section 8.10. Not used on our website.</li>
<li><strong>Pinterest Tag (Pinterest)</strong>. Purpose: advertising measurement and audience building on Pinterest.</li>
<li><strong>TikTok Pixel (TikTok)</strong>. Purpose: advertising measurement and attribution on TikTok.</li>
<li><strong>Google Ads / AdMob (Google)</strong>. Purpose: advertising, conversion tracking, and campaign measurement.</li>
</ul>
<p>Legal basis for all of the above: your consent, Art. 6(1)(a) GDPR; and § 25(1) TDDDG for storage of or access to information on your device.</p>
<p>These advertising providers may act as independent controllers or joint controllers for their own purposes (for example, to build advertising profiles across services). Where joint controllership applies, we conclude the required arrangements under Art. 26 GDPR. For full details of their processing, please refer to each provider's privacy policy.</p>
<p>Note: Some of these tools are planned and may not be active at all times. We will keep this Policy up to date and only process data through a given tool once it is live and you have consented. You can manage or withdraw your consent at any time as described in Section 18. How to withdraw your consent for Meta on iPhone and Android is explained in Section 8.10.</p>`,
        },
        de: {
          head: '11. Analyse- und Werbe-Tools (einwilligungsbasiert)',
          body: `<p>Wir können die folgenden Tools einsetzen, um die Nutzung zu analysieren und Marketing zu messen. Diese Tools werden nur aktiviert, sofern und nachdem du deine Einwilligung erteilt hast, und du kannst deine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen. Bis zu deiner Einwilligung werden diese Tools nicht geladen und erheben über den Dienst keine Daten. Einige dieser Anbieter befinden sich in den Vereinigten Staaten oder übermitteln Daten dorthin (siehe Abschnitt 14). Für die Verarbeitung zu eigenen Zwecken als Verantwortlicher oder gemeinsam Verantwortlicher gilt die jeweils eigene Datenschutzerklärung des Anbieters.</p>
<p><strong>11.1 Analyse</strong></p>
<ul>
<li><strong>Google Analytics / Google Analytics for Firebase (Google)</strong>. Zweck: Nutzungs- und Ereignisanalyse, Verständnis von Funktionsnutzung und Bindung. Anbieter: Google (Vereinigte Staaten / EU). Rechtsgrundlage: deine Einwilligung, Art. 6 Abs. 1 lit. a DSGVO; § 25 Abs. 1 TDDDG.</li>
<li><strong>PostHog</strong>. Zweck: Produktanalyse (Funnels, Bindung, Funktionsnutzung). Anbieter: PostHog; je nach unserer Konfiguration ggf. in der EU oder den USA gehostet. Rechtsgrundlage: deine Einwilligung, Art. 6 Abs. 1 lit. a DSGVO; § 25 Abs. 1 TDDDG.</li>
</ul>
<p><strong>11.2 Werbung und Conversion-Messung</strong></p>
<ul>
<li><strong>Meta SDK und Conversions API (Meta Platforms Ireland)</strong>. In der App auf iPhone und Android aktiv, nur nachdem du zugestimmt hast. Einzelheiten in Abschnitt 8.10. Nicht auf unserer Website eingesetzt.</li>
<li><strong>Pinterest Tag (Pinterest)</strong>. Zweck: Werbemessung und Zielgruppenaufbau auf Pinterest.</li>
<li><strong>TikTok Pixel (TikTok)</strong>. Zweck: Werbemessung und Attribution auf TikTok.</li>
<li><strong>Google Ads / AdMob (Google)</strong>. Zweck: Werbung, Conversion-Tracking und Kampagnenmessung.</li>
</ul>
<p>Rechtsgrundlage für alle vorstehenden: deine Einwilligung, Art. 6 Abs. 1 lit. a DSGVO; und § 25 Abs. 1 TDDDG für das Speichern von oder den Zugriff auf Informationen auf deinem Gerät.</p>
<p>Diese Werbeanbieter können zu eigenen Zwecken als eigenständige Verantwortliche oder gemeinsam Verantwortliche handeln (zum Beispiel um dienstübergreifend Werbeprofile zu erstellen). Soweit eine gemeinsame Verantwortlichkeit besteht, schließen wir die erforderlichen Vereinbarungen nach Art. 26 DSGVO. Vollständige Einzelheiten zu ihrer Verarbeitung findest du in der Datenschutzerklärung des jeweiligen Anbieters.</p>
<p>Hinweis: Einige dieser Tools sind geplant und möglicherweise nicht immer aktiv. Wir halten diese Erklärung aktuell und verarbeiten Daten über ein bestimmtes Tool erst, sobald es aktiv ist und du eingewilligt hast. Du kannst deine Einwilligung jederzeit wie in Abschnitt 18 beschrieben verwalten oder widerrufen. Wie du deine Einwilligung für Meta auf iPhone und Android widerrufst, steht in Abschnitt 8.10.</p>`,
        },
      },
      {
        en: {
          head: '12. Push Notifications and Reminders',
          body: `<p>The Service offers reminders to support your practice habits. Currently these reminders are scheduled and delivered locally on your device and do not require us to process a server-side push token. If we introduce remote push notifications in the future, we will process a device push token through the relevant platform service (for example, Apple Push Notification service or the equivalent for Android) to deliver messages, and we will update this Policy accordingly. You can disable notifications at any time in your device settings. Legal basis: Art. 6(1)(b) GDPR for service-related reminders you set up; consent for any optional promotional notifications.</p>`,
        },
        de: {
          head: '12. Push-Benachrichtigungen und Erinnerungen',
          body: `<p>Der Dienst bietet Erinnerungen, um deine Übungsgewohnheiten zu unterstützen. Derzeit werden diese Erinnerungen lokal auf deinem Gerät geplant und zugestellt und erfordern keine Verarbeitung eines serverseitigen Push-Tokens durch uns. Sollten wir künftig Remote-Push-Benachrichtigungen einführen, verarbeiten wir zur Zustellung von Nachrichten einen Geräte-Push-Token über den jeweiligen Plattformdienst (zum Beispiel den Apple-Push-Notification-Dienst oder das entsprechende Pendant für Android) und aktualisieren diese Erklärung entsprechend. Du kannst Benachrichtigungen jederzeit in deinen Geräteeinstellungen deaktivieren. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO für von dir eingerichtete servicebezogene Erinnerungen; Einwilligung für etwaige optionale werbliche Benachrichtigungen.</p>`,
        },
      },
      {
        en: {
          head: '13. Sign in with Apple and Google',
          body: `<p>If you choose to sign in using Apple or Google, the respective provider authenticates you and shares a limited set of authentication data with us, such as a unique user identifier and, depending on the provider and your choices, your name or an email address (which may be a private relay address in the case of Apple). We use this data solely to create and secure your account and to sign you in. The authentication process itself is operated by Apple or Google as an independent controller under their own privacy policies. Legal basis: Art. 6(1)(b) GDPR.</p>`,
        },
        de: {
          head: '13. Anmelden mit Apple und Google',
          body: `<p>Wenn du dich für die Anmeldung über Apple oder Google entscheidest, authentifiziert dich der jeweilige Anbieter und übermittelt uns einen begrenzten Satz an Authentifizierungsdaten, etwa eine eindeutige Nutzerkennung und, je nach Anbieter und deiner Wahl, deinen Namen oder eine E-Mail-Adresse (bei Apple ggf. eine private Relay-Adresse). Wir nutzen diese Daten ausschließlich, um dein Konto zu erstellen und zu sichern und dich anzumelden. Der Authentifizierungsvorgang selbst wird von Apple oder Google als eigenständigem Verantwortlichen nach deren eigenen Datenschutzerklärungen betrieben. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO.</p>`,
        },
      },
      {
        en: {
          head: '14. International Data Transfers',
          body: `<p>Our database, our authentication service, and the files you upload are hosted on AWS infrastructure in the European Union (Frankfurt, Germany), and our crash and error monitoring runs in Sentry's European Union data region (Germany). This content is therefore stored within the EU and is not routinely transferred to a third country.</p>
<p>Some of our other service providers are located in, or process data in, the United States or other countries outside the EEA, which may not provide a level of data protection equivalent to that of the EU. In particular, our AI and narration providers (Anthropic and Google), our subscription and security/anti-abuse (Cloudflare Turnstile) providers, as well as our (consent-based) analytics and advertising providers, including Meta (Section 8.10), may process data in the United States. Meta Platforms, Inc. is certified under the EU-U.S. Data Privacy Framework. In addition, some of the providers that host data for us in the EU belong to groups established in the United States, so limited remote access from outside the EEA, for example for support or maintenance, cannot be entirely excluded.</p>
<p>Where we transfer personal data to a third country, we ensure appropriate safeguards in accordance with Chapter V of the GDPR, in particular:</p>
<ul>
<li>the European Commission's Standard Contractual Clauses (SCCs) pursuant to Art. 46(2)(c) GDPR, supplemented by additional measures where necessary; and/or</li>
<li>certification of the recipient under the EU-U.S. Data Privacy Framework (DPF) pursuant to an adequacy decision under Art. 45 GDPR, where the provider is certified; and/or</li>
<li>your explicit consent for specific transfers where applicable, Art. 49(1)(a) GDPR.</li>
</ul>
<p>You can request a copy of the relevant safeguards or further information about these transfers by contacting us at neomind.help@gmail.com.</p>`,
        },
        de: {
          head: '14. Internationale Datenübermittlungen',
          body: `<p>Unsere Datenbank, unser Authentifizierungsdienst und die von dir hochgeladenen Dateien werden auf AWS-Infrastruktur in der Europäischen Union (Frankfurt, Deutschland) gehostet, und unsere Absturz- und Fehlerüberwachung läuft in der EU-Datenregion von Sentry (Deutschland). Diese Inhalte werden somit innerhalb der EU gespeichert und nicht regelmäßig in ein Drittland übermittelt.</p>
<p>Einige unserer übrigen Dienstleister befinden sich in den Vereinigten Staaten oder anderen Ländern außerhalb des EWR oder verarbeiten dort Daten, die möglicherweise kein der EU gleichwertiges Datenschutzniveau bieten. Insbesondere können unsere Anbieter für KI und Vertonung (Anthropic und Google), unsere Anbieter für Abonnements und Sicherheit/Missbrauchsschutz (Cloudflare Turnstile) sowie unsere (einwilligungsbasierten) Analyse- und Werbeanbieter, darunter Meta (Abschnitt 8.10), Daten in den Vereinigten Staaten verarbeiten. Meta Platforms, Inc. ist nach dem EU-U.S. Data Privacy Framework zertifiziert. Zudem gehören einige der Anbieter, die Daten für uns in der EU hosten, zu Unternehmensgruppen mit Sitz in den Vereinigten Staaten, sodass ein eingeschränkter Fernzugriff von außerhalb des EWR, etwa zu Support- oder Wartungszwecken, nicht vollständig ausgeschlossen werden kann.</p>
<p>Soweit wir personenbezogene Daten in ein Drittland übermitteln, stellen wir geeignete Garantien gemäß Kapitel V der DSGVO sicher, insbesondere:</p>
<ul>
<li>die Standardvertragsklauseln (SCC) der Europäischen Kommission gemäß Art. 46 Abs. 2 lit. c DSGVO, soweit erforderlich durch ergänzende Maßnahmen flankiert; und/oder</li>
<li>die Zertifizierung des Empfängers nach dem EU-U.S. Data Privacy Framework (DPF) auf Grundlage eines Angemessenheitsbeschlusses nach Art. 45 DSGVO, soweit der Anbieter zertifiziert ist; und/oder</li>
<li>deine ausdrückliche Einwilligung für bestimmte Übermittlungen, soweit anwendbar, Art. 49 Abs. 1 lit. a DSGVO.</li>
</ul>
<p>Du kannst eine Kopie der einschlägigen Garantien oder weitere Informationen zu diesen Übermittlungen anfordern, indem du uns unter neomind.help@gmail.com kontaktierst.</p>`,
        },
      },
      {
        en: {
          head: '15. Data Retention and Deletion',
          body: `<p>We retain personal data only for as long as necessary for the purposes described in this Policy, or as required by law:</p>
<ul>
<li>Account data and User-generated content: for the duration of your account.</li>
<li>My Mix list: until you replace it with a new mix or delete your account.</li>
<li>Onboarding screen counter: the daily totals are not linked to any person and are kept without a fixed time limit. Deleting your account does not change them.</li>
<li>When you delete your account, we delete or anonymise your associated personal data and User-generated content, unless we are legally required or permitted to retain certain data (for example, to comply with statutory retention obligations or to establish, exercise, or defend legal claims; see also the Apple Ads and Meta bullets below).</li>
<li>Backups: residual copies in encrypted backups are deleted in the ordinary course of our backup rotation cycles.</li>
<li>AI generation usage counters: retained as long as needed to enforce monthly usage limits.</li>
<li>Narration audio: audio generated for your own content is stored with that content and deleted when you delete the item or your account. Downloaded audio on your device is deleted when you remove the download, withdraw your AI consent, or sign out.</li>
<li>Communications: support correspondence is retained as long as needed to handle your request and for a reasonable period thereafter.</li>
<li>Consent-based analytics/advertising data: retained according to the respective provider's retention periods and the scope of your consent.</li>
<li>Apple Ads attribution data (iOS): stored with your subscription record at our subscription provider. We keep it for as long as we evaluate our ad campaigns. This record, including the attribution data, is not deleted automatically when you delete your account, because we keep purchase history. It is only linked to a pseudonymous identifier. If you would like it deleted, contact us at neomind.help@gmail.com and we will delete it, unless we are legally required to keep it.</li>
<li>Meta ad measurement data (only if you agreed): Meta keeps event data it receives from apps for up to two years. Any further storage by Meta for its own purposes is governed by Meta's Privacy Policy. The identifiers used for this are stored with your subscription record at RevenueCat and handled like the Apple Ads data above. Deleting your account does not delete data already sent to Meta; you can contact Meta directly, or us at neomind.help@gmail.com.</li>
</ul>
<p>When the purpose of processing ceases and no legal retention obligation applies, we delete or anonymise the relevant data.</p>
<p><strong>Important:</strong> Deleting your account does not automatically cancel an active paid subscription. You must cancel any subscription separately through the relevant App Store.</p>`,
        },
        de: {
          head: '15. Speicherdauer und Löschung',
          body: `<p>Wir speichern personenbezogene Daten nur so lange, wie es für die in dieser Erklärung beschriebenen Zwecke erforderlich oder gesetzlich vorgeschrieben ist:</p>
<ul>
<li>Kontodaten und nutzergenerierte Inhalte: für die Dauer deines Kontos.</li>
<li>Liste „Mein Mix": bis du sie durch einen neuen Mix ersetzt oder dein Konto löschst.</li>
<li>Bildschirmzähler im Onboarding: Die Tagessummen sind keiner Person zugeordnet und werden ohne feste Frist aufbewahrt. Das Löschen deines Kontos ändert sie nicht.</li>
<li>Wenn du dein Konto löschst, löschen oder anonymisieren wir die damit verbundenen personenbezogenen Daten und nutzergenerierten Inhalte, sofern wir nicht gesetzlich verpflichtet oder berechtigt sind, bestimmte Daten aufzubewahren (zum Beispiel zur Erfüllung gesetzlicher Aufbewahrungspflichten oder zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen; siehe auch die Punkte zur Apple-Ads-Attribution und zu Meta unten).</li>
<li>Backups: Restkopien in verschlüsselten Backups werden im Zuge unserer üblichen Backup-Rotationszyklen gelöscht.</li>
<li>Nutzungszähler der KI-Generierung: so lange aufbewahrt, wie es zur Durchsetzung der monatlichen Nutzungslimits erforderlich ist.</li>
<li>Vertonungs-Audio: Audio, das für deine eigenen Inhalte erzeugt wurde, wird mit diesen Inhalten gespeichert und gelöscht, wenn du den Eintrag oder dein Konto löschst. Heruntergeladenes Audio auf deinem Gerät wird gelöscht, wenn du den Download entfernst, deine KI-Einwilligung widerrufst oder dich abmeldest.</li>
<li>Kommunikation: Support-Korrespondenz wird so lange aufbewahrt, wie es zur Bearbeitung deines Anliegens erforderlich ist, sowie für einen angemessenen Zeitraum danach.</li>
<li>Einwilligungsbasierte Analyse-/Werbedaten: aufbewahrt entsprechend den Aufbewahrungsfristen des jeweiligen Anbieters und dem Umfang deiner Einwilligung.</li>
<li>Apple-Ads-Attributionsdaten (iOS): gespeichert mit deinem Abonnementdatensatz bei unserem Abonnement-Anbieter. Wir bewahren sie auf, solange wir unsere Werbekampagnen auswerten. Dieser Datensatz einschließlich der Attributionsdaten wird nicht automatisch gelöscht, wenn du dein Konto löschst, da wir die Kaufhistorie aufbewahren. Er ist nur mit einer pseudonymen Kennung verknüpft. Wenn du die Löschung wünschst, kontaktiere uns unter neomind.help@gmail.com, und wir löschen ihn, sofern wir nicht gesetzlich zur Aufbewahrung verpflichtet sind.</li>
<li>Daten zur Messung unserer Meta-Anzeigen (nur wenn du zugestimmt hast): Meta speichert Ereignisdaten, die es aus Apps erhält, höchstens zwei Jahre. Für eine weitere Speicherung durch Meta zu eigenen Zwecken gilt die Datenschutzrichtlinie von Meta. Die dafür genutzten Kennungen werden mit deinem Abonnementdatensatz bei RevenueCat gespeichert und wie die Apple-Ads-Daten oben behandelt. Das Löschen deines Kontos löscht keine Daten, die bereits an Meta gesendet wurden; du kannst dich direkt an Meta wenden oder an uns unter neomind.help@gmail.com.</li>
</ul>
<p>Wenn der Verarbeitungszweck entfällt und keine gesetzliche Aufbewahrungspflicht besteht, löschen oder anonymisieren wir die betreffenden Daten.</p>
<p><strong>Wichtig:</strong> Das Löschen deines Kontos kündigt ein aktives kostenpflichtiges Abonnement nicht automatisch. Du musst ein Abonnement separat über den jeweiligen App Store kündigen.</p>`,
        },
      },
      {
        en: {
          head: '16. Data Security',
          body: `<p>We implement appropriate technical and organisational measures (TOMs) to protect your personal data against unauthorised access, loss, misuse, alteration, or disclosure. These include, among others:</p>
<ul>
<li>encryption of data in transit (e.g. TLS) between the app and our backend;</li>
<li>access controls and authentication for our systems;</li>
<li>row-level security so that user data is scoped to the respective account;</li>
<li>secure on-device storage of authentication tokens; and</li>
<li>the principle of least privilege for access to personal data.</li>
</ul>
<p>No method of transmission over the internet or method of electronic storage is completely secure, and we cannot guarantee absolute security. In the event of a personal data breach that is likely to result in a high risk to your rights and freedoms, we will notify you and the competent supervisory authority as required by Art. 33 and 34 GDPR.</p>`,
        },
        de: {
          head: '16. Datensicherheit',
          body: `<p>Wir treffen geeignete technische und organisatorische Maßnahmen (TOM), um deine personenbezogenen Daten vor unbefugtem Zugriff, Verlust, Missbrauch, Veränderung oder Offenlegung zu schützen. Dazu gehören unter anderem:</p>
<ul>
<li>Verschlüsselung der Daten während der Übertragung (z. B. TLS) zwischen der App und unserem Backend;</li>
<li>Zugriffskontrollen und Authentifizierung für unsere Systeme;</li>
<li>Row-Level-Security, sodass Nutzerdaten auf das jeweilige Konto beschränkt sind;</li>
<li>sichere geräteseitige Speicherung von Authentifizierungs-Tokens; und</li>
<li>das Prinzip der geringstmöglichen Berechtigung für den Zugriff auf personenbezogene Daten.</li>
</ul>
<p>Keine Methode der Übertragung über das Internet und keine Methode der elektronischen Speicherung ist vollständig sicher, und wir können keine absolute Sicherheit garantieren. Im Falle einer Verletzung des Schutzes personenbezogener Daten, die voraussichtlich ein hohes Risiko für deine Rechte und Freiheiten zur Folge hat, benachrichtigen wir dich und die zuständige Aufsichtsbehörde, wie in Art. 33 und 34 DSGVO vorgesehen.</p>`,
        },
      },
      {
        en: {
          head: '17. Your Rights in Detail',
          body: `<p>Subject to the conditions of applicable data protection law, you have the following rights regarding your personal data:</p>
<ul>
<li><strong>Right of access (Art. 15 GDPR):</strong> you may ask us to confirm whether we process your data and to obtain a copy of that data and information about the processing.</li>
<li><strong>Right to rectification (Art. 16 GDPR):</strong> you may ask us to correct inaccurate data or complete incomplete data.</li>
<li><strong>Right to erasure (Art. 17 GDPR):</strong> you may ask us to delete your data where one of the legal grounds applies (for example, the data is no longer necessary, or you withdraw consent).</li>
<li><strong>Right to restriction (Art. 18 GDPR):</strong> you may ask us to restrict processing in certain circumstances, for example while the accuracy of data is being verified.</li>
<li><strong>Right to data portability (Art. 20 GDPR):</strong> you may ask to receive the data you provided to us in a structured, commonly used, machine-readable format, and to have it transmitted to another controller where technically feasible.</li>
<li><strong>Right to object (Art. 21 GDPR):</strong> you may object, on grounds relating to your particular situation, to processing based on our legitimate interests. You may object to processing for direct marketing purposes at any time.</li>
<li><strong>Right to withdraw consent (Art. 7(3) GDPR):</strong> where processing is based on consent, you may withdraw it at any time with effect for the future, without affecting the lawfulness of processing before the withdrawal.</li>
</ul>
<p>To exercise these rights, contact us at neomind.help@gmail.com. We may need to verify your identity before responding. We will respond within the statutory time limits (generally one month, extendable where permitted). You can also delete your account at any time using the account deletion function in the app (see Section 15).</p>
<p><strong>Right to lodge a complaint:</strong> You have the right to lodge a complaint with a data protection supervisory authority. The authority competent for us is:</p>
<p>Der Hessische Beauftragte für Datenschutz und Informationsfreiheit (HBDI)<br>Postfach 3163, 65021 Wiesbaden, Germany<br>Website: <a href="https://datenschutz.hessen.de">https://datenschutz.hessen.de</a></p>
<p>You may also contact the supervisory authority of your habitual residence or place of the alleged infringement.</p>`,
        },
        de: {
          head: '17. Deine Rechte im Detail',
          body: `<p>Vorbehaltlich der Voraussetzungen des geltenden Datenschutzrechts hast du folgende Rechte hinsichtlich deiner personenbezogenen Daten:</p>
<ul>
<li><strong>Auskunftsrecht (Art. 15 DSGVO):</strong> Du kannst von uns eine Bestätigung verlangen, ob wir deine Daten verarbeiten, sowie eine Kopie dieser Daten und Informationen über die Verarbeitung erhalten.</li>
<li><strong>Recht auf Berichtigung (Art. 16 DSGVO):</strong> Du kannst von uns die Berichtigung unrichtiger Daten oder die Vervollständigung unvollständiger Daten verlangen.</li>
<li><strong>Recht auf Löschung (Art. 17 DSGVO):</strong> Du kannst die Löschung deiner Daten verlangen, sofern einer der gesetzlichen Gründe vorliegt (zum Beispiel, dass die Daten nicht mehr erforderlich sind oder du deine Einwilligung widerrufst).</li>
<li><strong>Recht auf Einschränkung (Art. 18 DSGVO):</strong> Du kannst unter bestimmten Umständen die Einschränkung der Verarbeitung verlangen, zum Beispiel während die Richtigkeit von Daten überprüft wird.</li>
<li><strong>Recht auf Datenübertragbarkeit (Art. 20 DSGVO):</strong> Du kannst verlangen, die uns von dir bereitgestellten Daten in einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten und sie, soweit technisch machbar, an einen anderen Verantwortlichen übermitteln zu lassen.</li>
<li><strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Du kannst aus Gründen, die sich aus deiner besonderen Situation ergeben, der auf unseren berechtigten Interessen beruhenden Verarbeitung widersprechen. Einer Verarbeitung zu Zwecken der Direktwerbung kannst du jederzeit widersprechen.</li>
<li><strong>Recht auf Widerruf der Einwilligung (Art. 7 Abs. 3 DSGVO):</strong> Soweit die Verarbeitung auf einer Einwilligung beruht, kannst du diese jederzeit mit Wirkung für die Zukunft widerrufen, ohne dass die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung berührt wird.</li>
</ul>
<p>Zur Ausübung dieser Rechte kontaktiere uns unter neomind.help@gmail.com. Wir müssen gegebenenfalls deine Identität überprüfen, bevor wir antworten. Wir antworten innerhalb der gesetzlichen Fristen (in der Regel ein Monat, soweit zulässig verlängerbar). Du kannst dein Konto außerdem jederzeit über die Kontolöschfunktion in der App löschen (siehe Abschnitt 15).</p>
<p><strong>Recht auf Beschwerde:</strong> Du hast das Recht, dich bei einer Datenschutzaufsichtsbehörde zu beschweren. Die für uns zuständige Behörde ist:</p>
<p>Der Hessische Beauftragte für Datenschutz und Informationsfreiheit (HBDI)<br>Postfach 3163, 65021 Wiesbaden, Deutschland<br>Website: <a href="https://datenschutz.hessen.de">https://datenschutz.hessen.de</a></p>
<p>Du kannst dich auch an die Aufsichtsbehörde deines gewöhnlichen Aufenthaltsorts oder des Orts des mutmaßlichen Verstoßes wenden.</p>`,
        },
      },
      {
        en: {
          head: '18. Consent Management and Withdrawal',
          body: `<p>Where processing is based on your consent (in particular analytics and advertising, Section 11), we ask for it in the app before the relevant tool is activated. For Meta, this is Apple's tracking prompt on iPhone and our own pop-up on Android (see below). You can also contact us at any time to review or change your choices. Withdrawing consent is as easy as giving it, and it does not affect the lawfulness of processing carried out before the withdrawal. If you are under 16 years of age, your consent must be given or authorised by a parent or legal guardian (Art. 8 GDPR).</p>
<p><strong>Meta ad measurement.</strong> On iPhone, the app asks through Apple's tracking prompt. You can change your choice at any time under Settings → Privacy & Security → Tracking, then open the app once so the change takes effect. On Android, the app asks in its own pop-up. You can withdraw at any time in the app under Account → Legal → Ad preferences by choosing "No thanks". After that, nothing more is sent to Meta from that device under Section 8.10. Your choice applies to each device separately (see Section 8.10).</p>
<p><strong>AI consent.</strong> Before any of your data is shared with our AI providers, Anthropic (AI generation) and Google (narration), the app asks for your permission. The request appears the first time you start playback in practice mode, download a set, or use AI generation, and names both providers and what each receives. There is one exception: in app versions after 1.0.4, the first practice session right after the onboarding plays without this request. It only contains our own built-in affirmations, which contain none of your data. If the audio for one of these texts does not exist yet, only that text, the language and the voice are sent to Google, and no account data. After this session, the app asks as described. If you choose "Not now", AI generation, playback in practice mode, and downloads stay turned off, and from then on nothing is sent to these providers. You can review your choice, see when you agreed, and withdraw it at any time in the app under Account → Legal → AI Consent. After a withdrawal, none of your data is sent to these providers any more, and all downloads and saved narration on your device are deleted. Content already generated stays in your account.</p>`,
        },
        de: {
          head: '18. Verwaltung und Widerruf der Einwilligung',
          body: `<p>Soweit die Verarbeitung auf deiner Einwilligung beruht (insbesondere Analyse und Werbung, Abschnitt 11), fragen wir dich in der App danach, bevor das betreffende Tool aktiviert wird. Für Meta ist das auf dem iPhone die Tracking-Abfrage von Apple und unter Android unser eigenes Pop-up (siehe unten). Du kannst uns außerdem jederzeit kontaktieren, um deine Entscheidungen zu überprüfen oder zu ändern. Der Widerruf der Einwilligung ist ebenso einfach wie ihre Erteilung und berührt nicht die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung. Wenn du jünger als 16 Jahre bist, muss deine Einwilligung von einem Elternteil oder gesetzlichen Vertreter erteilt oder genehmigt werden (Art. 8 DSGVO).</p>
<p><strong>Messung unserer Meta-Anzeigen.</strong> Auf dem iPhone fragt die App über die Tracking-Abfrage von Apple. Du kannst deine Entscheidung jederzeit unter Einstellungen → Datenschutz & Sicherheit → Tracking ändern. Öffne danach die App einmal, damit die Änderung wirksam wird. Unter Android fragt die App in einem eigenen Pop-up. Du kannst jederzeit in der App unter Konto → Rechtliches → Werbeeinstellungen widerrufen, indem du „Nein danke" wählst. Danach sendet dieses Gerät nichts mehr nach Abschnitt 8.10 an Meta. Deine Entscheidung gilt für jedes Gerät einzeln (siehe Abschnitt 8.10).</p>
<p><strong>KI-Einwilligung.</strong> Bevor Daten von dir an unsere KI-Anbieter weitergegeben werden, Anthropic (KI-Generierung) und Google (Vertonung), bittet dich die App um deine Erlaubnis. Die Anfrage erscheint, wenn du zum ersten Mal die Wiedergabe im Übungsmodus startest, ein Set herunterlädst oder die KI-Generierung nutzt, und nennt beide Anbieter und was jeder von ihnen erhält. Es gibt eine Ausnahme: In App-Versionen nach 1.0.4 wird die erste Übung direkt nach dem Onboarding ohne diese Anfrage abgespielt. Sie enthält nur unsere eigenen integrierten Affirmationen, in denen keine Daten von dir stehen. Wenn es das Audio zu einem dieser Texte noch nicht gibt, werden nur dieser Text, die Sprache und die Stimme an Google gesendet, keine Kontodaten. Nach dieser Übung fragt die App wie beschrieben. Wenn du „Nicht jetzt" wählst, bleiben KI-Generierung, Wiedergabe im Übungsmodus und Downloads ausgeschaltet, und ab dann wird nichts an diese Anbieter gesendet. Du kannst deine Entscheidung jederzeit in der App unter Konto → Rechtliches → KI-Einwilligung einsehen, sehen, wann du zugestimmt hast, und sie widerrufen. Nach einem Widerruf werden keine Daten von dir mehr an diese Anbieter gesendet, und alle Downloads und gespeicherten Vertonungen auf deinem Gerät werden gelöscht. Bereits erzeugte Inhalte bleiben in deinem Konto.</p>`,
        },
      },
      {
        en: {
          head: '19. Children',
          body: `<p>The Service is intended for a general audience and is not directed to children under 13. You must be at least 16 years of age to use the Service on your own; if you are between 13 and 15 years of age, you may use it only with the consent of a parent or legal guardian (see our Terms of Service). We do not knowingly collect personal data from children under 13. If you are a parent or guardian and believe that a child under 13 has provided us with personal data, please contact us at neomind.help@gmail.com so that we can take appropriate action, including deleting the data.</p>`,
        },
        de: {
          head: '19. Kinder',
          body: `<p>Der Dienst richtet sich an ein allgemeines Publikum und nicht an Kinder unter 13 Jahren. Um den Dienst eigenständig zu nutzen, musst du mindestens 16 Jahre alt sein; bist du zwischen 13 und 15 Jahre alt, darfst du ihn nur mit Zustimmung eines Elternteils oder gesetzlichen Vertreters nutzen (siehe unsere Nutzungsbedingungen). Wir erheben nicht wissentlich personenbezogene Daten von Kindern unter 13 Jahren. Wenn du ein Elternteil oder gesetzlicher Vertreter bist und Grund zu der Annahme hast, dass uns ein Kind unter 13 Jahren personenbezogene Daten übermittelt hat, kontaktiere uns bitte unter neomind.help@gmail.com, damit wir geeignete Maßnahmen ergreifen können, einschließlich der Löschung der Daten.</p>`,
        },
      },
      {
        en: {
          head: '20. Automated Decision-Making and Profiling',
          body: `<p>We do not use automated decision-making, including profiling, that produces legal effects concerning you or similarly significantly affects you within the meaning of Art. 22 GDPR. The AI feature generates content based on the input you provide but does not make decisions about you. The onboarding picks affirmations for you automatically on your device, without AI (Section 8.12); this has no such effect either. Where you consent to advertising tools (Section 11), in particular Meta (Section 8.10), those providers may carry out profiling for their own advertising purposes under their own responsibility; you can decline or withdraw consent at any time.</p>`,
        },
        de: {
          head: '20. Automatisierte Entscheidungsfindung und Profiling',
          body: `<p>Wir setzen keine automatisierte Entscheidungsfindung einschließlich Profiling ein, die dir gegenüber rechtliche Wirkung entfaltet oder dich in ähnlicher Weise erheblich beeinträchtigt im Sinne von Art. 22 DSGVO. Die KI-Funktion erstellt Inhalte auf Grundlage deiner Eingaben, trifft jedoch keine Entscheidungen über dich. Das Onboarding wählt auf deinem Gerät automatisch und ohne KI Affirmationen für dich aus (Abschnitt 8.12); auch das hat keine solche Wirkung. Soweit du in Werbe-Tools einwilligst (Abschnitt 11), insbesondere in Meta (Abschnitt 8.10), können diese Anbieter in eigener Verantwortung Profiling zu eigenen Werbezwecken durchführen; du kannst die Einwilligung jederzeit ablehnen oder widerrufen.</p>`,
        },
      },
      {
        en: {
          head: '21. Links to Third-Party Services',
          body: `<p>The Service or our communications may contain links to third-party websites or services (for example, app store pages or social media). We are not responsible for the privacy practices or content of those third parties. We encourage you to review the privacy policies of any third-party services you visit.</p>`,
        },
        de: {
          head: '21. Links zu Diensten Dritter',
          body: `<p>Der Dienst oder unsere Mitteilungen können Links zu Websites oder Diensten Dritter enthalten (zum Beispiel App-Store-Seiten oder soziale Medien). Wir sind nicht für die Datenschutzpraktiken oder Inhalte dieser Dritten verantwortlich. Wir empfehlen dir, die Datenschutzerklärungen der von dir besuchten Drittdienste zu prüfen.</p>`,
        },
      },
      {
        en: {
          head: '22. Changes to this Privacy Policy',
          body: `<p>We may update this Privacy Policy from time to time, for example when we add new features or service providers, or when legal requirements change. The current version is always available in the app and at https://getneomind.com. Where changes are material, we will inform you in an appropriate manner (for example, by email or via an in-app notice). The "Last updated" date at the top of this Policy indicates the latest revision. Where a change requires your consent, we will obtain it before the change takes effect.</p>`,
        },
        de: {
          head: '22. Änderungen dieser Datenschutzerklärung',
          body: `<p>Wir können diese Datenschutzerklärung von Zeit zu Zeit aktualisieren, zum Beispiel wenn wir neue Funktionen oder Dienstleister hinzufügen oder sich die rechtlichen Anforderungen ändern. Die aktuelle Fassung ist stets in der App und unter https://getneomind.com verfügbar. Bei wesentlichen Änderungen informieren wir dich in geeigneter Weise (zum Beispiel per E-Mail oder über einen Hinweis in der App). Das Datum „Zuletzt aktualisiert" am Anfang dieser Erklärung gibt die letzte Überarbeitung an. Soweit eine Änderung deine Einwilligung erfordert, holen wir diese ein, bevor die Änderung wirksam wird.</p>`,
        },
      },
      {
        en: {
          head: '23. Contact',
          body: `<p>For any privacy-related questions or to exercise your rights, please contact:</p>
<p>Leonidas Metenidis (Neomind)<br>Saligstraße 10, 63069 Offenbach am Main, Germany<br>Email: <a href="mailto:neomind.help@gmail.com">neomind.help@gmail.com</a></p>`,
        },
        de: {
          head: '23. Kontakt',
          body: `<p>Bei datenschutzbezogenen Fragen oder zur Ausübung deiner Rechte kontaktiere bitte:</p>
<p>Leonidas Metenidis (Neomind)<br>Saligstraße 10, 63069 Offenbach am Main, Deutschland<br>E-Mail: <a href="mailto:neomind.help@gmail.com">neomind.help@gmail.com</a></p>`,
        },
      },
    ],
  },

  cookie: {
    meta: {
      updated: {
        en: 'Last updated: 23 December 2026 · Effective date: 23 December 2026',
        de: 'Zuletzt aktualisiert: 23. Dezember 2026 · Gültig ab: 23. Dezember 2026',
      },
      note: {
        en: 'This Cookie Policy explains how cookies and similar technologies are used on our website (getneomind.com) and, where relevant, in the Neomind mobile app. It is drafted to align with the EU General Data Protection Regulation (GDPR) and the German Telecommunications Digital Services Data Protection Act (TDDDG). Cookies and similar technologies that are not strictly necessary are only used after you have given your consent, which you can withdraw at any time. This policy should be read together with our <a href="../privacy/">Privacy Policy</a>.',
        de: 'Diese Cookie-Richtlinie erläutert, wie Cookies und ähnliche Technologien auf unserer Website (getneomind.com) und, soweit relevant, in der mobilen Neomind-App eingesetzt werden. Sie ist darauf ausgerichtet, im Einklang mit der EU-Datenschutz-Grundverordnung (DSGVO) und dem Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz (TDDDG) zu stehen. Cookies und ähnliche Technologien, die nicht unbedingt erforderlich sind, werden erst eingesetzt, nachdem du deine Einwilligung erteilt hast; diese kannst du jederzeit widerrufen. Diese Richtlinie ist zusammen mit unserer <a href="../privacy/">Datenschutzerklärung</a> zu lesen.',
      },
    },
    sections: [
      {
        en: {
          head: '1. Controller and Contact',
          body: `<p>The party responsible for the use of cookies and similar technologies described here, within the meaning of Article 4(7) GDPR, is:</p>
<p>Leonidas Metenidis<br>Business designation: Neomind<br>Saligstraße 10, 63069 Offenbach am Main, Germany<br><br>Email: <a href="mailto:neomind.help@gmail.com">neomind.help@gmail.com</a><br>Website: <a href="https://getneomind.com">https://getneomind.com</a></p>
<p>For any questions about this Cookie Policy, please contact us at neomind.help@gmail.com.</p>`,
        },
        de: {
          head: '1. Verantwortlicher und Kontakt',
          body: `<p>Verantwortlicher für die hier beschriebene Verwendung von Cookies und ähnlichen Technologien im Sinne von Art. 4 Abs. 7 DSGVO ist:</p>
<p>Leonidas Metenidis<br>Geschäftsbezeichnung: Neomind<br>Saligstraße 10, 63069 Offenbach am Main, Deutschland<br><br>E-Mail: <a href="mailto:neomind.help@gmail.com">neomind.help@gmail.com</a><br>Website: <a href="https://getneomind.com">https://getneomind.com</a></p>
<p>Bei Fragen zu dieser Cookie-Richtlinie kannst du uns jederzeit unter neomind.help@gmail.com erreichen.</p>`,
        },
      },
      {
        en: {
          head: '2. What Are Cookies and Similar Technologies?',
          body: `<p>Cookies are small text files that a website stores on your device (computer, tablet, or smartphone) when you visit it. They are widely used to make websites work, to remember your choices, and to provide information to the website operator.</p>
<p>We use the term "cookies" in this policy to also cover similar technologies that store information on, or read information from, your device, such as:</p>
<ul>
<li><strong>Local storage</strong> and session storage in your browser (for example, to remember your selected language);</li>
<li><strong>Pixels and tags</strong> (small pieces of code, e.g. tracking pixels) used for analytics and advertising measurement;</li>
<li><strong>Software development kits (SDKs)</strong> and on-device storage used by the Neomind mobile app (see Section 7).</li>
</ul>
<p>Cookies can be "first-party" (set by us) or "third-party" (set by a provider whose service we embed). They can be "session" cookies, which are deleted when you close your browser, or "persistent" cookies, which remain for a set period or until you delete them.</p>`,
        },
        de: {
          head: '2. Was sind Cookies und ähnliche Technologien?',
          body: `<p>Cookies sind kleine Textdateien, die eine Website beim Besuch auf deinem Gerät (Computer, Tablet oder Smartphone) speichert. Sie werden weithin eingesetzt, damit Websites funktionieren, um deine Entscheidungen zu speichern und um dem Website-Betreiber Informationen bereitzustellen.</p>
<p>Wir verwenden den Begriff „Cookies" in dieser Richtlinie auch für ähnliche Technologien, die Informationen auf deinem Gerät speichern oder von ihm auslesen, etwa:</p>
<ul>
<li><strong>Local Storage</strong> und Session Storage in deinem Browser (zum Beispiel, um deine gewählte Sprache zu speichern);</li>
<li><strong>Pixel und Tags</strong> (kleine Code-Bestandteile, z. B. Tracking-Pixel) für Analyse und Werbemessung;</li>
<li><strong>Software Development Kits (SDKs)</strong> und gerätelokale Speicherung der mobilen Neomind-App (siehe Abschnitt 7).</li>
</ul>
<p>Cookies können „Erstanbieter-Cookies" (von uns gesetzt) oder „Drittanbieter-Cookies" (von einem Anbieter gesetzt, dessen Dienst wir einbinden) sein. Es gibt „Session-Cookies", die beim Schließen des Browsers gelöscht werden, und „persistente Cookies", die für einen festgelegten Zeitraum oder bis zu ihrer Löschung erhalten bleiben.</p>`,
        },
      },
      {
        en: {
          head: '3. Legal Basis for Using Cookies',
          body: `<p>The legal basis for using cookies depends on their purpose:</p>
<ul>
<li><strong>Strictly necessary cookies</strong> (Section 4.1) are used to provide a service you have expressly requested. Storing and reading this information is permitted without consent under § 25(2) TDDDG, and the related processing of personal data is based on our legitimate interest in operating a secure and functional website, Art. 6(1)(f) GDPR.</li>
<li><strong>All other cookies</strong>, in particular preference, analytics, and advertising cookies (Sections 4.2 to 4.4), are not strictly necessary. We store or access them on your device only with your prior consent under § 25(1) TDDDG, and we process the related personal data on the basis of your consent under Art. 6(1)(a) GDPR.</li>
</ul>
<p>You give your consent through our cookie banner and can change or withdraw it at any time with effect for the future (see Section 8). Withdrawing consent does not affect the lawfulness of processing carried out before the withdrawal.</p>`,
        },
        de: {
          head: '3. Rechtsgrundlage für den Einsatz von Cookies',
          body: `<p>Die Rechtsgrundlage für den Einsatz von Cookies hängt von ihrem Zweck ab:</p>
<ul>
<li><strong>Unbedingt erforderliche Cookies</strong> (Abschnitt 4.1) werden eingesetzt, um einen von dir ausdrücklich gewünschten Dienst bereitzustellen. Das Speichern und Auslesen dieser Informationen ist nach § 25 Abs. 2 TDDDG ohne Einwilligung zulässig, und die damit verbundene Verarbeitung personenbezogener Daten stützt sich auf unser berechtigtes Interesse am Betrieb einer sicheren und funktionsfähigen Website, Art. 6 Abs. 1 lit. f DSGVO.</li>
<li><strong>Alle anderen Cookies</strong>, insbesondere Präferenz-, Analyse- und Werbe-Cookies (Abschnitte 4.2 bis 4.4), sind nicht unbedingt erforderlich. Wir speichern sie auf deinem Gerät oder greifen darauf nur mit deiner vorherigen Einwilligung nach § 25 Abs. 1 TDDDG zu und verarbeiten die damit verbundenen personenbezogenen Daten auf Grundlage deiner Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO.</li>
</ul>
<p>Du erteilst deine Einwilligung über unser Cookie-Banner und kannst sie jederzeit mit Wirkung für die Zukunft ändern oder widerrufen (siehe Abschnitt 8). Der Widerruf der Einwilligung berührt nicht die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung.</p>`,
        },
      },
      {
        en: {
          head: '4. Categories of Cookies We Use',
          body: `<p><strong>4.1 Strictly necessary cookies</strong><br>These cookies are required for the website to function and cannot be switched off in our systems. They are typically set in response to actions you take, such as setting your privacy preferences, recording your cookie consent choices, remembering your selected language, or ensuring basic security and load balancing. No consent is required for these.</p>
<p><strong>4.2 Preference cookies</strong><br>These cookies allow the website to remember choices you make to give you enhanced, more personal features. Where these are not strictly necessary, we use them only with your consent.</p>
<p><strong>4.3 Analytics cookies</strong><br>These cookies help us understand how visitors interact with the website by collecting and reporting information, for example which pages are visited and how the website performs. We use these only with your consent. See Section 5 for the specific tools.</p>
<p><strong>4.4 Advertising and marketing cookies</strong><br>These cookies and pixels may be set through our site by advertising partners to measure the performance of our marketing campaigns, attribute installs and conversions, and build a profile of your interests. We use these only with your consent. See Section 5 for the specific tools.</p>`,
        },
        de: {
          head: '4. Kategorien von Cookies, die wir verwenden',
          body: `<p><strong>4.1 Unbedingt erforderliche Cookies</strong><br>Diese Cookies sind für den Betrieb der Website erforderlich und können in unseren Systemen nicht abgeschaltet werden. Sie werden in der Regel als Reaktion auf von dir vorgenommene Aktionen gesetzt, etwa das Festlegen deiner Datenschutzpräferenzen, das Speichern deiner Cookie-Einwilligungsentscheidungen, das Merken deiner gewählten Sprache oder die Gewährleistung grundlegender Sicherheit und Lastverteilung. Hierfür ist keine Einwilligung erforderlich.</p>
<p><strong>4.2 Präferenz-Cookies</strong><br>Diese Cookies ermöglichen es der Website, von dir getroffene Entscheidungen zu speichern, um dir verbesserte, persönlichere Funktionen zu bieten. Soweit diese nicht unbedingt erforderlich sind, setzen wir sie nur mit deiner Einwilligung ein.</p>
<p><strong>4.3 Analyse-Cookies</strong><br>Diese Cookies helfen uns zu verstehen, wie Besucher mit der Website interagieren, indem Informationen erhoben und gemeldet werden, zum Beispiel welche Seiten aufgerufen werden und wie die Website funktioniert. Wir setzen diese nur mit deiner Einwilligung ein. Die konkreten Tools findest du in Abschnitt 5.</p>
<p><strong>4.4 Werbe- und Marketing-Cookies</strong><br>Diese Cookies und Pixel können über unsere Website von Werbepartnern gesetzt werden, um die Leistung unserer Marketingkampagnen zu messen, Installationen und Conversions zuzuordnen und ein Profil deiner Interessen zu erstellen. Wir setzen diese nur mit deiner Einwilligung ein. Die konkreten Tools findest du in Abschnitt 5.</p>`,
        },
      },
      {
        en: {
          head: '5. Third-Party Cookies and Tools (Consent-Based)',
          body: `<p>Subject to your consent, we may use the following third-party tools, which may set cookies or use similar technologies. These tools are only loaded after you consent, and you can withdraw your consent at any time (see Section 8). Each provider acts as a controller or joint controller for its own purposes and processes data under its own privacy policy. Some of these providers are located in or transfer data to the United States (see Section 6).</p>
<p><strong>5.1 Analytics</strong></p>
<ul>
<li><strong>Google Analytics (Google)</strong>. Purpose: measuring website traffic and usage, understanding which pages and features are used. Provider: Google.</li>
<li><strong>PostHog</strong>. Purpose: product and website analytics (funnels, retention, feature usage). Provider: PostHog (may be hosted in the EU or the US depending on our configuration).</li>
</ul>
<p><strong>5.2 Advertising and conversion measurement</strong></p>
<ul>
<li><strong>Meta Pixel (Meta Platforms)</strong>. Not in use: our website has no Meta pixel and sets no Meta cookies. If we add it in the future, it will only load after your consent, and we will update this policy first.</li>
<li><strong>TikTok Pixel (TikTok)</strong>. Purpose: advertising measurement and attribution on TikTok.</li>
<li><strong>Pinterest Tag (Pinterest)</strong>. Purpose: advertising measurement and audience building on Pinterest.</li>
<li><strong>Google Ads (Google)</strong>. Purpose: advertising, conversion tracking, and campaign measurement.</li>
</ul>
<p>Some of these tools are planned and may not be active at all times. We will keep this policy up to date and only set a given cookie or load a given tool once it is live and you have consented. The categories shown in our cookie banner always reflect what is actually in use.</p>`,
        },
        de: {
          head: '5. Cookies und Tools von Drittanbietern (einwilligungsbasiert)',
          body: `<p>Vorbehaltlich deiner Einwilligung können wir die folgenden Tools von Drittanbietern einsetzen, die Cookies setzen oder ähnliche Technologien verwenden können. Diese Tools werden erst nach deiner Einwilligung geladen, und du kannst deine Einwilligung jederzeit widerrufen (siehe Abschnitt 8). Jeder Anbieter handelt zu eigenen Zwecken als Verantwortlicher oder gemeinsam Verantwortlicher und verarbeitet Daten nach seiner eigenen Datenschutzerklärung. Einige dieser Anbieter befinden sich in den Vereinigten Staaten oder übermitteln Daten dorthin (siehe Abschnitt 6).</p>
<p><strong>5.1 Analyse</strong></p>
<ul>
<li><strong>Google Analytics (Google)</strong>. Zweck: Messung von Website-Zugriffen und Nutzung, Verständnis dafür, welche Seiten und Funktionen genutzt werden. Anbieter: Google.</li>
<li><strong>PostHog</strong>. Zweck: Produkt- und Website-Analyse (Funnels, Bindung, Funktionsnutzung). Anbieter: PostHog (je nach unserer Konfiguration ggf. in der EU oder den USA gehostet).</li>
</ul>
<p><strong>5.2 Werbung und Conversion-Messung</strong></p>
<ul>
<li><strong>Meta Pixel (Meta Platforms)</strong>. Nicht im Einsatz: Unsere Website verwendet kein Meta-Pixel und setzt keine Meta-Cookies. Sollten wir es künftig einsetzen, wird es erst nach deiner Einwilligung geladen, und wir aktualisieren vorher diese Richtlinie.</li>
<li><strong>TikTok Pixel (TikTok)</strong>. Zweck: Werbemessung und Attribution auf TikTok.</li>
<li><strong>Pinterest Tag (Pinterest)</strong>. Zweck: Werbemessung und Zielgruppenaufbau auf Pinterest.</li>
<li><strong>Google Ads (Google)</strong>. Zweck: Werbung, Conversion-Tracking und Kampagnenmessung.</li>
</ul>
<p>Einige dieser Tools sind geplant und möglicherweise nicht immer aktiv. Wir halten diese Richtlinie aktuell und setzen ein bestimmtes Cookie oder laden ein bestimmtes Tool erst, sobald es aktiv ist und du eingewilligt hast. Die in unserem Cookie-Banner angezeigten Kategorien spiegeln stets das tatsächlich Eingesetzte wider.</p>`,
        },
      },
      {
        en: {
          head: '6. International Data Transfers',
          body: `<p>Some of the third-party providers listed in Section 5 are located in, or process data in, the United States or other countries outside the European Economic Area (EEA), which may not provide a level of data protection equivalent to that of the EU.</p>
<p>Where data is transferred to a third country, we and the respective providers rely on appropriate safeguards in accordance with Chapter V of the GDPR, in particular the European Commission's Standard Contractual Clauses (Art. 46(2)(c) GDPR) and/or certification under the EU-U.S. Data Privacy Framework (Art. 45 GDPR), where applicable. Where required, such transfers are additionally based on your consent (Art. 49(1)(a) GDPR). Further details are available in our <a href="../privacy/">Privacy Policy</a> and from each provider.</p>`,
        },
        de: {
          head: '6. Internationale Datenübermittlungen',
          body: `<p>Einige der in Abschnitt 5 aufgeführten Drittanbieter befinden sich in den Vereinigten Staaten oder anderen Ländern außerhalb des Europäischen Wirtschaftsraums (EWR) oder verarbeiten dort Daten, die möglicherweise kein der EU gleichwertiges Datenschutzniveau bieten.</p>
<p>Soweit Daten in ein Drittland übermittelt werden, stützen wir und die jeweiligen Anbieter uns auf geeignete Garantien gemäß Kapitel V der DSGVO, insbesondere die Standardvertragsklauseln der Europäischen Kommission (Art. 46 Abs. 2 lit. c DSGVO) und/oder eine Zertifizierung nach dem EU-U.S. Data Privacy Framework (Art. 45 DSGVO), soweit anwendbar. Soweit erforderlich, stützen sich solche Übermittlungen zusätzlich auf deine Einwilligung (Art. 49 Abs. 1 lit. a DSGVO). Weitere Einzelheiten findest du in unserer <a href="../privacy/">Datenschutzerklärung</a> und beim jeweiligen Anbieter.</p>`,
        },
      },
      {
        en: {
          head: '7. The Neomind Mobile App',
          body: `<p>As a mobile application, the Neomind app does not use browser cookies in the traditional sense. To function, however, it stores certain information on your device, such as authentication tokens and session information (kept in secure device storage so you stay signed in), local app settings, and cached content. This strictly necessary storage does not require consent.</p>
<p>The analytics and advertising tools listed in Section 11 of our Privacy Policy are not strictly necessary and are used only with your consent, which you can manage or withdraw at any time as described in Section 18 of our Privacy Policy. On iOS, the app also uses Apple's AdServices framework to measure our own App Store ads; see Section 8.8 of our Privacy Policy. If you agree, the app also uses Meta's SDK to measure our Facebook and Instagram ads, on iPhone through Apple's tracking prompt and on Android through our own pop-up; see Section 8.10 of our Privacy Policy, which also explains how to withdraw. On iPhone, Apple's anonymous SKAdNetwork reports can reach Meta whatever you choose; see Section 8.11 of our Privacy Policy. The app also stores its platform, version, language and region settings and time zone with your account for app statistics, based on our legitimate interest; see Section 8.9 of our Privacy Policy. For full details of how the app processes data, please see our <a href="../privacy/">Privacy Policy</a>.</p>`,
        },
        de: {
          head: '7. Die mobile Neomind-App',
          body: `<p>Als mobile Anwendung verwendet die Neomind-App keine Browser-Cookies im herkömmlichen Sinne. Um zu funktionieren, speichert sie jedoch bestimmte Informationen auf deinem Gerät, etwa Authentifizierungs-Tokens und Sitzungsinformationen (im sicheren Gerätespeicher abgelegt, damit du angemeldet bleibst), lokale App-Einstellungen und zwischengespeicherte Inhalte. Diese unbedingt erforderliche Speicherung bedarf keiner Einwilligung.</p>
<p>Die in Abschnitt 11 unserer Datenschutzerklärung aufgeführten Analyse- und Werbe-Tools sind nicht unbedingt erforderlich und werden nur mit deiner Einwilligung eingesetzt, die du jederzeit wie in Abschnitt 18 unserer Datenschutzerklärung beschrieben verwalten oder widerrufen kannst. Unter iOS nutzt die App außerdem das AdServices-Framework von Apple, um unsere eigenen App-Store-Anzeigen zu messen; siehe Abschnitt 8.8 unserer Datenschutzerklärung. Wenn du zustimmst, nutzt die App außerdem das SDK von Meta, um unsere Facebook- und Instagram-Anzeigen zu messen, auf dem iPhone über die Tracking-Abfrage von Apple und unter Android über unser eigenes Pop-up; siehe Abschnitt 8.10 unserer Datenschutzerklärung, wo auch der Widerruf erklärt ist. Auf dem iPhone können die anonymen SKAdNetwork-Berichte von Apple Meta unabhängig von deiner Entscheidung erreichen; siehe Abschnitt 8.11 unserer Datenschutzerklärung. Außerdem speichert die App für App-Statistiken ihre Plattform, Version, Sprach- und Regionseinstellungen und Zeitzone mit deinem Konto (berechtigtes Interesse; siehe Abschnitt 8.9 unserer Datenschutzerklärung). Vollständige Einzelheiten dazu, wie die App Daten verarbeitet, findest du in unserer <a href="../privacy/">Datenschutzerklärung</a>.</p>`,
        },
      },
      {
        en: {
          head: '8. How to Manage and Withdraw Your Consent',
          body: `<p>When you first visit our website, our cookie banner lets you accept or reject non-essential cookies. You can change your choices at any time, with effect for the future, by reopening the cookie settings on our website.</p>
<p>You can also manage cookies through your browser, which usually allows you to:</p>
<ul>
<li>see what cookies are stored and delete them individually or all at once;</li>
<li>block third-party cookies;</li>
<li>block cookies from particular sites;</li>
<li>block all cookies; and</li>
<li>delete all cookies when you close your browser.</li>
</ul>
<p>Please note that blocking or deleting strictly necessary cookies may affect the functionality of the website. Many browsers also offer a "Do Not Track" signal; because there is no uniform standard for how such signals must be handled, our website responds to your choices made via the cookie banner. You may also be able to opt out of certain advertising cookies via industry tools such as <a href="https://www.youronlinechoices.eu" rel="noopener noreferrer" target="_blank">Your Online Choices</a>.</p>`,
        },
        de: {
          head: '8. Verwaltung und Widerruf deiner Einwilligung',
          body: `<p>Wenn du unsere Website zum ersten Mal besuchst, kannst du über unser Cookie-Banner nicht erforderliche Cookies annehmen oder ablehnen. Du kannst deine Entscheidungen jederzeit mit Wirkung für die Zukunft ändern, indem du die Cookie-Einstellungen auf unserer Website erneut öffnest.</p>
<p>Du kannst Cookies auch über deinen Browser verwalten, der dir in der Regel ermöglicht:</p>
<ul>
<li>zu sehen, welche Cookies gespeichert sind, und sie einzeln oder insgesamt zu löschen;</li>
<li>Drittanbieter-Cookies zu blockieren;</li>
<li>Cookies bestimmter Websites zu blockieren;</li>
<li>alle Cookies zu blockieren; und</li>
<li>beim Schließen des Browsers alle Cookies zu löschen.</li>
</ul>
<p>Bitte beachte, dass das Blockieren oder Löschen unbedingt erforderlicher Cookies die Funktionsfähigkeit der Website beeinträchtigen kann. Viele Browser bieten zudem ein „Do Not Track"-Signal; da es keinen einheitlichen Standard für die Behandlung solcher Signale gibt, richtet sich unsere Website nach deinen über das Cookie-Banner getroffenen Entscheidungen. Über Branchen-Tools wie <a href="https://www.youronlinechoices.eu" rel="noopener noreferrer" target="_blank">Your Online Choices</a> kannst du dich gegebenenfalls auch von bestimmten Werbe-Cookies abmelden.</p>`,
        },
      },
      {
        en: {
          head: '9. Your Rights',
          body: `<p>Where we process personal data through cookies, you have the rights set out in the GDPR, including the right of access, rectification, erasure, restriction, data portability, and the right to object, as well as the right to lodge a complaint with a supervisory authority. These rights are described in full in our <a href="../privacy/">Privacy Policy</a>. To exercise any of them, contact us at neomind.help@gmail.com.</p>`,
        },
        de: {
          head: '9. Deine Rechte',
          body: `<p>Soweit wir personenbezogene Daten über Cookies verarbeiten, stehen dir die in der DSGVO vorgesehenen Rechte zu, einschließlich des Rechts auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und des Widerspruchsrechts sowie des Rechts auf Beschwerde bei einer Aufsichtsbehörde. Diese Rechte sind ausführlich in unserer <a href="../privacy/">Datenschutzerklärung</a> beschrieben. Zur Ausübung kontaktiere uns unter neomind.help@gmail.com.</p>`,
        },
      },
      {
        en: {
          head: '10. Changes to this Cookie Policy',
          body: `<p>We may update this Cookie Policy from time to time to reflect changes in the technologies we use or in legal requirements. The current version is always available on this page, with the "Last updated" date shown at the top. Where changes require it, we will ask for your consent again.</p>`,
        },
        de: {
          head: '10. Änderungen dieser Cookie-Richtlinie',
          body: `<p>Wir können diese Cookie-Richtlinie von Zeit zu Zeit aktualisieren, um Änderungen der eingesetzten Technologien oder der rechtlichen Anforderungen abzubilden. Die jeweils aktuelle Fassung ist stets auf dieser Seite verfügbar; das Datum „Zuletzt aktualisiert" wird oben angezeigt. Soweit Änderungen dies erfordern, holen wir deine Einwilligung erneut ein.</p>`,
        },
      },
      {
        en: {
          head: '11. Contact',
          body: `<p>If you have any questions about this Cookie Policy or our use of cookies, please contact us at: <a href="mailto:neomind.help@gmail.com">neomind.help@gmail.com</a>.</p>`,
        },
        de: {
          head: '11. Kontakt',
          body: `<p>Wenn du Fragen zu dieser Cookie-Richtlinie oder zu unserem Einsatz von Cookies hast, kontaktiere uns bitte unter: <a href="mailto:neomind.help@gmail.com">neomind.help@gmail.com</a>.</p>`,
        },
      },
    ],
  },

  terms: {
    meta: {
      updated: {
        en: 'Last updated: 23 December 2026 · Effective date: 23 December 2026',
        de: 'Zuletzt aktualisiert: 23. Dezember 2026 · Gültig ab: 23. Dezember 2026',
      },
      note: {
        en: 'These Terms of Service form a contractual document that governs your use of the Neomind app. They have been drafted to align with German and EU consumer law. Where these Terms conflict with mandatory consumer protection rights granted to you by the law of your country of residence in the European Union, those mandatory rights take precedence.',
        de: 'Diese Allgemeinen Geschäftsbedingungen bilden ein vertragliches Dokument, das deine Nutzung der Neomind-App regelt. Sie sind darauf ausgerichtet, im Einklang mit dem deutschen und dem EU-Verbraucherrecht zu stehen. Soweit diese Bedingungen mit zwingenden Verbraucherschutzrechten kollidieren, die dir das Recht deines Wohnsitzlandes in der Europäischen Union gewährt, haben diese zwingenden Rechte Vorrang.',
      },
    },
    sections: [
      {
        en: {
          head: '1. Scope and Provider',
          body: `<p>1.1 These Terms of Service ("Terms") govern the contractual relationship between you ("you", "the user") and the provider of the Neomind mobile application and related services ("Neomind", "we", "us", "our") regarding your use of the Neomind app and all associated content, features, and functionality (together, the "Service").</p>
<p>1.2 The Service is provided by:</p>
<p>Leonidas Metenidis<br>Business designation: Neomind<br>Saligstraße 10, 63069 Offenbach am Main, Germany<br><br>Sole proprietor (Einzelunternehmer), not entered in the commercial register.<br><br>Email: <a href="mailto:neomind.help@gmail.com">neomind.help@gmail.com</a><br>Website: <a href="https://getneomind.com">https://getneomind.com</a></p>
<p>1.3 These Terms apply in their version valid at the time the contract is concluded. By creating an account or otherwise using the Service, you agree to these Terms. We do not recognise any conflicting or deviating terms of the user unless we have expressly agreed to them in writing.</p>
<p>1.4 The Service is offered in English and German. In the event of any discrepancy between language versions of these Terms, the English version is the authoritative reference, without prejudice to mandatory rights granted to you in your own language by applicable consumer law.</p>`,
        },
        de: {
          head: '1. Geltungsbereich und Anbieter',
          body: `<p>1.1 Diese Allgemeinen Geschäftsbedingungen („AGB") regeln das Vertragsverhältnis zwischen dir („du", „der Nutzer") und dem Anbieter der mobilen Neomind-Anwendung und der damit verbundenen Dienste („Neomind", „wir", „uns", „unser") hinsichtlich deiner Nutzung der Neomind-App und aller zugehörigen Inhalte, Funktionen und Funktionalitäten (zusammen der „Dienst").</p>
<p>1.2 Der Dienst wird angeboten von:</p>
<p>Leonidas Metenidis<br>Geschäftsbezeichnung: Neomind<br>Saligstraße 10, 63069 Offenbach am Main, Deutschland<br><br>Einzelunternehmer, nicht im Handelsregister eingetragen.<br><br>E-Mail: <a href="mailto:neomind.help@gmail.com">neomind.help@gmail.com</a><br>Website: <a href="https://getneomind.com">https://getneomind.com</a></p>
<p>1.3 Diese AGB gelten in ihrer zum Zeitpunkt des Vertragsschlusses gültigen Fassung. Mit der Erstellung eines Kontos oder der sonstigen Nutzung des Dienstes erklärst du dich mit diesen AGB einverstanden. Entgegenstehende oder abweichende Bedingungen des Nutzers erkennen wir nicht an, es sei denn, wir haben ihnen ausdrücklich schriftlich zugestimmt.</p>
<p>1.4 Der Dienst wird in deutscher und englischer Sprache angeboten. Bei Abweichungen zwischen den Sprachfassungen dieser AGB ist die englische Fassung maßgeblich, unbeschadet zwingender Rechte, die dir das geltende Verbraucherrecht in deiner Sprache gewährt.</p>`,
        },
      },
      {
        en: {
          head: '2. Description of the Service',
          body: `<p>2.1 Neomind is a subscription-based mental wellness application designed to support personal growth and mindset habits. It provides, among other things:</p>
<ul>
<li>(a) curated, built-in content such as affirmations, guided visualizations, "Mini Moments" prompts, and mindset resources;</li>
<li>(b) tools to create, organise, and personalise your own content, including custom affirmations, visualizations, categories, sets, recorded audio, and uploaded images;</li>
<li>(c) AI-assisted content generation that lets you generate text content based on your input (see Section 9);</li>
<li>(d) a full-screen, gesture-based practice mode with text-to-speech, background music, favourites, reminders, themes, and home-screen and lock-screen widgets.</li>
</ul>
<p>2.2 The specific features available to you depend on your subscription or access tier (see Section 6). We continuously develop the Service and may add, modify, or discontinue individual features (see Section 12).</p>
<p>2.3 Neomind is a self-help and personal-development product. It is not a medical device and does not provide medical, psychological, therapeutic, or other professional advice (see Section 13).</p>`,
        },
        de: {
          head: '2. Beschreibung des Dienstes',
          body: `<p>2.1 Neomind ist eine abonnementbasierte Anwendung für mentales Wohlbefinden, die persönliches Wachstum und Mindset-Gewohnheiten unterstützen soll. Sie bietet unter anderem:</p>
<ul>
<li>(a) kuratierte, integrierte Inhalte wie Affirmationen, geführte Visualisierungen, „Mini Moments"-Impulse und Mindset-Ressourcen;</li>
<li>(b) Werkzeuge, um eigene Inhalte zu erstellen, zu organisieren und zu personalisieren, einschließlich eigener Affirmationen, Visualisierungen, Kategorien, Sets, aufgenommener Audiodateien sowie hochgeladener Bilder;</li>
<li>(c) KI-gestützte Inhaltserstellung, mit der du auf Grundlage deiner Eingaben Textinhalte generieren kannst (siehe Abschnitt 9);</li>
<li>(d) einen Vollbild-Übungsmodus mit Gestensteuerung, Text-to-Speech, Hintergrundmusik, Favoriten, Erinnerungen, Designs sowie Homescreen- und Sperrbildschirm-Widgets.</li>
</ul>
<p>2.2 Welche konkreten Funktionen dir zur Verfügung stehen, hängt von deinem Abonnement bzw. deiner Zugangsstufe ab (siehe Abschnitt 6). Wir entwickeln den Dienst fortlaufend weiter und können einzelne Funktionen hinzufügen, ändern oder einstellen (siehe Abschnitt 12).</p>
<p>2.3 Neomind ist ein Selbsthilfe- und Persönlichkeitsentwicklungsprodukt. Es ist kein Medizinprodukt und bietet keine medizinische, psychologische, therapeutische oder sonstige professionelle Beratung (siehe Abschnitt 13).</p>`,
        },
      },
      {
        en: {
          head: '3. Eligibility and User Account',
          body: `<p>3.1 <strong>Age requirement.</strong> You may create an account and use the Service if you are at least 16 years of age. If you are between 13 and 15 years of age, you may use the Service only with the prior consent of a parent or legal guardian, who accepts these Terms on your behalf and is responsible for your use of the Service. The Service is not directed to children under 13, and children under 13 may not create an account. A paid subscription may only be concluded by a person with full legal capacity to contract; if you are a minor, a parent or legal guardian must make any purchase on your behalf. By using the Service you confirm that you meet these requirements.</p>
<p>3.2 <strong>Registration.</strong> Use of the Service requires the creation of a user account. You may register using an email address or via sign-in with Apple or Google. You must provide accurate information and keep it up to date.</p>
<p>3.3 <strong>Account security.</strong> You are responsible for keeping your login credentials confidential and for all activity that occurs under your account. If you become aware of any unauthorised use of your account, you must inform us without undue delay at neomind.help@gmail.com.</p>
<p>3.4 <strong>One account per person.</strong> Accounts are personal and may not be transferred to or shared with third parties.</p>`,
        },
        de: {
          head: '3. Voraussetzungen und Nutzerkonto',
          body: `<p>3.1 <strong>Altersanforderung.</strong> Du darfst ein Konto erstellen und den Dienst nutzen, wenn du mindestens 16 Jahre alt bist. Wenn du zwischen 13 und 15 Jahre alt bist, darfst du den Dienst nur mit vorheriger Zustimmung eines Elternteils oder gesetzlichen Vertreters nutzen, der diese Bedingungen in deinem Namen akzeptiert und für deine Nutzung des Dienstes verantwortlich ist. Der Dienst richtet sich nicht an Kinder unter 13 Jahren, und Kinder unter 13 Jahren dürfen kein Konto erstellen. Ein kostenpflichtiges Abonnement darf nur von einer voll geschäftsfähigen Person abgeschlossen werden; bist du minderjährig, muss ein Elternteil oder gesetzlicher Vertreter den Kauf in deinem Namen vornehmen. Mit der Nutzung des Dienstes bestätigst du, dass du diese Voraussetzungen erfüllst.</p>
<p>3.2 <strong>Registrierung.</strong> Die Nutzung des Dienstes setzt die Erstellung eines Nutzerkontos voraus. Du kannst dich mit einer E-Mail-Adresse oder über die Anmeldung mit Apple oder Google registrieren. Du musst zutreffende Angaben machen und sie aktuell halten.</p>
<p>3.3 <strong>Kontosicherheit.</strong> Du bist dafür verantwortlich, deine Anmeldedaten vertraulich zu behandeln, und für alle Aktivitäten, die unter deinem Konto erfolgen. Wenn du von einer unbefugten Nutzung deines Kontos Kenntnis erlangst, musst du uns unverzüglich unter neomind.help@gmail.com informieren.</p>
<p>3.4 <strong>Ein Konto pro Person.</strong> Konten sind persönlich und dürfen nicht an Dritte übertragen oder mit ihnen geteilt werden.</p>`,
        },
      },
      {
        en: {
          head: '4. Conclusion of the Contract',
          body: `<p>4.1 The presentation of the Service in app stores and within the app does not constitute a binding offer but an invitation to you to submit an offer.</p>
<p>4.2 A non-paid contract for the use of the free tier of the Service is concluded when you complete account registration and we activate your account.</p>
<p>4.3 A paid subscription contract is concluded in accordance with Section 5 at the time the relevant app store (Apple App Store or Google Play Store) confirms your purchase.</p>`,
        },
        de: {
          head: '4. Zustandekommen des Vertrags',
          body: `<p>4.1 Die Darstellung des Dienstes in App Stores und innerhalb der App stellt kein verbindliches Angebot dar, sondern eine Aufforderung an dich, ein Angebot abzugeben.</p>
<p>4.2 Ein unentgeltlicher Vertrag über die Nutzung der kostenlosen Stufe des Dienstes kommt zustande, wenn du die Kontoregistrierung abschließt und wir dein Konto aktivieren.</p>
<p>4.3 Ein kostenpflichtiger Abonnementvertrag kommt nach Maßgabe von Abschnitt 5 in dem Moment zustande, in dem der jeweilige App Store (Apple App Store oder Google Play Store) deinen Kauf bestätigt.</p>`,
        },
      },
      {
        en: {
          head: '5. Subscriptions, Free Trial, Prices, and Billing',
          body: `<p>5.1 <strong>Sales channel.</strong> All paid subscriptions to Neomind are offered, sold, and billed exclusively through the Apple App Store or the Google Play Store ("the App Stores"), using the in-app purchase systems of those platforms. We do not sell subscriptions directly. Your payment contract for the subscription is therefore subject to the terms and conditions of the relevant App Store, in addition to these Terms.</p>
<p>5.2 <strong>Subscription plans.</strong> Neomind is offered as an auto-renewing subscription, typically as a monthly or an annual plan. The exact plans, prices, currency, and any taxes applicable to you are displayed in the app and in the App Store prior to purchase and are decisive. Prices shown in the app are indicative and may differ by region; the price confirmed by the App Store at the time of purchase applies.</p>
<p>5.3 <strong>Free trial.</strong> We may offer a free trial period for new subscribers. Unless you cancel before the end of the trial period, the subscription automatically converts into a paid subscription and the App Store will charge the then-applicable price for the selected plan. The end date of any trial and the date of the first charge are shown to you before you start the trial. Only one trial may be available per user and per platform account; the App Store determines trial eligibility.</p>
<p>5.4 <strong>Automatic renewal.</strong> Subscriptions renew automatically for successive periods of the same length at the then-applicable price, unless you cancel at least 24 hours before the end of the current period (or within the period required by the relevant App Store). The renewal is charged to your App Store account.</p>
<p>5.5 <strong>Cancellation.</strong> You can cancel your subscription at any time, effective at the end of the current billing period, through the subscription settings of your Apple ID (App Store) or Google account (Google Play). Cancelling stops future renewals; it does not retroactively refund the current period. Deleting the Neomind app from your device does not by itself cancel your subscription.</p>
<p>5.6 <strong>Refunds.</strong> Because billing is handled by the App Stores, refunds are subject to the refund policies of Apple or Google and must be requested directly through the respective App Store. This does not affect any mandatory statutory rights you may have.</p>
<p>5.7 <strong>Restoring purchases.</strong> If you reinstall the app or change devices, you can restore an active subscription using the "Restore Purchases" function in the app, provided you use the same App Store account.</p>
<p>5.8 <strong>Price changes.</strong> Changes to subscription prices for future billing periods will be communicated and handled in accordance with the rules of the relevant App Store, which will, where required, obtain your consent or give you the opportunity to cancel before a changed price takes effect.</p>`,
        },
        de: {
          head: '5. Abonnements, kostenlose Testphase, Preise und Abrechnung',
          body: `<p>5.1 <strong>Vertriebskanal.</strong> Alle kostenpflichtigen Abonnements von Neomind werden ausschließlich über den Apple App Store oder den Google Play Store („die App Stores") unter Nutzung der In-App-Kaufsysteme dieser Plattformen angeboten, verkauft und abgerechnet. Wir verkaufen Abonnements nicht direkt. Dein Zahlungsvertrag für das Abonnement unterliegt daher zusätzlich zu diesen AGB den Bedingungen des jeweiligen App Stores.</p>
<p>5.2 <strong>Abonnementpläne.</strong> Neomind wird als automatisch verlängerndes Abonnement angeboten, in der Regel als Monats- oder Jahresplan. Die genauen Pläne, Preise, die Währung und etwaige für dich anfallende Steuern werden in der App und im App Store vor dem Kauf angezeigt und sind maßgeblich. In der App angezeigte Preise sind unverbindlich und können je nach Region abweichen; maßgeblich ist der vom App Store zum Zeitpunkt des Kaufs bestätigte Preis.</p>
<p>5.3 <strong>Kostenlose Testphase.</strong> Wir können für neue Abonnentinnen und Abonnenten eine kostenlose Testphase anbieten. Sofern du nicht vor Ablauf der Testphase kündigst, wandelt sich das Abonnement automatisch in ein kostenpflichtiges Abonnement um, und der App Store berechnet den dann geltenden Preis für den gewählten Plan. Das Enddatum einer Testphase und das Datum der ersten Abbuchung werden dir vor Beginn der Testphase angezeigt. Pro Nutzer und pro Plattformkonto ist möglicherweise nur eine Testphase verfügbar; über die Berechtigung zur Testphase entscheidet der App Store.</p>
<p>5.4 <strong>Automatische Verlängerung.</strong> Abonnements verlängern sich automatisch um aufeinanderfolgende Zeiträume gleicher Länge zum dann geltenden Preis, sofern du nicht mindestens 24 Stunden vor Ablauf des aktuellen Zeitraums (oder innerhalb der vom jeweiligen App Store geforderten Frist) kündigst. Die Verlängerung wird deinem App-Store-Konto belastet.</p>
<p>5.5 <strong>Kündigung.</strong> Du kannst dein Abonnement jederzeit mit Wirkung zum Ende des aktuellen Abrechnungszeitraums über die Abonnementeinstellungen deiner Apple-ID (App Store) oder deines Google-Kontos (Google Play) kündigen. Eine Kündigung beendet künftige Verlängerungen; sie erstattet den aktuellen Zeitraum nicht rückwirkend. Das Löschen der Neomind-App von deinem Gerät kündigt dein Abonnement für sich genommen nicht.</p>
<p>5.6 <strong>Erstattungen.</strong> Da die Abrechnung über die App Stores erfolgt, unterliegen Erstattungen den Erstattungsrichtlinien von Apple oder Google und müssen direkt über den jeweiligen App Store beantragt werden. Etwaige zwingende gesetzliche Rechte bleiben hiervon unberührt.</p>
<p>5.7 <strong>Wiederherstellung von Käufen.</strong> Wenn du die App neu installierst oder das Gerät wechselst, kannst du ein aktives Abonnement über die Funktion „Käufe wiederherstellen" in der App wiederherstellen, sofern du dasselbe App-Store-Konto verwendest.</p>
<p>5.8 <strong>Preisänderungen.</strong> Änderungen der Abonnementpreise für künftige Abrechnungszeiträume werden nach den Regeln des jeweiligen App Stores mitgeteilt und gehandhabt; dieser holt, soweit erforderlich, deine Zustimmung ein oder gibt dir die Möglichkeit zu kündigen, bevor ein geänderter Preis wirksam wird.</p>`,
        },
      },
      {
        en: {
          head: '6. Access Tiers and Feature Availability',
          body: `<p>6.1 Neomind offers different access tiers, including a free tier and a paid ("subscribed") tier with full access, and may offer additional tiers from time to time. The features and limits associated with each tier (for example, the number of available categories, AI generations per month, custom themes, widgets, or reminders) are described in the app and may be adjusted by us.</p>
<p>6.2 We may change the scope, limits, or composition of the free tier and the paid tier for the future, provided this is reasonable for you taking into account our legitimate interests (for example, technical developments, costs of AI features, or content changes). Changes that significantly reduce the agreed core functionality of a paid subscription during a paid period will be made only in accordance with the applicable statutory provisions on digital products (see Section 11) and Section 16.</p>`,
        },
        de: {
          head: '6. Zugangsstufen und Verfügbarkeit von Funktionen',
          body: `<p>6.1 Neomind bietet verschiedene Zugangsstufen an, darunter eine kostenlose Stufe und eine kostenpflichtige („abonnierte") Stufe mit vollem Zugang, und kann von Zeit zu Zeit weitere Stufen anbieten. Die mit jeder Stufe verbundenen Funktionen und Beschränkungen (zum Beispiel die Anzahl verfügbarer Kategorien, KI-Generierungen pro Monat, eigene Designs, Widgets oder Erinnerungen) sind in der App beschrieben und können von uns angepasst werden.</p>
<p>6.2 Wir können den Umfang, die Beschränkungen oder die Zusammensetzung der kostenlosen und der kostenpflichtigen Stufe für die Zukunft ändern, sofern dies für dich unter Berücksichtigung unserer berechtigten Interessen zumutbar ist (zum Beispiel technische Entwicklungen, Kosten von KI-Funktionen oder Inhaltsänderungen). Änderungen, die die vereinbarte Kernfunktionalität eines kostenpflichtigen Abonnements während eines bezahlten Zeitraums erheblich verringern, erfolgen nur im Einklang mit den geltenden gesetzlichen Vorschriften über digitale Produkte (siehe Abschnitt 11) und Abschnitt 16.</p>`,
        },
      },
      {
        en: {
          head: '7. Right of Withdrawal for Consumers',
          body: `<p>7.1 Where you purchase a subscription through an App Store, the contractual and withdrawal relationship for that purchase is governed primarily by the terms of the relevant App Store, including any cancellation or withdrawal rights they grant.</p>
<p>7.2 To the extent any contract for digital content or digital services is concluded directly with us (rather than through an App Store), you generally have a statutory right of withdrawal of fourteen (14) days as a consumer. Two cases must be distinguished:</p>
<ul>
<li>(a) <strong>Digital services (for example, a subscription).</strong> If, at your express request, performance begins during the withdrawal period, you may still withdraw within the 14 days. In that case we may charge a proportionate (pro rata) amount for the part of the service already provided up to the point at which you inform us of the withdrawal.</li>
<li>(b) <strong>One-off digital content supplied immediately (for example, a single downloadable item).</strong> Your right of withdrawal expires once we have begun to perform, provided that (i) you have expressly consented to the immediate commencement of performance before the end of the withdrawal period, and (ii) you have acknowledged that you thereby lose your right of withdrawal. By starting to use such digital content immediately upon purchase, you provide that consent and acknowledgement.</li>
</ul>
<p>7.3 Nothing in this Section limits any non-waivable consumer rights you have under the law of your country of residence in the EU.</p>`,
        },
        de: {
          head: '7. Widerrufsrecht für Verbraucher',
          body: `<p>7.1 Soweit du ein Abonnement über einen App Store erwirbst, richtet sich das Vertrags- und Widerrufsverhältnis für diesen Kauf in erster Linie nach den Bedingungen des jeweiligen App Stores, einschließlich etwaiger von ihnen gewährter Kündigungs- oder Widerrufsrechte.</p>
<p>7.2 Soweit ein Vertrag über digitale Inhalte oder digitale Dienstleistungen unmittelbar mit uns (und nicht über einen App Store) geschlossen wird, steht dir als Verbraucher grundsätzlich ein gesetzliches Widerrufsrecht von vierzehn (14) Tagen zu. Dabei sind zwei Fälle zu unterscheiden:</p>
<ul>
<li>(a) <strong>Digitale Dienstleistungen (zum Beispiel ein Abonnement).</strong> Beginnt die Leistung auf dein ausdrückliches Verlangen während der Widerrufsfrist, kannst du dennoch innerhalb der 14 Tage widerrufen. In diesem Fall können wir einen verhältnismäßigen (anteiligen) Betrag für den Teil der Dienstleistung berechnen, der bis zu dem Zeitpunkt, zu dem du uns über den Widerruf unterrichtest, bereits erbracht wurde.</li>
<li>(b) <strong>Einmalige digitale Inhalte, die sofort bereitgestellt werden (zum Beispiel ein einzelner herunterladbarer Artikel).</strong> Dein Widerrufsrecht erlischt, sobald wir mit der Vertragserfüllung begonnen haben, vorausgesetzt, dass (i) du dem sofortigen Beginn der Leistungserbringung vor Ablauf der Widerrufsfrist ausdrücklich zugestimmt und (ii) bestätigt hast, dass du dadurch dein Widerrufsrecht verlierst. Indem du solche digitalen Inhalte unmittelbar nach dem Kauf nutzt, erteilst du diese Zustimmung und Bestätigung.</li>
</ul>
<p>7.3 Nichts in diesem Abschnitt beschränkt unverzichtbare Verbraucherrechte, die dir nach dem Recht deines Wohnsitzlandes in der EU zustehen.</p>`,
        },
      },
      {
        en: {
          head: '8. User-Generated Content',
          body: `<p>8.1 The Service allows you to create, upload, and store your own content, such as text affirmations and visualizations, recorded audio, and images ("User Content").</p>
<p>8.2 You retain all rights you hold in your User Content. You grant us a simple (non-exclusive), worldwide, royalty-free licence to host, store, reproduce, adapt (for example, format and resize), and display your User Content solely to the extent technically necessary to operate, provide, and maintain the Service for you. This licence ends when you delete the relevant User Content or your account, except where retention is required by law or for backups that are deleted in the ordinary course.</p>
<p>8.3 You are responsible for your User Content. You represent and warrant that you hold all necessary rights to your User Content and that it does not infringe the rights of any third party (including copyright, trademark, personality, or privacy rights) and does not violate applicable law.</p>
<p>8.4 You must not upload, create, store, or share content that:</p>
<ul>
<li>(a) is unlawful, infringing, defamatory, harassing, hateful, discriminatory, violent, or pornographic;</li>
<li>(b) infringes intellectual property rights or other rights of third parties;</li>
<li>(c) contains malware or is intended to disrupt or gain unauthorised access to systems;</li>
<li>(d) is false or misleading in a way that may cause harm; or</li>
<li>(e) otherwise violates these Terms or applicable law.</li>
</ul>
<p>8.5 We do not generally pre-screen User Content and are not obligated to do so. However, where we become aware of unlawful User Content, we may remove or block access to it and, where appropriate, take further measures in accordance with applicable law (including the EU Digital Services Act and the German Digital Services Act, DDG). We will act in a manner proportionate to the circumstances and, where required by law, inform you of relevant measures.</p>`,
        },
        de: {
          head: '8. Nutzergenerierte Inhalte',
          body: `<p>8.1 Der Dienst ermöglicht es dir, eigene Inhalte zu erstellen, hochzuladen und zu speichern, etwa Text-Affirmationen und Visualisierungen, aufgenommene Audiodateien und Bilder („Nutzerinhalte").</p>
<p>8.2 Du behältst alle Rechte, die dir an deinen Nutzerinhalten zustehen. Du gewährst uns ein einfaches (nicht ausschließliches), weltweites, unentgeltliches Recht, deine Nutzerinhalte zu hosten, zu speichern, zu vervielfältigen, anzupassen (zum Beispiel zu formatieren und in der Größe zu ändern) und anzuzeigen, ausschließlich soweit dies technisch erforderlich ist, um den Dienst für dich zu betreiben, bereitzustellen und zu warten. Dieses Recht endet, wenn du die betreffenden Nutzerinhalte oder dein Konto löschst, außer soweit eine Aufbewahrung gesetzlich vorgeschrieben ist oder Backups betrifft, die im üblichen Verlauf gelöscht werden.</p>
<p>8.3 Du bist für deine Nutzerinhalte verantwortlich. Du sicherst zu und gewährleistest, dass du alle erforderlichen Rechte an deinen Nutzerinhalten besitzt und dass diese keine Rechte Dritter verletzen (einschließlich Urheber-, Marken-, Persönlichkeits- oder Datenschutzrechte) und nicht gegen geltendes Recht verstoßen.</p>
<p>8.4 Du darfst keine Inhalte hochladen, erstellen, speichern oder teilen, die:</p>
<ul>
<li>(a) rechtswidrig, rechtsverletzend, verleumderisch, belästigend, hetzerisch, diskriminierend, gewalttätig oder pornografisch sind;</li>
<li>(b) Rechte des geistigen Eigentums oder sonstige Rechte Dritter verletzen;</li>
<li>(c) Schadsoftware enthalten oder darauf abzielen, Systeme zu stören oder sich unbefugten Zugang zu ihnen zu verschaffen;</li>
<li>(d) in schädigender Weise falsch oder irreführend sind; oder</li>
<li>(e) anderweitig gegen diese AGB oder geltendes Recht verstoßen.</li>
</ul>
<p>8.5 Wir prüfen Nutzerinhalte in der Regel nicht vorab und sind dazu auch nicht verpflichtet. Sobald wir jedoch von rechtswidrigen Nutzerinhalten Kenntnis erlangen, können wir sie entfernen oder den Zugang zu ihnen sperren und, sofern angemessen, weitere Maßnahmen im Einklang mit geltendem Recht ergreifen (einschließlich des Digital Services Act der EU und des deutschen Digitale-Dienste-Gesetzes, DDG). Wir handeln in einer den Umständen angemessenen Weise und informieren dich, soweit gesetzlich vorgeschrieben, über entsprechende Maßnahmen.</p>`,
        },
      },
      {
        en: {
          head: '9. AI-Generated Content',
          body: `<p>9.1 The Service offers AI-assisted generation of text content (for example, affirmations and visualizations) based on the input you provide. This feature is powered by third-party artificial-intelligence models.</p>
<p>9.2 AI-generated content is produced automatically and may be inaccurate, incomplete, generic, or unsuitable for your individual situation. We do not guarantee that AI-generated content is correct, original, free of third-party rights, or fit for any particular purpose. You are responsible for reviewing AI-generated content before relying on or sharing it.</p>
<p>9.3 AI-generated content must never be understood as medical, psychological, therapeutic, legal, financial, or other professional advice (see Section 13).</p>
<p>9.4 The availability and scope of AI features may be subject to monthly usage limits depending on your access tier, as described in the app. We may adjust these limits and the underlying AI models for the future for legitimate reasons, including cost and technical considerations.</p>
<p>9.5 You must not use the AI features to generate content that violates Section 8.4 or to attempt to extract, reverse engineer, or misuse the underlying models.</p>`,
        },
        de: {
          head: '9. KI-generierte Inhalte',
          body: `<p>9.1 Der Dienst bietet eine KI-gestützte Erstellung von Textinhalten (zum Beispiel Affirmationen und Visualisierungen) auf Grundlage deiner Eingaben. Diese Funktion wird durch Modelle künstlicher Intelligenz Dritter ermöglicht.</p>
<p>9.2 KI-generierte Inhalte werden automatisch erzeugt und können ungenau, unvollständig, allgemein gehalten oder für deine individuelle Situation ungeeignet sein. Wir gewährleisten nicht, dass KI-generierte Inhalte richtig, originär, frei von Rechten Dritter oder für einen bestimmten Zweck geeignet sind. Du bist dafür verantwortlich, KI-generierte Inhalte zu prüfen, bevor du dich auf sie verlässt oder sie teilst.</p>
<p>9.3 KI-generierte Inhalte dürfen niemals als medizinische, psychologische, therapeutische, rechtliche, finanzielle oder sonstige professionelle Beratung verstanden werden (siehe Abschnitt 13).</p>
<p>9.4 Verfügbarkeit und Umfang der KI-Funktionen können je nach deiner Zugangsstufe monatlichen Nutzungslimits unterliegen, wie in der App beschrieben. Wir können diese Limits und die zugrunde liegenden KI-Modelle für die Zukunft aus berechtigten Gründen anpassen, einschließlich Kosten- und technischer Erwägungen.</p>
<p>9.5 Du darfst die KI-Funktionen nicht nutzen, um Inhalte zu erzeugen, die gegen Abschnitt 8.4 verstoßen, oder um zu versuchen, die zugrunde liegenden Modelle zu extrahieren, zurückzuentwickeln oder zu missbrauchen.</p>`,
        },
      },
      {
        en: {
          head: '10. Intellectual Property and Licence to Use the Service',
          body: `<p>10.1 The Service, including the app, its software, design, built-in content (such as curated affirmations, visualizations, resources, images, and audio), trademarks, and the "Neomind" name and logo, is protected by intellectual property rights and remains our property or that of our licensors.</p>
<p>10.2 Subject to your compliance with these Terms, we grant you a simple (non-exclusive), non-transferable, revocable, personal licence to use the Service and its built-in content for your own private, non-commercial purposes for the duration of your contract.</p>
<p>10.3 You may not, except as expressly permitted by these Terms or mandatory law: copy, distribute, publicly perform, sell, sublicense, rent, modify, decompile, disassemble, or reverse engineer the Service or its built-in content; remove proprietary notices; or use the Service or its content to build or train a competing product or AI model.</p>`,
        },
        de: {
          head: '10. Geistiges Eigentum und Lizenz zur Nutzung des Dienstes',
          body: `<p>10.1 Der Dienst, einschließlich der App, ihrer Software, ihres Designs, der integrierten Inhalte (wie kuratierte Affirmationen, Visualisierungen, Ressourcen, Bilder und Audiodateien), der Marken sowie des Namens und Logos „Neomind", ist durch Rechte des geistigen Eigentums geschützt und bleibt unser Eigentum oder das unserer Lizenzgeber.</p>
<p>10.2 Vorbehaltlich deiner Einhaltung dieser AGB gewähren wir dir ein einfaches (nicht ausschließliches), nicht übertragbares, widerrufliches, persönliches Recht, den Dienst und seine integrierten Inhalte für deine eigenen privaten, nicht-kommerziellen Zwecke für die Dauer deines Vertrags zu nutzen.</p>
<p>10.3 Soweit nicht durch diese AGB oder zwingendes Recht ausdrücklich gestattet, darfst du den Dienst oder seine integrierten Inhalte nicht: kopieren, verbreiten, öffentlich wiedergeben, verkaufen, unterlizenzieren, vermieten, verändern, dekompilieren, disassemblieren oder zurückentwickeln; Schutzrechtshinweise entfernen; oder den Dienst oder seine Inhalte nutzen, um ein konkurrierendes Produkt oder KI-Modell zu erstellen oder zu trainieren.</p>`,
        },
      },
      {
        en: {
          head: '11. Statutory Rights Regarding Digital Products',
          body: `<p>11.1 As a consumer, you are entitled to the statutory rights regarding digital products (digitale Produkte) under Sections 327 et seq. of the German Civil Code (BGB), including in respect of the provision of the Service in conformity with the contract and updates necessary to maintain conformity.</p>
<p>11.2 We will provide you with updates, including security updates, that are necessary to keep the contractually owed Service in conformity, and we will inform you about such updates as required by law. If you fail to install provided updates within a reasonable period, we are not liable for any lack of conformity resulting solely from the missing update, provided we informed you of the update and the consequences of not installing it.</p>`,
        },
        de: {
          head: '11. Gesetzliche Rechte in Bezug auf digitale Produkte',
          body: `<p>11.1 Als Verbraucher stehen dir die gesetzlichen Rechte in Bezug auf digitale Produkte nach §§ 327 ff. des Bürgerlichen Gesetzbuchs (BGB) zu, einschließlich hinsichtlich der vertragsgemäßen Bereitstellung des Dienstes und der zur Erhaltung der Vertragsmäßigkeit erforderlichen Aktualisierungen.</p>
<p>11.2 Wir stellen dir Aktualisierungen einschließlich Sicherheitsaktualisierungen bereit, die erforderlich sind, um den vertraglich geschuldeten Dienst vertragsgemäß zu halten, und informieren dich über solche Aktualisierungen, soweit gesetzlich vorgeschrieben. Wenn du bereitgestellte Aktualisierungen nicht innerhalb eines angemessenen Zeitraums installierst, haften wir nicht für einen Mangel, der allein auf der fehlenden Aktualisierung beruht, sofern wir dich über die Aktualisierung und die Folgen einer unterlassenen Installation informiert haben.</p>`,
        },
      },
      {
        en: {
          head: '12. Availability and Changes to the Service',
          body: `<p>12.1 We make reasonable efforts to keep the Service available but do not guarantee uninterrupted or error-free availability. Availability may be limited by maintenance, technical issues, or factors outside our control (for example, App Store platforms, network operators, or third-party providers such as cloud, AI, and payment services).</p>
<p>12.2 We may modify, further develop, or discontinue the Service or individual features for legitimate reasons. Beyond changes necessary to maintain conformity (Section 11), we may make further changes to the Service in accordance with the statutory requirements for changes to digital products, in particular where the change is reasonable for you; where a change significantly and negatively affects your access to or use of the Service, we will inform you within a reasonable period and, where the law grants it, you may have the right to terminate the contract.</p>`,
        },
        de: {
          head: '12. Verfügbarkeit und Änderungen des Dienstes',
          body: `<p>12.1 Wir bemühen uns in angemessener Weise, den Dienst verfügbar zu halten, gewährleisten jedoch keine ununterbrochene oder fehlerfreie Verfügbarkeit. Die Verfügbarkeit kann durch Wartung, technische Probleme oder Faktoren außerhalb unseres Einflussbereichs eingeschränkt sein (zum Beispiel App-Store-Plattformen, Netzbetreiber oder Drittanbieter wie Cloud-, KI- und Zahlungsdienste).</p>
<p>12.2 Wir können den Dienst oder einzelne Funktionen aus berechtigten Gründen ändern, weiterentwickeln oder einstellen. Über zur Erhaltung der Vertragsmäßigkeit erforderliche Änderungen hinaus (Abschnitt 11) können wir weitere Änderungen am Dienst im Einklang mit den gesetzlichen Anforderungen für Änderungen digitaler Produkte vornehmen, insbesondere soweit die Änderung für dich zumutbar ist; soweit eine Änderung deinen Zugang zum oder deine Nutzung des Dienstes erheblich und nachteilig beeinträchtigt, informieren wir dich innerhalb eines angemessenen Zeitraums, und du hast, soweit das Gesetz dies gewährt, möglicherweise das Recht, den Vertrag zu kündigen.</p>`,
        },
      },
      {
        en: {
          head: '13. Health and Medical Disclaimer',
          body: `<p>13.1 Neomind is a self-help and personal-development product intended for general wellbeing and mindset habits. It is NOT a medical device and does NOT provide medical, psychological, psychotherapeutic, diagnostic, or treatment services.</p>
<p>13.2 The content of the Service, including built-in and AI-generated affirmations and visualizations, is for informational and motivational purposes only. It is not a substitute for professional medical or psychological advice, diagnosis, or treatment.</p>
<p>13.3 Always seek the advice of a qualified physician, psychotherapist, or other qualified health provider with any questions you may have regarding a medical or mental-health condition. Never disregard professional advice or delay seeking it because of something you have read or experienced in the Service.</p>
<p>13.4 If you are experiencing a medical or mental-health emergency, contact your local emergency services immediately (in Germany: 112).</p>`,
        },
        de: {
          head: '13. Gesundheitlicher und medizinischer Haftungsausschluss',
          body: `<p>13.1 Neomind ist ein Selbsthilfe- und Persönlichkeitsentwicklungsprodukt für das allgemeine Wohlbefinden und Mindset-Gewohnheiten. Es ist KEIN Medizinprodukt und bietet KEINE medizinischen, psychologischen, psychotherapeutischen, diagnostischen oder Behandlungsleistungen.</p>
<p>13.2 Die Inhalte des Dienstes, einschließlich integrierter und KI-generierter Affirmationen und Visualisierungen, dienen ausschließlich Informations- und Motivationszwecken. Sie ersetzen keine professionelle medizinische oder psychologische Beratung, Diagnose oder Behandlung.</p>
<p>13.3 Hole bei allen Fragen zu einer körperlichen oder psychischen Erkrankung stets den Rat einer qualifizierten Ärztin oder eines qualifizierten Arztes, einer Psychotherapeutin oder eines Psychotherapeuten oder einer anderen qualifizierten Gesundheitsfachperson ein. Missachte professionellen Rat niemals und zögere nicht, ihn einzuholen, wegen etwas, das du im Dienst gelesen oder erlebt hast.</p>
<p>13.4 Wenn du dich in einem medizinischen oder psychischen Notfall befindest, kontaktiere sofort den örtlichen Rettungsdienst (in Deutschland: 112).</p>`,
        },
      },
      {
        en: {
          head: '14. Obligations of the User',
          body: `<p>You agree:</p>
<ul>
<li>(a) to use the Service only in accordance with these Terms and applicable law;</li>
<li>(b) not to interfere with, overload, or compromise the security or integrity of the Service or its infrastructure;</li>
<li>(c) not to use automated means to access the Service in a manner that places an unreasonable load on it, except as expressly permitted;</li>
<li>(d) not to circumvent access restrictions, subscription controls, or usage limits; and</li>
<li>(e) to keep your account credentials secure (Section 3).</li>
</ul>`,
        },
        de: {
          head: '14. Pflichten des Nutzers',
          body: `<p>Du verpflichtest dich:</p>
<ul>
<li>(a) den Dienst nur im Einklang mit diesen AGB und geltendem Recht zu nutzen;</li>
<li>(b) die Sicherheit oder Integrität des Dienstes oder seiner Infrastruktur nicht zu beeinträchtigen, zu überlasten oder zu gefährden;</li>
<li>(c) keine automatisierten Mittel zu verwenden, um auf den Dienst in einer Weise zuzugreifen, die ihn unangemessen belastet, sofern nicht ausdrücklich gestattet;</li>
<li>(d) Zugangsbeschränkungen, Abonnementkontrollen oder Nutzungslimits nicht zu umgehen; und</li>
<li>(e) deine Kontozugangsdaten sicher zu verwahren (Abschnitt 3).</li>
</ul>`,
        },
      },
      {
        en: {
          head: '15. Liability',
          body: `<p>15.1 We are liable without limitation for damages arising from injury to life, body, or health that are based on a negligent or intentional breach of duty by us, our legal representatives, or our vicarious agents, as well as for damages based on an intentional or grossly negligent breach of duty.</p>
<p>15.2 For damages caused by slight (ordinary) negligence, we are liable only in the event of a breach of a material contractual obligation (a so-called cardinal obligation, i.e. an obligation the fulfilment of which is essential for the proper performance of the contract and on the observance of which you may regularly rely). In such cases, our liability is limited to the foreseeable damage typical for this type of contract.</p>
<p>15.3 Any further liability for slight negligence is excluded.</p>
<p>15.4 The above limitations do not apply to liability under the German Product Liability Act (Produkthaftungsgesetz), to liability arising from the assumption of a guarantee, or to the extent we have fraudulently concealed a defect.</p>
<p>15.5 To the extent our liability is excluded or limited, this also applies to the personal liability of our legal representatives, employees, and vicarious agents.</p>
<p>15.6 We are not responsible for the services, terms, availability, billing, or refunds of the App Stores or other third-party providers, nor for content, products, or services of third parties linked from within the Service.</p>`,
        },
        de: {
          head: '15. Haftung',
          body: `<p>15.1 Wir haften unbeschränkt für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit, die auf einer fahrlässigen oder vorsätzlichen Pflichtverletzung durch uns, unsere gesetzlichen Vertreter oder unsere Erfüllungsgehilfen beruhen, sowie für Schäden, die auf einer vorsätzlichen oder grob fahrlässigen Pflichtverletzung beruhen.</p>
<p>15.2 Für Schäden, die durch leichte (einfache) Fahrlässigkeit verursacht werden, haften wir nur bei Verletzung einer wesentlichen Vertragspflicht (sogenannte Kardinalpflicht, d. h. eine Pflicht, deren Erfüllung die ordnungsgemäße Durchführung des Vertrags überhaupt erst ermöglicht und auf deren Einhaltung du regelmäßig vertrauen darfst). In diesen Fällen ist unsere Haftung auf den vertragstypischen, vorhersehbaren Schaden begrenzt.</p>
<p>15.3 Eine weitergehende Haftung für leichte Fahrlässigkeit ist ausgeschlossen.</p>
<p>15.4 Die vorstehenden Beschränkungen gelten nicht für die Haftung nach dem Produkthaftungsgesetz, für die Haftung aus der Übernahme einer Garantie oder soweit wir einen Mangel arglistig verschwiegen haben.</p>
<p>15.5 Soweit unsere Haftung ausgeschlossen oder beschränkt ist, gilt dies auch für die persönliche Haftung unserer gesetzlichen Vertreter, Mitarbeitenden und Erfüllungsgehilfen.</p>
<p>15.6 Wir sind nicht verantwortlich für die Leistungen, Bedingungen, Verfügbarkeit, Abrechnung oder Erstattungen der App Stores oder anderer Drittanbieter, noch für Inhalte, Produkte oder Dienste Dritter, die aus dem Dienst heraus verlinkt sind.</p>`,
        },
      },
      {
        en: {
          head: '16. Changes to these Terms',
          body: `<p>16.1 We may amend these Terms with effect for the future where there is a valid reason, for example because of changes in the legal situation, changes to the Service, or new features.</p>
<p>16.2 We will inform you of any material changes in an appropriate manner (for example, by email or via a notice in the app) at least within a reasonable period before the changes take effect. If your continued use requires your consent under applicable law, we will obtain it. Otherwise, if you do not object to the changes within the period stated in the notice, or if you continue to use the Service after the changes take effect, the amended Terms are deemed accepted. We will specifically point out the meaning of your silence or continued use in the notice. If you object, we may terminate the contract in accordance with the statutory provisions; your existing rights remain unaffected.</p>`,
        },
        de: {
          head: '16. Änderungen dieser AGB',
          body: `<p>16.1 Wir können diese AGB mit Wirkung für die Zukunft ändern, wenn ein triftiger Grund vorliegt, zum Beispiel aufgrund von Änderungen der Rechtslage, Änderungen des Dienstes oder neuer Funktionen.</p>
<p>16.2 Wir informieren dich über wesentliche Änderungen in geeigneter Weise (zum Beispiel per E-Mail oder über einen Hinweis in der App) mindestens innerhalb eines angemessenen Zeitraums vor Wirksamwerden der Änderungen. Soweit deine weitere Nutzung nach geltendem Recht deine Zustimmung erfordert, holen wir diese ein. Andernfalls gelten die geänderten AGB als angenommen, wenn du den Änderungen nicht innerhalb der im Hinweis genannten Frist widersprichst oder den Dienst nach Wirksamwerden der Änderungen weiter nutzt. Auf die Bedeutung deines Schweigens oder deiner weiteren Nutzung weisen wir im Hinweis ausdrücklich hin. Wenn du widersprichst, können wir den Vertrag nach den gesetzlichen Bestimmungen kündigen; deine bestehenden Rechte bleiben unberührt.</p>`,
        },
      },
      {
        en: {
          head: '17. Term, Termination, and Account Deletion',
          body: `<p>17.1 The contract for use of the free tier runs for an indefinite period and may be terminated by either party at any time. You may terminate by deleting your account.</p>
<p>17.2 The term and renewal of paid subscriptions are governed by Section 5.</p>
<p>17.3 <strong>Account deletion.</strong> You may delete your account at any time using the account deletion function in the app. Deleting your account ends your contract for the free tier and removes or anonymises your User Content in accordance with our Privacy Policy and applicable law. Important: deleting your account does NOT by itself cancel an active paid subscription. You must cancel any active subscription separately through the relevant App Store (Section 5.5).</p>
<p>17.4 The right of both parties to terminate the contract for good cause without notice remains unaffected. We may, in particular, suspend or terminate your access for good cause if you materially breach these Terms, including by uploading unlawful content (Section 8) or misusing the Service.</p>`,
        },
        de: {
          head: '17. Laufzeit, Kündigung und Kontolöschung',
          body: `<p>17.1 Der Vertrag über die Nutzung der kostenlosen Stufe läuft auf unbestimmte Zeit und kann von beiden Parteien jederzeit gekündigt werden. Du kannst kündigen, indem du dein Konto löschst.</p>
<p>17.2 Laufzeit und Verlängerung kostenpflichtiger Abonnements richten sich nach Abschnitt 5.</p>
<p>17.3 <strong>Kontolöschung.</strong> Du kannst dein Konto jederzeit über die Kontolöschfunktion in der App löschen. Das Löschen deines Kontos beendet deinen Vertrag über die kostenlose Stufe und entfernt oder anonymisiert deine Nutzerinhalte im Einklang mit unserer Datenschutzerklärung und geltendem Recht. Wichtig: Das Löschen deines Kontos kündigt ein aktives kostenpflichtiges Abonnement für sich genommen NICHT. Du musst ein aktives Abonnement separat über den jeweiligen App Store kündigen (Abschnitt 5.5).</p>
<p>17.4 Das Recht beider Parteien zur fristlosen Kündigung des Vertrags aus wichtigem Grund bleibt unberührt. Wir können insbesondere deinen Zugang aus wichtigem Grund aussetzen oder beenden, wenn du erheblich gegen diese AGB verstößt, etwa durch das Hochladen rechtswidriger Inhalte (Abschnitt 8) oder den Missbrauch des Dienstes.</p>`,
        },
      },
      {
        en: {
          head: '18. Data Protection',
          body: `<p>18.1 We process personal data in accordance with applicable data protection law, in particular the EU General Data Protection Regulation (GDPR) and the German Federal Data Protection Act (BDSG).</p>
<p>18.2 Details on how we collect, use, and protect your personal data, including information about the use of analytics and other tracking technologies and any third-party services we may use now or in the future, are set out in our Privacy Policy, available in the app and at https://getneomind.com. The Privacy Policy forms part of the information you should read together with these Terms.</p>`,
        },
        de: {
          head: '18. Datenschutz',
          body: `<p>18.1 Wir verarbeiten personenbezogene Daten im Einklang mit dem geltenden Datenschutzrecht, insbesondere der EU-Datenschutz-Grundverordnung (DSGVO) und dem Bundesdatenschutzgesetz (BDSG).</p>
<p>18.2 Einzelheiten dazu, wie wir deine personenbezogenen Daten erheben, nutzen und schützen, einschließlich Informationen über den Einsatz von Analyse- und anderen Tracking-Technologien sowie etwaiger Drittanbieterdienste, die wir jetzt oder künftig nutzen, sind in unserer Datenschutzerklärung dargelegt, die in der App und unter https://getneomind.com verfügbar ist. Die Datenschutzerklärung ist Teil der Informationen, die du zusammen mit diesen AGB lesen solltest.</p>`,
        },
      },
      {
        en: {
          head: '19. Consumer Dispute Resolution',
          body: `<p>19.1 We are neither obligated nor willing to participate in dispute resolution proceedings before a consumer arbitration board (Verbraucherschlichtungsstelle) within the meaning of the German Act on Alternative Dispute Resolution in Consumer Matters (VSBG).</p>
<p>19.2 The European Commission's Online Dispute Resolution (ODR) platform ceased operation on 20 July 2025 and is therefore no longer referenced here.</p>`,
        },
        de: {
          head: '19. Verbraucherstreitbeilegung',
          body: `<p>19.1 Wir sind weder verpflichtet noch bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle im Sinne des Verbraucherstreitbeilegungsgesetzes (VSBG) teilzunehmen.</p>
<p>19.2 Die Online-Streitbeilegungs-Plattform (OS-Plattform) der Europäischen Kommission wurde zum 20. Juli 2025 eingestellt und wird daher hier nicht mehr angegeben.</p>`,
        },
      },
      {
        en: {
          head: '20. Final Provisions',
          body: `<p>20.1 <strong>Governing law.</strong> These Terms and the contractual relationship between you and us are governed by the law of the Federal Republic of Germany, excluding the UN Convention on Contracts for the International Sale of Goods (CISG). If you are a consumer, this choice of law does not deprive you of the protection afforded to you by mandatory provisions of the law of the country in which you have your habitual residence.</p>
<p>20.2 <strong>Severability.</strong> Should any provision of these Terms be or become invalid or unenforceable, the validity of the remaining provisions shall remain unaffected. The invalid or unenforceable provision shall be replaced by the applicable statutory provisions.</p>
<p>20.3 <strong>No assignment by user.</strong> You may not assign or transfer your rights or obligations under these Terms without our prior written consent.</p>
<p>20.4 <strong>Contact.</strong> For any questions regarding these Terms or the Service, please contact us at: <a href="mailto:neomind.help@gmail.com">neomind.help@gmail.com</a>.</p>`,
        },
        de: {
          head: '20. Schlussbestimmungen',
          body: `<p>20.1 <strong>Anwendbares Recht.</strong> Diese AGB und das Vertragsverhältnis zwischen dir und uns unterliegen dem Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts (CISG). Bist du Verbraucher, so entzieht dir diese Rechtswahl nicht den Schutz, der dir durch zwingende Bestimmungen des Rechts des Landes gewährt wird, in dem du deinen gewöhnlichen Aufenthalt hast.</p>
<p>20.2 <strong>Salvatorische Klausel.</strong> Sollte eine Bestimmung dieser AGB unwirksam oder undurchführbar sein oder werden, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt. Die unwirksame oder undurchführbare Bestimmung wird durch die geltenden gesetzlichen Bestimmungen ersetzt.</p>
<p>20.3 <strong>Keine Abtretung durch den Nutzer.</strong> Du darfst deine Rechte oder Pflichten aus diesen AGB nicht ohne unsere vorherige schriftliche Zustimmung abtreten oder übertragen.</p>
<p>20.4 <strong>Kontakt.</strong> Bei Fragen zu diesen AGB oder zum Dienst kontaktiere uns bitte unter: <a href="mailto:neomind.help@gmail.com">neomind.help@gmail.com</a>.</p>`,
        },
      },
    ],
  },
};
