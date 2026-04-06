// src/pages/BookNow.tsx
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

const BookNow = () => {
  useEffect(() => {
    const loadScript = (src: string, id: string) => {
      if (!document.getElementById(id)) {
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.id = id;
        document.body.appendChild(script);
      }
    };

    const loadCSS = (href: string, id: string) => {
      if (!document.getElementById(id)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.id = id;
        document.head.appendChild(link);
      }
    };

    loadCSS('https://book.securebookings.net/css/app-v2.css', 'securebookings-css');
    loadScript('https://book.securebookings.net/js/v2/widget.all.js', 'securebookings-js');

    const initWidget = () => {
      if (window.$widget && window.jQuery) {
        window.jQuery(document).ready(function () {
          window.$widget('#hbe-bws-wrapper').roomTypes({
            id: '272522a0-398e-1753384183-4396-9b8a-77c0dd185bd1',
            currency: 'BWP',
            lang: 'en',
            background: 'transparent',
            searchBoxBackground: '#9E6919',
            searchBarBackground: '#F0EBAA',
            buttonTextOnly: '#060E9F',
            buttonWithBackground: '#A15106',
            chipSpecialOffer: '#FF0000',
            highlightedFeatures: '#128C45',
            sectionBoxBackground: '#F5E1BC',
            showPromoCode: 1,
            promoCode: '',
            daysOut: 14,
            roomOrder: 0,
            nightsSelected: 1,
            checkindate: 'xx/xx/xxxx',
            promoteSpecial: 0,
            hideRoom: '[]',
            maxRatePlanDisplay: 0,
            showPlanRequest: 1,
            showFilter: 0,
            showRestrictedRooms: 1,
            bestRateType: 0,
            isBestRate: 0,
            embedded: 1,
            showLanguageEmbed: 0,
            widgetType: 'Widget',
            urlS3Json: 'new-hls',
          });
        });
      } else {
        setTimeout(initWidget, 500);
      }
    };

    initWidget();
  }, []);

  return (
    <>
      <Helmet>
        <title>Book Now | Rustiek Hotel</title>
        <meta name="description" content="Book your stay at Rustiek Hotel quickly and securely." />
      </Helmet>

      <div className="hbe-bws" style={{ minHeight: '100vh', backgroundColor: '#fff', padding: '2rem' }}>
        <section id="hbe-bws-page">
          <div id="hbe-bws-wrapper" />
        </section>
      </div>
    </>
  );
};

export default BookNow;
