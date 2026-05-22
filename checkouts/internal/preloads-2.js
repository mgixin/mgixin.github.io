
    (function() {
      var preconnectOrigins = ["https://cdn.shopify.com"];
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills-legacy.i4sOpBL2.js","/cdn/shopifycloud/checkout-web/assets/c1/app-legacy.BafnhunQ.js","/cdn/shopifycloud/checkout-web/assets/c1/esnext-vendor-legacy.BLXmyF4a.js","/cdn/shopifycloud/checkout-web/assets/c1/browser-legacy.D52UetBd.js","/cdn/shopifycloud/checkout-web/assets/c1/phone-phoneCountryCode-legacy.Csuu_Vj8.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useShopPayProgressIntercepts-legacy.CYvecieR.js","/cdn/shopifycloud/checkout-web/assets/c1/images-payment-icon-legacy.BW3R3WiF.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-shop-discount-offer-legacy.BmycvDv7.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-alternativePaymentCurrency-legacy.H9w0xqM9.js","/cdn/shopifycloud/checkout-web/assets/c1/extensibility-shared-legacy.BEU0dhhl.js","/cdn/shopifycloud/checkout-web/assets/c1/shared-unactionable-errors-legacy.DS1KLwe4.js","/cdn/shopifycloud/checkout-web/assets/c1/graphql-PaymentSessionMutation-legacy.BTgg0QdQ.js","/cdn/shopifycloud/checkout-web/assets/c1/graphql-ShopPayCheckoutSessionQuery-legacy.C6Fb6SCe.js","/cdn/shopifycloud/checkout-web/assets/c1/helpers-setAddressErrors-legacy.CxA0_OBe.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useHasOrdersFromMultipleShops-legacy.CEV5o08z.js","/cdn/shopifycloud/checkout-web/assets/c1/images-flag-icon-legacy.Bfupgm8k.js","/cdn/shopifycloud/checkout-web/assets/c1/locale-es-legacy.C1blRlFb.js","/cdn/shopifycloud/checkout-web/assets/c1/page-OnePage-legacy.d_BIfBnz.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useGeneralPaymentErrorMessage-legacy.hAwoieWo.js","/cdn/shopifycloud/checkout-web/assets/c1/CrossBorderConsolidation-legacy.CnqUX5Rv.js","/cdn/shopifycloud/checkout-web/assets/c1/ShopPayLogo-legacy.BSOS8Qd_.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useForceShopPayUrl-legacy.tllnOQ_j.js","/cdn/shopifycloud/checkout-web/assets/c1/ShippingGroupsSummaryLine-legacy.DTVWXkpg.js","/cdn/shopifycloud/checkout-web/assets/c1/StackedMerchandisePreview-legacy.CNgf5ift.js","/cdn/shopifycloud/checkout-web/assets/c1/ImpressionEventCapture-legacy.BnXsDA2p.js","/cdn/shopifycloud/checkout-web/assets/c1/AutocompleteField-hooks-legacy.BiOwQ44j.js","/cdn/shopifycloud/checkout-web/assets/c1/LocalizationExtensionField-legacy.DGTBYTg4.js","/cdn/shopifycloud/checkout-web/assets/c1/ProfilePreviewBar-legacy.BlBmKCC3.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useUpdateCheckoutAddress-legacy.CZxYdvAi.js","/cdn/shopifycloud/checkout-web/assets/c1/paypal-express-usePayPalPaymentErrorHandler-legacy.CntDHHuN.js","/cdn/shopifycloud/checkout-web/assets/c1/RememberMeDescriptionText-legacy.d-EEDO7C.js","/cdn/shopifycloud/checkout-web/assets/c1/Section-legacy.H_cGNLou.js","/cdn/shopifycloud/checkout-web/assets/c1/ShopPayOptInDisclaimer-legacy.Nnk1qoNF.js","/cdn/shopifycloud/checkout-web/assets/c1/MobileOrderSummary-legacy.BFi4we5n.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useOnePageFormSubmit-legacy.DgoDaJUN.js","/cdn/shopifycloud/checkout-web/assets/c1/SeparatePaymentsNotice-legacy.9SRfxhRf.js","/cdn/shopifycloud/checkout-web/assets/c1/FullScreenBackground-legacy.zTmnC0a3.js","/cdn/shopifycloud/checkout-web/assets/c1/FloatingPayButton-legacy.Cu4FWJ6P.js","/cdn/shopifycloud/checkout-web/assets/c1/NoAddressLocation-legacy.BqPHqhdJ.js","/cdn/shopifycloud/checkout-web/assets/c1/Page-legacy.CC0h3zc1.js","/cdn/shopifycloud/checkout-web/assets/c1/OffsitePaymentFailed-legacy.BngFcClh.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-get-negotiation-input-legacy.CKstOsxt.js","/cdn/shopifycloud/checkout-web/assets/c1/NotFound-legacy.BaMc1ds1.js","/cdn/shopifycloud/checkout-web/assets/c1/shop-cash-constants-legacy.D1KGUZ3K.js","/cdn/shopifycloud/checkout-web/assets/c1/PaymentErrorBanner-legacy.R5U-5Lpw.js","/cdn/shopifycloud/checkout-web/assets/c1/StockProblems-StockProblemsLineItemList-legacy.BkAFjjXf.js","/cdn/shopifycloud/checkout-web/assets/c1/DutyOptions-legacy.Dfs6dM1Z.js","/cdn/shopifycloud/checkout-web/assets/c1/ShipmentBreakdown-legacy.BMBgLM4U.js","/cdn/shopifycloud/checkout-web/assets/c1/MerchandiseModal-legacy.B2VyEZ4_.js","/cdn/shopifycloud/checkout-web/assets/c1/extension-targets-shipping-options-legacy.BHcX6b9p.js","/cdn/shopifycloud/checkout-web/assets/c1/ShippingMethodSelector-legacy.CNdC8onU.js","/cdn/shopifycloud/checkout-web/assets/c1/SubscriptionPriceBreakdown-legacy.BwPK956O.js"];
      var styles = [];
      var fontPreconnectUrls = [];
      var fontPrefetchUrls = [];
      var imgPrefetchUrls = [];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = preconnectOrigins.concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  