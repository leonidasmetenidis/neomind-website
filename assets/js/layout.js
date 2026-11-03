// Shared page chrome (header, footer, QR widget, download modal), defined once
// and injected into every page. Edit it here and all pages update — no more
// copy-pasting markup between index.html, terms/index.html, etc.
//
// Paths/links are resolved against BASE (the project root), worked out from
// this script's own URL, so the same markup works from the root (index.html)
// and from subfolders (terms/index.html), over file:// or a real server.
//
// This runs before main.js, so by the time main.js wires up behaviour and
// captures the English copy, all of this markup is already in the DOM.
(function () {
  var src = (document.currentScript && document.currentScript.src) || '';
  var BASE = src.replace(/assets\/js\/layout\.js(\?.*)?$/, '');

  var header =
    '<header class="header">' +
      '<a href="' + BASE + 'index.html" class="header__logo" aria-label="neomind home">' +
        '<img src="' + BASE + 'assets/icons/neomind_logo.svg" alt="neomind">' +
      '</a>' +
      '<div class="header__actions">' +
        '<div class="lang-switch">' +
          '<button class="lang-switch__toggle" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Select language">' +
            '<img class="lang-switch__flag" src="' + BASE + 'assets/images/us_flag.webp" alt="" width="20" height="20">' +
            '<span class="lang-switch__label">EN</span>' +
            '<svg class="lang-switch__chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
          '<div class="lang-menu" role="menu">' +
            '<button class="lang-menu__item" type="button" role="menuitem" data-lang="de" data-flag="' + BASE + 'assets/images/de_flag.webp" data-label="DE">' +
              '<img class="lang-menu__flag" src="' + BASE + 'assets/images/de_flag.webp" alt="" width="20" height="20">' +
              '<span class="lang-menu__name">Deutsch</span>' +
              '<svg class="lang-menu__check" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</button>' +
            '<button class="lang-menu__item is-active" type="button" role="menuitem" data-lang="en" data-flag="' + BASE + 'assets/images/us_flag.webp" data-label="EN">' +
              '<img class="lang-menu__flag" src="' + BASE + 'assets/images/us_flag.webp" alt="" width="20" height="20">' +
              '<span class="lang-menu__name">English</span>' +
              '<svg class="lang-menu__check" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<button class="btn-try" type="button" data-i18n="btn_try">Try for free</button>' +
      '</div>' +
    '</header>';

  var footer =
    '<footer class="footer">' +
      '<div class="footer__inner">' +
        '<div class="footer__brand">' +
          '<a href="' + BASE + 'index.html" class="footer__logo" aria-label="neomind home">' +
            '<img src="' + BASE + 'assets/icons/neomind_logo.svg" alt="neomind">' +
          '</a>' +
          '<div class="footer__socials">' +
            '<a href="https://www.tiktok.com/@getneomind" class="footer__social" aria-label="TikTok" target="_blank" rel="noopener noreferrer">' +
              '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12.0294 0.0200094C13.3487 7.59959e-08 14.6582 0.0104049 15.967 0C16.0105 1.62556 16.6746 3.08864 17.7311 4.17235L17.7295 4.17075C18.8667 5.18802 20.3463 5.84753 21.9774 5.95958L22 5.96118V9.99186C20.4591 9.95345 19.0101 9.60048 17.7037 8.9938L17.7698 9.02101C17.138 8.71927 16.6037 8.40953 16.096 8.06376L16.1379 8.09098C16.1282 11.0115 16.1475 13.9321 16.1177 16.8423C16.0347 18.3254 15.5383 19.678 14.7421 20.8073L14.7582 20.7825C13.4268 22.6762 11.2702 23.9192 8.81788 23.9928H8.80659C8.70747 23.9976 8.59061 24 8.47295 24C7.07874 24 5.7756 23.6142 4.66507 22.9443L4.69731 22.9627C2.67611 21.755 1.2819 19.6884 1.02401 17.2849L1.02079 17.2521C1.00064 16.7518 0.990967 16.2516 1.01111 15.7618C1.40601 11.9368 4.63283 8.97779 8.55515 8.97779C8.99598 8.97779 9.42795 9.01541 9.84782 9.08664L9.80269 9.08024C9.82284 10.5601 9.76239 12.0408 9.76239 13.5207C9.4215 13.3983 9.02822 13.327 8.61802 13.327C7.11259 13.327 5.83201 14.2827 5.35814 15.6169L5.35089 15.6409C5.24371 15.9827 5.18165 16.3756 5.18165 16.7822C5.18165 16.9471 5.19213 17.1104 5.21147 17.2705L5.20986 17.2513C5.47742 18.8888 6.89097 20.1246 8.59545 20.1246C8.64461 20.1246 8.69296 20.1238 8.74132 20.1214H8.73406C9.9131 20.0862 10.9366 19.4563 11.5152 18.5254L11.5233 18.511C11.7385 18.2133 11.8859 17.8531 11.9351 17.4617L11.9359 17.4505C12.0366 15.6601 11.9964 13.8801 12.006 12.0896C12.0157 8.05896 11.9964 4.03788 12.0262 0.0176083L12.0294 0.0200094Z" fill="currentColor"/></svg>' +
            '</a>' +
            '<a href="https://www.instagram.com/getneomind" class="footer__social" aria-label="Instagram" target="_blank" rel="noopener noreferrer">' +
              '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M16.4155 24C13.4982 24 9.34841 23.8505 6.58092 23.8505C1.40495 23.8505 0 20.7362 0 16.7764C0 12.8167 0.0763252 8.43708 0.0763252 6.936C0.0763252 2.48741 2.01272 0.0172541 6.81272 0.0172541C8.58799 0.0172541 15.265 0 17.5378 0C21.9053 0 24 1.83465 24 7.20631C24 8.53197 23.9039 11.0137 23.9039 17.8951C23.9039 22.2229 21.894 24 16.4155 24ZM12.0339 5.72536C3.88693 5.72536 3.49399 18.3379 12.1724 18.3379C20.0989 18.3379 20.1498 5.72536 12.0339 5.72536ZM19.3979 3.22645C17.0431 3.22645 16.93 6.85261 19.4403 6.85261C21.73 6.84686 21.747 3.22645 19.3979 3.22645Z" fill="currentColor"/></svg>' +
            '</a>' +
            '<a href="https://www.youtube.com/@getneomind" class="footer__social" aria-label="YouTube" target="_blank" rel="noopener noreferrer">' +
              '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M9.54463 16.0859V8.91652L15.8173 12.5016L9.54463 16.0859ZM23.4967 6.65967C23.2134 5.61365 22.4132 4.80481 21.3962 4.51859L21.3746 4.51376C18.8196 4.18733 15.8645 4.0008 12.8654 4.0008C12.5605 4.0008 12.2565 4.00241 11.9532 4.00643L11.9996 4.00563C11.7419 4.00241 11.4387 4 11.1338 4C8.1347 4 5.17801 4.18653 2.27573 4.54753L2.62301 4.51215C1.58517 4.80401 0.784983 5.61204 0.507318 6.63715L0.502517 6.65806C0.182443 8.35372 0 10.3051 0 12.299C0 12.3698 3.7346e-08 12.4405 0.000800224 12.5105V12.4992C0.000800224 12.5587 0 12.6294 0 12.7002C0 14.6941 0.183243 16.6447 0.532924 18.5365L0.502517 18.3403C0.785783 19.3864 1.58597 20.1952 2.60301 20.4814L2.62461 20.4862C5.17961 20.8127 8.1347 20.9992 11.1338 20.9992C11.4379 20.9992 11.7419 20.9976 12.046 20.9936L11.9996 20.9944C12.2573 20.9976 12.5613 21 12.8654 21C15.8653 21 18.8212 20.8135 21.7235 20.4525L21.3762 20.4878C22.4148 20.1968 23.215 19.388 23.4935 18.3628L23.4983 18.3419C23.8176 16.6463 24 14.6949 24 12.7018C24 12.6311 24 12.5603 23.9992 12.4904V12.5008C23.9992 12.4413 24 12.3706 24 12.2998C24 10.3059 23.8168 8.35533 23.4671 6.46349L23.4967 6.65967Z" fill="currentColor"/></svg>' +
            '</a>' +
          '</div>' +
        '</div>' +
        '<nav class="footer__col" aria-label="Pages">' +
          '<h3 class="footer__heading" data-i18n="footer_pages">Pages</h3>' +
          '<a href="' + BASE + 'index.html" class="footer__link" data-i18n="footer_home">Home</a>' +
          '<a href="' + BASE + 'contact/index.html" class="footer__link" data-i18n="footer_contact">Contact us</a>' +
          '<a href="' + BASE + 'story/index.html" class="footer__link" data-i18n="footer_about">Our story</a>' +
        '</nav>' +
        '<nav class="footer__col" aria-label="Legal">' +
          '<h3 class="footer__heading" data-i18n="footer_legal">Legal</h3>' +
          '<a href="' + BASE + 'terms/index.html" class="footer__link" data-i18n="footer_terms">Terms of Service</a>' +
          '<a href="' + BASE + 'privacy/index.html" class="footer__link" data-i18n="footer_privacy">Privacy policy</a>' +
          '<a href="' + BASE + 'cookies/index.html" class="footer__link" data-i18n="footer_cookie">Cookie Policy</a>' +
          '<a href="' + BASE + 'legal-notice/index.html" class="footer__link" data-i18n="footer_notice">Legal Notice</a>' +
          '<a href="' + BASE + 'delete-account/index.html" class="footer__link" data-i18n="footer_delete">Delete account</a>' +
          '<button type="button" class="footer__link footer__link--btn" data-cc-open data-i18n="footer_cookie_settings">Cookie settings</button>' +
        '</nav>' +
        '<div class="footer__col">' +
          '<h3 class="footer__heading" data-i18n="footer_getapp">Get the app</h3>' +
          '<div class="footer__badges">' +
            '<a href="#" class="footer__badge" aria-label="Download on the App Store">' +
              '<img src="' + BASE + 'assets/images/appstore_badge.svg" alt="Download on the App Store">' +
            '</a>' +
            '<a href="#" class="footer__badge" aria-label="Get it on Google Play">' +
              '<img src="' + BASE + 'assets/images/googleplay_badge.svg" alt="Get it on Google Play">' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<p class="footer__copyright" data-i18n="footer_copyright">© Neomind. All rights reserved.</p>' +
    '</footer>';

  // The QR code (https://getneomind.com/download) shared by the modal and the
  // corner widget. Encodes the /download link, which redirects to the App Store
  // or Play Store based on the visitor's device.
  var qrSvg =
    '<svg viewBox="0 0 29 29" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true"><rect width="29" height="29" fill="#ffffff"/><path fill="#111111" d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM10 0h1v1h-1zM12 0h1v1h-1zM16 0h1v1h-1zM18 0h1v1h-1zM22 0h1v1h-1zM23 0h1v1h-1zM24 0h1v1h-1zM25 0h1v1h-1zM26 0h1v1h-1zM27 0h1v1h-1zM28 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM11 1h1v1h-1zM19 1h1v1h-1zM20 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM10 2h1v1h-1zM12 2h1v1h-1zM13 2h1v1h-1zM14 2h1v1h-1zM15 2h1v1h-1zM17 2h1v1h-1zM19 2h1v1h-1zM20 2h1v1h-1zM22 2h1v1h-1zM24 2h1v1h-1zM25 2h1v1h-1zM26 2h1v1h-1zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM11 3h1v1h-1zM18 3h1v1h-1zM19 3h1v1h-1zM20 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM25 3h1v1h-1zM26 3h1v1h-1zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h1v1h-1zM12 4h1v1h-1zM13 4h1v1h-1zM14 4h1v1h-1zM17 4h1v1h-1zM18 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM14 5h1v1h-1zM15 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM28 6h1v1h-1zM9 7h1v1h-1zM11 7h1v1h-1zM12 7h1v1h-1zM13 7h1v1h-1zM17 7h1v1h-1zM20 7h1v1h-1zM1 8h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM8 8h1v1h-1zM9 8h1v1h-1zM12 8h1v1h-1zM14 8h1v1h-1zM15 8h1v1h-1zM17 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM23 8h1v1h-1zM24 8h1v1h-1zM26 8h1v1h-1zM0 9h1v1h-1zM2 9h1v1h-1zM3 9h1v1h-1zM4 9h1v1h-1zM8 9h1v1h-1zM13 9h1v1h-1zM16 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM22 9h1v1h-1zM24 9h1v1h-1zM26 9h1v1h-1zM27 9h1v1h-1zM28 9h1v1h-1zM0 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM12 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM21 10h1v1h-1zM28 10h1v1h-1zM3 11h1v1h-1zM5 11h1v1h-1zM7 11h1v1h-1zM9 11h1v1h-1zM10 11h1v1h-1zM13 11h1v1h-1zM17 11h1v1h-1zM19 11h1v1h-1zM20 11h1v1h-1zM21 11h1v1h-1zM24 11h1v1h-1zM27 11h1v1h-1zM28 11h1v1h-1zM1 12h1v1h-1zM3 12h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM17 12h1v1h-1zM19 12h1v1h-1zM20 12h1v1h-1zM23 12h1v1h-1zM25 12h1v1h-1zM28 12h1v1h-1zM0 13h1v1h-1zM2 13h1v1h-1zM3 13h1v1h-1zM4 13h1v1h-1zM5 13h1v1h-1zM8 13h1v1h-1zM11 13h1v1h-1zM12 13h1v1h-1zM13 13h1v1h-1zM14 13h1v1h-1zM17 13h1v1h-1zM18 13h1v1h-1zM22 13h1v1h-1zM24 13h1v1h-1zM26 13h1v1h-1zM28 13h1v1h-1zM0 14h1v1h-1zM1 14h1v1h-1zM6 14h1v1h-1zM8 14h1v1h-1zM9 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM13 14h1v1h-1zM14 14h1v1h-1zM16 14h1v1h-1zM18 14h1v1h-1zM20 14h1v1h-1zM24 14h1v1h-1zM28 14h1v1h-1zM0 15h1v1h-1zM1 15h1v1h-1zM2 15h1v1h-1zM3 15h1v1h-1zM7 15h1v1h-1zM9 15h1v1h-1zM10 15h1v1h-1zM14 15h1v1h-1zM17 15h1v1h-1zM18 15h1v1h-1zM19 15h1v1h-1zM20 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM27 15h1v1h-1zM1 16h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM9 16h1v1h-1zM13 16h1v1h-1zM14 16h1v1h-1zM15 16h1v1h-1zM17 16h1v1h-1zM19 16h1v1h-1zM21 16h1v1h-1zM27 16h1v1h-1zM28 16h1v1h-1zM0 17h1v1h-1zM1 17h1v1h-1zM2 17h1v1h-1zM3 17h1v1h-1zM4 17h1v1h-1zM5 17h1v1h-1zM7 17h1v1h-1zM9 17h1v1h-1zM10 17h1v1h-1zM11 17h1v1h-1zM12 17h1v1h-1zM13 17h1v1h-1zM14 17h1v1h-1zM18 17h1v1h-1zM22 17h1v1h-1zM23 17h1v1h-1zM24 17h1v1h-1zM28 17h1v1h-1zM3 18h1v1h-1zM6 18h1v1h-1zM7 18h1v1h-1zM10 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM17 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM24 18h1v1h-1zM26 18h1v1h-1zM28 18h1v1h-1zM3 19h1v1h-1zM4 19h1v1h-1zM8 19h1v1h-1zM10 19h1v1h-1zM11 19h1v1h-1zM14 19h1v1h-1zM15 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM18 19h1v1h-1zM19 19h1v1h-1zM20 19h1v1h-1zM24 19h1v1h-1zM25 19h1v1h-1zM0 20h1v1h-1zM1 20h1v1h-1zM2 20h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM11 20h1v1h-1zM12 20h1v1h-1zM14 20h1v1h-1zM17 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM27 20h1v1h-1zM28 20h1v1h-1zM8 21h1v1h-1zM10 21h1v1h-1zM11 21h1v1h-1zM12 21h1v1h-1zM13 21h1v1h-1zM15 21h1v1h-1zM16 21h1v1h-1zM18 21h1v1h-1zM19 21h1v1h-1zM20 21h1v1h-1zM24 21h1v1h-1zM26 21h1v1h-1zM28 21h1v1h-1zM0 22h1v1h-1zM1 22h1v1h-1zM2 22h1v1h-1zM3 22h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM10 22h1v1h-1zM12 22h1v1h-1zM14 22h1v1h-1zM15 22h1v1h-1zM17 22h1v1h-1zM19 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM28 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM10 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM15 23h1v1h-1zM17 23h1v1h-1zM18 23h1v1h-1zM19 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM28 23h1v1h-1zM0 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM4 24h1v1h-1zM6 24h1v1h-1zM8 24h1v1h-1zM9 24h1v1h-1zM11 24h1v1h-1zM15 24h1v1h-1zM17 24h1v1h-1zM19 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM28 24h1v1h-1zM0 25h1v1h-1zM2 25h1v1h-1zM3 25h1v1h-1zM4 25h1v1h-1zM6 25h1v1h-1zM9 25h1v1h-1zM10 25h1v1h-1zM12 25h1v1h-1zM13 25h1v1h-1zM17 25h1v1h-1zM18 25h1v1h-1zM23 25h1v1h-1zM25 25h1v1h-1zM26 25h1v1h-1zM27 25h1v1h-1zM0 26h1v1h-1zM2 26h1v1h-1zM3 26h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM10 26h1v1h-1zM11 26h1v1h-1zM14 26h1v1h-1zM15 26h1v1h-1zM16 26h1v1h-1zM18 26h1v1h-1zM19 26h1v1h-1zM20 26h1v1h-1zM21 26h1v1h-1zM25 26h1v1h-1zM26 26h1v1h-1zM27 26h1v1h-1zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM10 27h1v1h-1zM11 27h1v1h-1zM13 27h1v1h-1zM15 27h1v1h-1zM17 27h1v1h-1zM18 27h1v1h-1zM20 27h1v1h-1zM22 27h1v1h-1zM23 27h1v1h-1zM25 27h1v1h-1zM27 27h1v1h-1zM28 27h1v1h-1zM0 28h1v1h-1zM1 28h1v1h-1zM2 28h1v1h-1zM3 28h1v1h-1zM4 28h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM11 28h1v1h-1zM12 28h1v1h-1zM14 28h1v1h-1zM17 28h1v1h-1zM20 28h1v1h-1zM24 28h1v1h-1zM25 28h1v1h-1zM27 28h1v1h-1z"/></svg>';

  var modal =
    '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="download-modal-title" hidden>' +
      '<div class="modal__dialog">' +
        '<button class="modal__close" type="button" aria-label="Close">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>' +
        '</button>' +
        '<h2 class="modal__title" id="download-modal-title" data-i18n="modal_headline">Download Neomind for free</h2>' +
        '<p class="modal__text" data-i18n="modal_scan">Open your phone\'s camera and scan the QR code to start:</p>' +
        '<div class="modal__code" role="img" aria-label="QR code to download Neomind">' + qrSvg + '</div>' +
        '<p class="modal__text modal__text--or" data-i18n="modal_or">Or get it from your app store:</p>' +
        '<div class="modal__badges">' +
          '<a href="#" class="hero__badge" aria-label="Download on the App Store">' +
            '<img src="' + BASE + 'assets/images/appstore_badge.svg" alt="Download on the App Store">' +
          '</a>' +
          '<a href="#" class="hero__badge" aria-label="Get it on Google Play">' +
            '<img src="' + BASE + 'assets/images/googleplay_badge.svg" alt="Get it on Google Play">' +
          '</a>' +
        '</div>' +
      '</div>' +
    '</div>';

  var qrWidget =
    '<aside class="qr-widget" aria-label="Scan to try Neomind">' +
      '<button class="qr-widget__close" type="button" aria-label="Dismiss">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>' +
      '</button>' +
      '<span class="qr-widget__eyebrow">' +
        '<img class="qr-widget__icon" src="' + BASE + 'assets/icons/neomind_splash.svg" alt="" aria-hidden="true">' +
        '<span data-i18n="qr_eyebrow">Try Neomind</span>' +
      '</span>' +
      '<div class="qr-widget__code" role="img" aria-label="QR code to download Neomind">' + qrSvg + '</div>' +
      '<p class="qr-widget__caption"><span data-i18n="qr_line1">Scan with your camera to get the app for free.</span></p>' +
    '</aside>';

  // GDPR cookie consent banner. Hidden by default; assets/js/cookie-consent.js
  // decides whether to show it (first visit / no stored choice) and handles the
  // accept / reject / per-category logic. Non-essential cookies stay off until
  // the visitor consents. Policy links use BASE so they resolve from any page.
  var cookieBanner =
    '<div class="cookie-consent" role="dialog" aria-modal="true" aria-labelledby="cc-title" hidden>' +
      '<div class="cookie-consent__dialog">' +

        // Language toggle inside the modal: the consent overlay covers the
        // header switcher, so this lets a visitor read the notice in their
        // language before deciding. Wired up in assets/js/main.js.
        '<div class="cookie-consent__lang" role="group" aria-label="Language">' +
          '<button class="cookie-consent__lang-btn" type="button" data-cc-lang="en">EN</button>' +
          '<button class="cookie-consent__lang-btn" type="button" data-cc-lang="de">DE</button>' +
        '</div>' +

        '<div class="cookie-consent__view" data-cc-view="main">' +
          '<h2 class="cookie-consent__title" id="cc-title" data-i18n="cc_title">We value your privacy</h2>' +
          '<p class="cookie-consent__text" data-i18n="cc_text">We use cookies to keep this site running and, only with your consent, to analyse usage and measure our marketing. You can accept all, reject all, or choose which cookies to allow.</p>' +
          '<p class="cookie-consent__links">' +
            '<a class="cookie-consent__link" href="' + BASE + 'cookies/index.html" data-i18n="cc_link_cookie">Cookie Policy</a>' +
            '<span class="cookie-consent__dot" aria-hidden="true">·</span>' +
            '<a class="cookie-consent__link" href="' + BASE + 'privacy/index.html" data-i18n="cc_link_privacy">Privacy Policy</a>' +
          '</p>' +
          '<div class="cookie-consent__actions">' +
            '<button class="cookie-consent__btn cookie-consent__btn--ghost" type="button" data-cc-action="reject" data-i18n="cc_reject">Reject all</button>' +
            '<button class="cookie-consent__btn cookie-consent__btn--secondary" type="button" data-cc-action="customize" data-i18n="cc_customize">Customize</button>' +
            '<button class="cookie-consent__btn cookie-consent__btn--primary" type="button" data-cc-action="accept" data-i18n="cc_accept">Accept all</button>' +
          '</div>' +
        '</div>' +

        '<div class="cookie-consent__view" data-cc-view="prefs" hidden>' +
          '<h2 class="cookie-consent__title" data-i18n="cc_prefs_title">Manage your preferences</h2>' +
          '<div class="cookie-consent__cat">' +
            '<div class="cookie-consent__cat-head">' +
              '<span class="cookie-consent__cat-title" data-i18n="cc_cat_necessary">Strictly necessary</span>' +
              '<span class="cookie-consent__always" data-i18n="cc_always_on">Always on</span>' +
            '</div>' +
            '<p class="cookie-consent__cat-desc" data-i18n="cc_cat_necessary_desc">Required for the website to work, for example to remember your cookie choices and language. These cannot be switched off.</p>' +
          '</div>' +
          '<div class="cookie-consent__cat">' +
            '<div class="cookie-consent__cat-head">' +
              '<span class="cookie-consent__cat-title" data-i18n="cc_cat_analytics">Analytics</span>' +
              '<label class="cookie-consent__switch">' +
                '<input type="checkbox" data-cc-category="analytics">' +
                '<span class="cookie-consent__slider"></span>' +
              '</label>' +
            '</div>' +
            '<p class="cookie-consent__cat-desc" data-i18n="cc_cat_analytics_desc">Help us understand how the site is used so we can improve it. Loaded only if you allow them.</p>' +
          '</div>' +
          '<div class="cookie-consent__cat">' +
            '<div class="cookie-consent__cat-head">' +
              '<span class="cookie-consent__cat-title" data-i18n="cc_cat_advertising">Advertising</span>' +
              '<label class="cookie-consent__switch">' +
                '<input type="checkbox" data-cc-category="advertising">' +
                '<span class="cookie-consent__slider"></span>' +
              '</label>' +
            '</div>' +
            '<p class="cookie-consent__cat-desc" data-i18n="cc_cat_advertising_desc">Used to measure our marketing and show more relevant ads. Loaded only if you allow them.</p>' +
          '</div>' +
          '<div class="cookie-consent__actions">' +
            '<button class="cookie-consent__btn cookie-consent__btn--ghost" type="button" data-cc-action="reject" data-i18n="cc_reject">Reject all</button>' +
            '<button class="cookie-consent__btn cookie-consent__btn--secondary" type="button" data-cc-action="save" data-i18n="cc_save">Save choices</button>' +
            '<button class="cookie-consent__btn cookie-consent__btn--primary" type="button" data-cc-action="accept" data-i18n="cc_accept">Accept all</button>' +
          '</div>' +
        '</div>' +

      '</div>' +
    '</div>';

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer + modal + qrWidget + cookieBanner);
})();
