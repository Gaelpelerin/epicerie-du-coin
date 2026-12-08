// Moteur i18n FR / EN / DE pour la boutique.
// Détection auto selon la langue du téléphone (navigator.language).
// Repli anglais OBLIGATOIRE : toute langue non FR/DE bascule en anglais.
// Le switcher du header n'est qu'une option de remplacement manuelle.
(function () {
  "use strict";

  const SUPPORTED = ["fr", "en", "de"];
  const STORAGE_KEY = "epicerie-lang";
  const LOCALES = { fr: "fr-FR", en: "en-GB", de: "de-DE" };

  function detectLang() {
    let stored = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      /* localStorage indisponible : on retombe sur la détection */
    }
    if (stored && SUPPORTED.indexOf(stored) !== -1) return stored;
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    const code = String(nav).toLowerCase().slice(0, 2);
    if (code === "en") return "en";
    if (code === "de") return "de";
    // Repli français, pas anglais : la boutique livre dans un rayon de 30 km
    // autour du Thillot. Un habitant dont le téléphone est réglé en arabe, en
    // portugais ou en italien parle français et commande en français — il
    // voyait jusqu'ici un site en anglais, avec le sélecteur de langue en bas
    // de page. L'anglais reste servi à qui règle son téléphone en anglais.
    return "fr";
  }

  let currentLang = detectLang();

  // ---- Dictionnaire interface -------------------------------------------
  const UI = {
    fr: {
      title: "L'Épicerie du Coin - Livraison gourmande",
      nav_catalogue: "Catalogue",
      nav_delivery: "Livraison",
      nav_cart: "Panier",
      hero_note:
        "Une envie, une petite faim ? On vous livre chez vous 7j/7 — même tard le soir, quand plus rien n'est ouvert. Le Thillot et 30 km alentour.",
      hero_free_delivery: "Livraison 100 % gratuite",
      trust_count: "sur Google",
      trust_quote:
        "« Livraison rapide, livreur très sympathique, pizza bien chaude. » — Delfine R.",
      trust_cta: "Lire les avis →",
      rev_eyebrow: "Ils ont commandé",
      rev_title: "Ce qu'en disent nos clients",
      rev_count: "Note moyenne sur Google",
      rev_q1:
        "« Livraison rapide, livreur très sympathique, pizza bien chaude et Lambrusco bien frais, parfait pour la première soirée de notre séjour. »",
      rev_q2:
        "« Pouvoir se faire livrer directement à La Bresse avec des tarifs qui restent raisonnables, c'est franchement rare dans le secteur. »",
      rev_q3:
        "« Gros coup de cœur pour les bretzels, franchement meilleurs que certains que l'on trouve sur les marchés de Noël ! »",
      rev_q4:
        "« Pouvoir se faire livrer c'est top quand on séjourne dans les Vosges. Tout était parfait, les pizzas étaient délicieuses. »",
      rev_cta_all: "Voir les avis sur Google",
      rev_cta_write: "Laisser un avis",
      rev_note: "Avis publiés sur la fiche Google de L'Épicerie du Coin.",
      svc_order_title: "Commander à l'avance",
      svc_order_text:
        "Pour être sûr que vos produits soient disponibles et livrés dans les meilleures conditions !",
      svc_delivery_title: "Livraison gratuite, 7 jours sur 7",
      svc_delivery_text:
        "On arrive chez vous, où que vous soyez dans la zone. Aucun frais de livraison, aucun minimum de commande.",
      svc_treat_title: "Une envie à toute heure ?",
      svc_treat_text: "Livraison en soirée, même tard — on est là pour vous régaler !",
      cta_shop: "Commander maintenant",
      cta_packs: "Voir nos packs",
      family_back: "Les familles",
      family_from: "dès {price}",
      family_menu_from: "formule dès 12,90 €",
      family_all_cta: "Voir tout le catalogue",
      family_all_title: "Tout le catalogue",
      family_recipe: "{count} recette",
      family_recipes: "{count} recettes",
      cat_eyebrow: "Catalogue",
      cat_title: "Vos essentiels gourmands",
      allergen_eyebrow: "Allergènes",
      contact_title: "Une question, un souci sur le site ?",
      allergen_title: "Repères allergènes",
      allergen_note:
        "Les pictogrammes de chaque fiche produit signalent les allergènes présents. Ils sont donnés à titre indicatif : en cas d'allergie, appelez-nous au <a href=\"tel:+33675748449\">06 75 74 84 49</a> avant de commander, nous vérifions la composition avec la fiche du fabricant.",
      notice_title: "Vente d'alcool réglementée",
      notice_text:
        "Les boissons alcoolisées sont désactivées tant que la licence de vente à emporter n'est pas confirmée. L'abus d'alcool est dangereux pour la santé.",
      news_eyebrow: "Restons en contact",
      news_title: "Nos nouveautés &amp; offres gourmandes",
      news_lead:
        "Recevez en avant-première nos nouveaux produits, packs de saison et petites attentions. Pas de spam, désinscription en un clic.",
      news_email_ph: "vous@exemple.fr",
      news_email_aria: "Votre email",
      news_submit: "Je m'inscris",
      news_consent:
        "J'accepte de recevoir la newsletter de L'Épicerie du Coin et que mon email soit utilisé à cette fin. <a href=\"confidentialite.html\">En savoir plus</a>.",
      footer_legal: "Mentions légales",
      footer_cgv: "CGV",
      footer_privacy: "Confidentialité",
      cart_eyebrow: "Commande",
      cart_title: "Votre panier",
      cart_close_aria: "Fermer le panier",
      cart_empty: "Votre panier est vide.",
      cart_phone_help: "Vous préférez commander de vive voix ?",
      f_name: "Prénom",
      f_name_ph: "Votre prénom",
      f_phone: "Téléphone",
      f_address: "Adresse de livraison",
      f_address_ph: "N° et rue, ville, résidence, chambre...",
      f_postal: "Code postal",
      f_city: "Ville",
      f_email: "Email (facultatif, pour recevoir votre reçu)",
      f_date: "Jour souhaité",
      f_time: "Heure souhaitée",
      f_notes: "Notes",
      f_notes_ph: "Digicode, précision de livraison, allergie à signaler...",
      f_alcohol_confirm: "Je confirme avoir 18 ans ou plus pour les boissons alcoolisées.",
      checkout_reheat_note:
        "Vos plats sont livrés prêts à réchauffer. Préchauffez votre four 10 à 15 minutes avant dégustation.",
      cart_total: "Total estimé",
      cart_free_delivery: "Livraison gratuite · aucun minimum de commande",
      checkout_btn: "Finaliser ma commande",
      checkout_send: "Envoyer la demande",
      checkout_fill: "Complétez vos informations pour envoyer la demande.",
      product_modal_close_aria: "Fermer le détail produit",
      lang_aria: "Choisir la langue",
      ribbon_soldout: "Victime de son succès",
      badge_hold: "Licence en validation",
      badge_out: "Épuisé",
      badge_low: "Plus que {n}",
      badge_instock: "En stock",
      badge_promo: "Promo",
      price_was: "Prix habituel",
      promo_eyebrow: "Promotions",
      promo_title: "Offres du moment",
      upsell_eyebrow: "Petit plaisir",
      upsell_title: "Envie d'un dessert ?",
      upsell_lead: "Complétez votre commande avec une douceur avant de valider.",
      upsell_add: "Ajouter",
      upsell_continue: "Continuer sans dessert",
      upsell_close_aria: "Fermer la suggestion",
      pack_persons_label: "Nombre de personnes",
      pack_less_aria: "Moins une personne",
      pack_more_aria: "Plus une personne",
      pack_update: "Mettre à jour",
      pack_add: "Ajouter",
      pack_per_person: "/pers.",
      price_per_unit: "/ unité",
      price_per_person: "/ pers.",
      add_aria: "Ajouter {name}",
      remove_aria: "Retirer un {name}",
      addone_aria: "Ajouter un {name}",
      modal_add_cart: "Ajouter au panier",
      modal_qty_aria: "Quantité",
      modal_qty_less: "Réduire la quantité",
      modal_qty_more: "Augmenter la quantité",
      modal_photos_aria: "Photos {name}",
      modal_photo_view_aria: "Voir la photo {n} de {name}",
      allergens_aria: "Allergènes {name}",
      highlights_default: ["Produit sélectionné avec soin", "Prêt à savourer", "Livraison à votre adresse"],
      toast_added: "{name} ajouté au panier",
      doors_title: "Par où commencer ?",
      doors_sub: "Composez un menu, choisissez un pack ou piochez à la carte.",
      door_menu_badge: "Le + malin",
      door_menu_title: "Un menu",
      door_menu_desc: "1 plat + 1 boisson + 1 donut à prix doux.",
      door_menu_cta: "Composer mon menu",
      door_pack_title: "Un pack",
      door_pack_desc: "Des sélections prêtes pour plusieurs personnes.",
      door_pack_cta: "Voir les packs",
      door_product_title: "À la carte",
      door_product_desc: "Choisissez vos produits un à un.",
      door_product_cta: "Voir la boutique",
      menu_modal_title: "Composez votre menu",
      menu_modal_sub: "1 plat + 1 boisson (sans alcool) + 1 donut.",
      menu_pick_formula: "1. Votre formule",
      menu_pick_plat: "2. Votre plat",
      menu_pick_boisson: "3. Votre boisson",
      menu_pick_donut: "4. Votre donut",
      menu_total_lbl: "Prix du menu",
      menu_separate_lbl: "Séparément",
      menu_close_aria: "Fermer le composeur de menu",
      menu_save: "soit {amount} d'économie",
      menu_add_btn: "Ajouter le menu · {price}",
      menu_add_pending: "Choisissez plat, boisson et donut",
      menu_added: "{name} ajouté au panier",
      toast_pack_added: "{name} ({n} pers.) au panier",
      toast_unavailable: "Produit indisponible",
      toast_alcohol_pending: "Licence alcool en validation",
      msg_alcohol_pending: "{name} sera disponible après validation de la licence alcool.",
      msg_unavailable: "{name} est indisponible.",
      msg_stock_limited: "Stock limité : {n} disponible pour {name}.",
      msg_fill_fields:
        "Il manque votre prénom, votre téléphone ou votre adresse de livraison.",
      msg_fill_slot:
        "Choisissez le jour et l'heure de votre livraison, ou repassez sur « Au plus vite ».",
      msg_slot_too_soon:
        "Ce créneau est trop proche : nous vous proposons le suivant. Vérifiez-le, puis validez.",
      msg_no_delivery: "Pas de livraison possible {window}. Merci de choisir un autre créneau.",
      msg_confirm_age: "Merci de confirmer votre majorité pour les boissons alcoolisées.",
      msg_redirect_payment: "Redirection vers le paiement sécurisé...",
      msg_payment_failed: "Le paiement n'a pas pu démarrer. Merci de réessayer dans un instant.",
      msg_stock_insufficient: "Désolé, ces articles ne sont plus disponibles : {items}. Merci de les retirer de votre panier.",
      promo_label: "Code promo",
      promo_ph: "Ex : BIENVENUE10",
      promo_apply: "Appliquer",
      promo_ok: "Code appliqué : −{amount} sur votre commande.",
      promo_invalid: "Code promo invalide.",
      promo_expired: "Ce code promo a expiré.",
      promo_min: "Montant minimum non atteint pour ce code.",
      promo_no_phone: "Renseignez votre téléphone ci-dessus, le −10 % s'applique aussitôt.",
      promo_not_first: "Ce code est réservé à la première commande.",
      cart_promo_title: "Première commande ?",
      cart_promo_sub: "Code BIENVENUE10 : −10 % en un clic",
      checkout_contact_heading: "Vos coordonnées de livraison",
      geo_use: "📍 Utiliser ma position",
      geo_locating: "Localisation en cours…",
      geo_ok: "Position trouvée : adresse pré-remplie.",
      geo_partial: "Position enregistrée. Complétez votre adresse ci-dessus.",
      geo_denied: "Localisation refusée. Saisissez votre adresse à la main.",
      geo_unsupported: "Localisation non disponible sur cet appareil.",
      geo_error: "Localisation impossible. Saisissez votre adresse à la main.",
      msg_payment_cancelled: "Paiement annulé : votre panier a été conservé.",
      msg_saving_order: "Enregistrement de votre commande...",
      msg_order_failed: "La commande n'a pas pu être enregistrée. Merci de réessayer dans un instant.",
      msg_price_changed: "Les prix ont été mis à jour. Rechargez la page, puis validez à nouveau votre panier.",
      checkout_fill_cta: "Complétez vos coordonnées",
      top_sellers_title: "Les plus commandés",
      pay_method: "Mode de paiement",
      pay_card: "Payer maintenant par carte",
      pay_cash: "En espèces à la livraison",
      delivery_method: "Mode de livraison",
      delivery_hot: "Chaude, prête à déguster",
      delivery_hot_sub: "recommandé le soir",
      delivery_cold: "À réchauffer chez vous",
      delivery_cold_sub: "four 10 min, à votre rythme",
      msg_choose_delivery_temp: "Merci de choisir un mode de livraison.",
      delivery_when: "Quand souhaitez-vous être livré ?",
      delivery_asap: "Au plus vite",
      delivery_asap_sub: "dès que possible",
      delivery_scheduled: "Planifier",
      delivery_scheduled_sub: "choisir un créneau",
      delivery_asap_note: "On vous confirme l'heure exacte par WhatsApp juste après votre commande.",
      options_edit: "Modifier",
      opt_asap: "Au plus vite",
      opt_scheduled: "Planifié",
      opt_hot: "Chaude",
      opt_cold: "À réchauffer",
      opt_card: "Carte",
      opt_cash: "Espèces",
      f_slot: "Créneau",
      slot_none_today: "Plus de créneau ce soir — choisissez un autre jour",
      delivery_hint_base: "Livraison 7j/7, 24h/24 — au plus vite ou planifiez votre créneau.",
      delivery_closed_prefix: "Pas de livraison : {list}.",
      closure_same_day: "{day} de {from} à {to}",
      closure_range: "du {day1} {from} au {day2} {to}",
      news_need_email: "Merci d'indiquer votre email.",
      news_need_consent: "Merci de cocher la case de consentement.",
      news_already: "Vous êtes déjà inscrit, merci !",
      news_almost: "Presque fini : un email de confirmation vous a été envoyé.",
      news_invalid: "Cet email ne semble pas valide.",
      news_fail: "Inscription impossible pour le moment.",
      news_error: "Une erreur est survenue, réessayez plus tard.",
    },
    en: {
      title: "L'Épicerie du Coin - Gourmet delivery",
      nav_catalogue: "Catalogue",
      nav_delivery: "Delivery",
      nav_cart: "Cart",
      hero_note:
        "Hungry, or just craving something? We deliver to your door 7 days a week — even late at night, when nothing else is open. Le Thillot and 30 km around.",
      hero_free_delivery: "100% free delivery",
      trust_count: "on Google",
      trust_quote:
        "“Fast delivery, very friendly driver, piping hot pizza.” — Delfine R.",
      trust_cta: "Read the reviews →",
      rev_eyebrow: "They ordered",
      rev_title: "What our customers say",
      rev_count: "Average rating on Google",
      rev_q1:
        "“Fast delivery, very friendly driver, piping hot pizza and chilled Lambrusco — perfect for our first evening.”",
      rev_q2:
        "“Being able to have food delivered directly to La Bresse at reasonable prices is frankly rare in this area.”",
      rev_q3:
        "“We especially loved the pretzels — frankly better than some you find at Christmas markets!”",
      rev_q4:
        "“Being able to get delivery is fantastic when you're staying in the Vosges. Everything was perfect, the pizzas were delicious.”",
      rev_cta_all: "See the reviews on Google",
      rev_cta_write: "Leave a review",
      rev_note: "Reviews published on L'Épicerie du Coin's Google listing.",
      svc_order_title: "Order ahead",
      svc_order_text:
        "To make sure your products are available and delivered in the best conditions!",
      svc_delivery_title: "Free delivery, 7 days a week",
      svc_delivery_text:
        "We come to you, wherever you are in the delivery zone. No delivery fee, no minimum order.",
      svc_treat_title: "Craving something, any time?",
      svc_treat_text: "Evening delivery, even late — we're here to treat you!",
      cta_shop: "Order now",
      cta_packs: "See our packs",
      family_back: "All ranges",
      family_from: "from {price}",
      family_menu_from: "set menu from €12.90",
      family_all_cta: "See the whole catalogue",
      family_all_title: "Whole catalogue",
      family_recipe: "{count} recipe",
      family_recipes: "{count} recipes",
      cat_eyebrow: "Catalogue",
      cat_title: "Your gourmet essentials",
      allergen_eyebrow: "Allergens",
      contact_title: "A question, or a problem with the site?",
      allergen_title: "Allergen guide",
      allergen_note:
        "The icons on each product card flag the allergens it contains. They are indicative only: if you have an allergy, call us on <a href=\"tel:+33675748449\">+33 6 75 74 84 49</a> before ordering and we will check the exact composition against the manufacturer's sheet.",
      notice_title: "Regulated alcohol sales",
      notice_text:
        "Alcoholic drinks are disabled until the takeaway licence is confirmed. Excessive alcohol consumption is dangerous for your health.",
      news_eyebrow: "Let's stay in touch",
      news_title: "Our new products &amp; gourmet offers",
      news_lead:
        "Be the first to discover our new products, seasonal packs and little extras. No spam, unsubscribe in one click.",
      news_email_ph: "you@example.com",
      news_email_aria: "Your email",
      news_submit: "Subscribe",
      news_consent:
        "I agree to receive the L'Épicerie du Coin newsletter and for my email to be used for this purpose. <a href=\"confidentialite.html\">Learn more</a>.",
      footer_legal: "Legal notice",
      footer_cgv: "Terms",
      footer_privacy: "Privacy",
      cart_eyebrow: "Order",
      cart_title: "Your cart",
      cart_close_aria: "Close cart",
      cart_empty: "Your cart is empty.",
      cart_phone_help: "Prefer to order by phone?",
      f_name: "First name",
      f_name_ph: "Your first name",
      f_phone: "Phone",
      f_address: "Delivery address",
      f_address_ph: "Number and street, city, residence, room...",
      f_postal: "Postal code",
      f_city: "City",
      f_email: "Email (optional, to receive your receipt)",
      f_date: "Preferred day",
      f_time: "Preferred time",
      f_notes: "Notes",
      f_notes_ph: "Door code, delivery details, allergy to report...",
      f_alcohol_confirm: "I confirm I am 18 or older for alcoholic drinks.",
      checkout_reheat_note:
        "Your dishes are delivered ready to reheat. Preheat your oven 10 to 15 minutes before eating.",
      cart_total: "Estimated total",
      cart_free_delivery: "Free delivery · no minimum order",
      checkout_btn: "Complete my order",
      checkout_send: "Send request",
      checkout_fill: "Fill in your details to send the request.",
      product_modal_close_aria: "Close product details",
      lang_aria: "Choose language",
      ribbon_soldout: "Victim of its success",
      badge_hold: "Licence pending",
      badge_out: "Sold out",
      badge_low: "Only {n} left",
      badge_instock: "In stock",
      badge_promo: "Promo",
      price_was: "Usual price",
      promo_eyebrow: "Promotions",
      promo_title: "Current deals",
      upsell_eyebrow: "Little treat",
      upsell_title: "Fancy a dessert?",
      upsell_lead: "Add a sweet treat to your order before checking out.",
      upsell_add: "Add",
      upsell_continue: "Continue without dessert",
      upsell_close_aria: "Close suggestion",
      pack_persons_label: "Number of people",
      pack_less_aria: "One fewer person",
      pack_more_aria: "One more person",
      pack_update: "Update",
      pack_add: "Add",
      pack_per_person: "/person",
      price_per_unit: "/ unit",
      price_per_person: "/ person",
      add_aria: "Add {name}",
      remove_aria: "Remove one {name}",
      addone_aria: "Add one {name}",
      modal_add_cart: "Add to cart",
      modal_qty_aria: "Quantity",
      modal_qty_less: "Decrease quantity",
      modal_qty_more: "Increase quantity",
      modal_photos_aria: "{name} photos",
      modal_photo_view_aria: "View photo {n} of {name}",
      allergens_aria: "{name} allergens",
      highlights_default: ["Carefully selected product", "Ready to enjoy", "Delivery to your door"],
      toast_added: "{name} added to cart",
      doors_title: "Where to start?",
      doors_sub: "Build a menu, pick a pack, or shop à la carte.",
      door_menu_badge: "Smartest",
      door_menu_title: "A menu",
      door_menu_desc: "1 dish + 1 drink + 1 donut at a friendly price.",
      door_menu_cta: "Build my menu",
      door_pack_title: "A pack",
      door_pack_desc: "Ready-made selections for several people.",
      door_pack_cta: "See the packs",
      door_product_title: "À la carte",
      door_product_desc: "Pick your products one by one.",
      door_product_cta: "See the shop",
      menu_modal_title: "Build your menu",
      menu_modal_sub: "1 dish + 1 drink (non-alcoholic) + 1 donut.",
      menu_pick_formula: "1. Your formula",
      menu_pick_plat: "2. Your dish",
      menu_pick_boisson: "3. Your drink",
      menu_pick_donut: "4. Your donut",
      menu_total_lbl: "Menu price",
      menu_separate_lbl: "Separately",
      menu_close_aria: "Close the menu builder",
      menu_save: "you save {amount}",
      menu_add_btn: "Add the menu · {price}",
      menu_add_pending: "Pick a dish, a drink and a donut",
      menu_added: "{name} added to cart",
      toast_pack_added: "{name} ({n} people) added to cart",
      toast_unavailable: "Product unavailable",
      toast_alcohol_pending: "Alcohol licence pending",
      msg_alcohol_pending: "{name} will be available once the alcohol licence is confirmed.",
      msg_unavailable: "{name} is unavailable.",
      msg_stock_limited: "Limited stock: {n} available for {name}.",
      msg_fill_fields:
        "Your first name, phone number or delivery address is missing.",
      msg_fill_slot:
        "Choose the day and time of your delivery, or switch back to “As soon as possible”.",
      msg_slot_too_soon:
        "That slot is too soon: here is the next one. Check it, then confirm.",
      msg_no_delivery: "No delivery available {window}. Please choose another slot.",
      msg_confirm_age: "Please confirm you are of legal age for alcoholic drinks.",
      msg_redirect_payment: "Redirecting to secure payment...",
      msg_payment_failed: "Payment could not start. Please try again in a moment.",
      msg_stock_insufficient: "Sorry, these items are no longer available: {items}. Please remove them from your cart.",
      promo_label: "Promo code",
      promo_ph: "e.g. BIENVENUE10",
      promo_apply: "Apply",
      promo_ok: "Code applied: −{amount} off your order.",
      promo_invalid: "Invalid promo code.",
      promo_expired: "This promo code has expired.",
      promo_min: "Minimum amount not reached for this code.",
      promo_no_phone: "Enter your phone number above — the −10% applies right away.",
      promo_not_first: "This code is for first orders only.",
      cart_promo_title: "First order?",
      cart_promo_sub: "Code BIENVENUE10: −10% in one click",
      checkout_contact_heading: "Your delivery details",
      geo_use: "📍 Use my location",
      geo_locating: "Locating…",
      geo_ok: "Location found: address pre-filled.",
      geo_partial: "Location saved. Please complete your address above.",
      geo_denied: "Location denied. Please type your address.",
      geo_unsupported: "Location not available on this device.",
      geo_error: "Couldn't locate you. Please type your address.",
      msg_payment_cancelled: "Payment cancelled: your cart has been saved.",
      msg_saving_order: "Saving your order...",
      msg_order_failed: "Your order could not be saved. Please try again in a moment.",
      msg_price_changed: "Prices have been updated. Please reload the page and confirm your cart again.",
      checkout_fill_cta: "Fill in your details",
      top_sellers_title: "Most ordered",
      pay_method: "Payment method",
      pay_card: "Pay now by card",
      pay_cash: "Cash on delivery",
      delivery_method: "Delivery type",
      delivery_hot: "Hot, ready to eat",
      delivery_hot_sub: "recommended in the evening",
      delivery_cold: "Reheat at home",
      delivery_cold_sub: "oven 10 min, at your own pace",
      msg_choose_delivery_temp: "Please choose a delivery type.",
      delivery_when: "When would you like your delivery?",
      delivery_asap: "As soon as possible",
      delivery_asap_sub: "right away",
      delivery_scheduled: "Schedule",
      delivery_scheduled_sub: "pick a time slot",
      delivery_asap_note: "We'll confirm the exact time on WhatsApp right after your order.",
      options_edit: "Change",
      opt_asap: "ASAP",
      opt_scheduled: "Scheduled",
      opt_hot: "Hot",
      opt_cold: "To reheat",
      opt_card: "Card",
      opt_cash: "Cash",
      f_slot: "Time slot",
      slot_none_today: "No slot left tonight — pick another day",
      delivery_hint_base: "Delivery 7 days a week, 24/7 — as soon as possible or schedule a slot.",
      delivery_closed_prefix: "No delivery: {list}.",
      closure_same_day: "{day} from {from} to {to}",
      closure_range: "from {day1} {from} to {day2} {to}",
      news_need_email: "Please enter your email.",
      news_need_consent: "Please tick the consent box.",
      news_already: "You're already subscribed, thank you!",
      news_almost: "Almost done: a confirmation email has been sent to you.",
      news_invalid: "This email does not seem valid.",
      news_fail: "Subscription not possible at the moment.",
      news_error: "An error occurred, please try again later.",
    },
    de: {
      title: "L'Épicerie du Coin - Feinkost-Lieferung",
      nav_catalogue: "Katalog",
      nav_delivery: "Lieferung",
      nav_cart: "Warenkorb",
      hero_note:
        "Hunger oder einfach Lust auf etwas? Wir liefern zu Ihnen nach Hause, 7 Tage die Woche — auch spät abends, wenn sonst nichts mehr offen ist. Le Thillot und 30 km im Umkreis.",
      hero_free_delivery: "100 % kostenlose Lieferung",
      trust_count: "auf Google",
      trust_quote:
        "„Schnelle Lieferung, sehr freundlicher Fahrer, Pizza schön heiß.“ — Delfine R.",
      trust_cta: "Bewertungen lesen →",
      rev_eyebrow: "Sie haben bestellt",
      rev_title: "Das sagen unsere Kunden",
      rev_count: "Durchschnittsbewertung bei Google",
      rev_q1:
        "„Schnelle Lieferung, sehr freundlicher Fahrer, Pizza schön heiß und Lambrusco gut gekühlt — perfekt für den ersten Abend unseres Aufenthalts.“",
      rev_q2:
        "„Sich direkt nach La Bresse liefern lassen zu können, und das zu vernünftigen Preisen, ist in dieser Gegend wirklich selten.“",
      rev_q3:
        "„Besonders die Brezeln haben uns begeistert — ehrlich gesagt besser als manche auf den Weihnachtsmärkten!“",
      rev_q4:
        "„Sich liefern zu lassen ist großartig, wenn man in den Vogesen Urlaub macht. Alles war perfekt, die Pizzen waren köstlich.“",
      rev_cta_all: "Bewertungen auf Google ansehen",
      rev_cta_write: "Bewertung abgeben",
      rev_note: "Bewertungen aus dem Google-Eintrag von L'Épicerie du Coin.",
      svc_order_title: "Im Voraus bestellen",
      svc_order_text:
        "Damit Ihre Produkte verfügbar sind und unter besten Bedingungen geliefert werden!",
      svc_delivery_title: "Kostenlose Lieferung, 7 Tage die Woche",
      svc_delivery_text:
        "Wir kommen zu Ihnen, wo immer Sie im Liefergebiet sind. Keine Liefergebühr, kein Mindestbestellwert.",
      svc_treat_title: "Lust auf etwas, zu jeder Zeit?",
      svc_treat_text: "Lieferung am Abend, auch spät — wir sind da, um Sie zu verwöhnen!",
      cta_shop: "Jetzt bestellen",
      cta_packs: "Unsere Pakete ansehen",
      family_back: "Alle Bereiche",
      family_from: "ab {price}",
      family_menu_from: "Menü ab 12,90 €",
      family_all_cta: "Gesamten Katalog ansehen",
      family_all_title: "Gesamter Katalog",
      family_recipe: "{count} Rezept",
      family_recipes: "{count} Rezepte",
      cat_eyebrow: "Katalog",
      cat_title: "Ihre Feinkost-Essentials",
      allergen_eyebrow: "Allergene",
      contact_title: "Eine Frage oder ein Problem mit der Website?",
      allergen_title: "Allergen-Übersicht",
      allergen_note:
        "Die Symbole auf jeder Produktkarte weisen auf enthaltene Allergene hin. Sie dienen nur zur Orientierung: Bei einer Allergie rufen Sie uns bitte vor der Bestellung unter <a href=\"tel:+33675748449\">+33 6 75 74 84 49</a> an – wir prüfen die genaue Zusammensetzung anhand des Herstellerdatenblatts.",
      notice_title: "Reglementierter Alkoholverkauf",
      notice_text:
        "Alkoholische Getränke sind deaktiviert, solange die Lizenz für den Außer-Haus-Verkauf nicht bestätigt ist. Übermäßiger Alkoholkonsum ist gesundheitsschädlich.",
      news_eyebrow: "Bleiben wir in Kontakt",
      news_title: "Unsere Neuheiten &amp; Feinkost-Angebote",
      news_lead:
        "Entdecken Sie als Erste unsere neuen Produkte, Saisonpakete und kleinen Aufmerksamkeiten. Kein Spam, Abmeldung mit einem Klick.",
      news_email_ph: "sie@beispiel.de",
      news_email_aria: "Ihre E-Mail",
      news_submit: "Abonnieren",
      news_consent:
        "Ich stimme zu, den Newsletter von L'Épicerie du Coin zu erhalten und dass meine E-Mail zu diesem Zweck verwendet wird. <a href=\"confidentialite.html\">Mehr erfahren</a>.",
      footer_legal: "Impressum",
      footer_cgv: "AGB",
      footer_privacy: "Datenschutz",
      cart_eyebrow: "Bestellung",
      cart_title: "Ihr Warenkorb",
      cart_close_aria: "Warenkorb schließen",
      cart_empty: "Ihr Warenkorb ist leer.",
      cart_phone_help: "Lieber telefonisch bestellen?",
      f_name: "Vorname",
      f_name_ph: "Ihr Vorname",
      f_phone: "Telefon",
      f_address: "Lieferadresse",
      f_address_ph: "Nr. und Straße, Stadt, Residenz, Zimmer...",
      f_postal: "Postleitzahl",
      f_city: "Stadt",
      f_email: "E-Mail (optional, für Ihre Quittung)",
      f_date: "Gewünschter Tag",
      f_time: "Gewünschte Uhrzeit",
      f_notes: "Anmerkungen",
      f_notes_ph: "Türcode, Lieferdetails, zu meldende Allergie...",
      f_alcohol_confirm: "Ich bestätige, dass ich für alkoholische Getränke 18 Jahre oder älter bin.",
      checkout_reheat_note:
        "Ihre Gerichte werden fertig zum Aufwärmen geliefert. Heizen Sie Ihren Ofen 10 bis 15 Minuten vor dem Verzehr vor.",
      cart_total: "Geschätzte Summe",
      cart_free_delivery: "Kostenlose Lieferung · kein Mindestbestellwert",
      checkout_btn: "Bestellung abschließen",
      checkout_send: "Anfrage senden",
      checkout_fill: "Füllen Sie Ihre Angaben aus, um die Anfrage zu senden.",
      product_modal_close_aria: "Produktdetails schließen",
      lang_aria: "Sprache wählen",
      ribbon_soldout: "Opfer des eigenen Erfolgs",
      badge_hold: "Lizenz in Prüfung",
      badge_out: "Ausverkauft",
      badge_low: "Nur noch {n}",
      badge_instock: "Auf Lager",
      badge_promo: "Angebot",
      price_was: "Normalpreis",
      promo_eyebrow: "Aktionen",
      promo_title: "Aktuelle Angebote",
      upsell_eyebrow: "Kleine Freude",
      upsell_title: "Lust auf ein Dessert?",
      upsell_lead: "Ergänzen Sie Ihre Bestellung vor dem Bezahlen mit einer Süßigkeit.",
      upsell_add: "Hinzufügen",
      upsell_continue: "Ohne Dessert fortfahren",
      upsell_close_aria: "Vorschlag schließen",
      pack_persons_label: "Anzahl Personen",
      pack_less_aria: "Eine Person weniger",
      pack_more_aria: "Eine Person mehr",
      pack_update: "Aktualisieren",
      pack_add: "Hinzufügen",
      pack_per_person: "/Pers.",
      price_per_unit: "/ Stück",
      price_per_person: "/ Pers.",
      add_aria: "{name} hinzufügen",
      remove_aria: "Ein {name} entfernen",
      addone_aria: "Ein {name} hinzufügen",
      modal_add_cart: "In den Warenkorb",
      modal_qty_aria: "Menge",
      modal_qty_less: "Menge verringern",
      modal_qty_more: "Menge erhöhen",
      modal_photos_aria: "Fotos {name}",
      modal_photo_view_aria: "Foto {n} von {name} ansehen",
      allergens_aria: "Allergene {name}",
      highlights_default: ["Sorgfältig ausgewähltes Produkt", "Genussfertig", "Lieferung an Ihre Adresse"],
      toast_added: "{name} in den Warenkorb gelegt",
      doors_title: "Wo möchten Sie starten?",
      doors_sub: "Stellen Sie ein Menü zusammen, wählen Sie ein Paket oder à la carte.",
      door_menu_badge: "Am cleversten",
      door_menu_title: "Ein Menü",
      door_menu_desc: "1 Gericht + 1 Getränk + 1 Donut zum günstigen Preis.",
      door_menu_cta: "Mein Menü zusammenstellen",
      door_pack_title: "Ein Paket",
      door_pack_desc: "Fertige Auswahl für mehrere Personen.",
      door_pack_cta: "Pakete ansehen",
      door_product_title: "À la carte",
      door_product_desc: "Wählen Sie Ihre Produkte einzeln.",
      door_product_cta: "Zum Shop",
      menu_modal_title: "Stellen Sie Ihr Menü zusammen",
      menu_modal_sub: "1 Gericht + 1 Getränk (alkoholfrei) + 1 Donut.",
      menu_pick_formula: "1. Ihre Formel",
      menu_pick_plat: "2. Ihr Gericht",
      menu_pick_boisson: "3. Ihr Getränk",
      menu_pick_donut: "4. Ihr Donut",
      menu_total_lbl: "Menüpreis",
      menu_separate_lbl: "Einzeln",
      menu_close_aria: "Menü-Konfigurator schließen",
      menu_save: "Sie sparen {amount}",
      menu_add_btn: "Menü hinzufügen · {price}",
      menu_add_pending: "Gericht, Getränk und Donut wählen",
      menu_added: "{name} in den Warenkorb gelegt",
      toast_pack_added: "{name} ({n} Pers.) im Warenkorb",
      toast_unavailable: "Produkt nicht verfügbar",
      toast_alcohol_pending: "Alkohollizenz in Prüfung",
      msg_alcohol_pending: "{name} ist nach Bestätigung der Alkohollizenz verfügbar.",
      msg_unavailable: "{name} ist nicht verfügbar.",
      msg_stock_limited: "Begrenzter Bestand: {n} verfügbar für {name}.",
      msg_fill_fields:
        "Es fehlen Ihr Vorname, Ihre Telefonnummer oder Ihre Lieferadresse.",
      msg_fill_slot:
        "Wählen Sie Tag und Uhrzeit Ihrer Lieferung, oder zurück zu „So schnell wie möglich“.",
      msg_slot_too_soon:
        "Dieser Zeitpunkt ist zu früh: hier der nächste. Bitte prüfen und bestätigen.",
      msg_no_delivery: "Keine Lieferung möglich {window}. Bitte wählen Sie einen anderen Zeitpunkt.",
      msg_confirm_age: "Bitte bestätigen Sie, dass Sie für alkoholische Getränke volljährig sind.",
      msg_redirect_payment: "Weiterleitung zur sicheren Zahlung...",
      msg_payment_failed: "Die Zahlung konnte nicht gestartet werden. Bitte versuchen Sie es gleich erneut.",
      msg_stock_insufficient: "Leider sind diese Artikel nicht mehr verfügbar: {items}. Bitte entfernen Sie sie aus Ihrem Warenkorb.",
      promo_label: "Aktionscode",
      promo_ph: "z. B. BIENVENUE10",
      promo_apply: "Anwenden",
      promo_ok: "Code angewendet: −{amount} auf Ihre Bestellung.",
      promo_invalid: "Ungültiger Aktionscode.",
      promo_expired: "Dieser Aktionscode ist abgelaufen.",
      promo_min: "Mindestbetrag für diesen Code nicht erreicht.",
      promo_no_phone: "Geben Sie oben Ihre Telefonnummer ein – die −10 % gelten sofort.",
      promo_not_first: "Dieser Code gilt nur für die erste Bestellung.",
      cart_promo_title: "Erste Bestellung?",
      cart_promo_sub: "Code BIENVENUE10: −10 % mit einem Klick",
      checkout_contact_heading: "Ihre Lieferdaten",
      geo_use: "📍 Meinen Standort verwenden",
      geo_locating: "Standort wird ermittelt…",
      geo_ok: "Standort gefunden: Adresse ausgefüllt.",
      geo_partial: "Standort gespeichert. Bitte Adresse oben vervollständigen.",
      geo_denied: "Standort abgelehnt. Bitte Adresse eingeben.",
      geo_unsupported: "Standort auf diesem Gerät nicht verfügbar.",
      geo_error: "Standort nicht möglich. Bitte Adresse eingeben.",
      msg_payment_cancelled: "Zahlung abgebrochen: Ihr Warenkorb wurde gespeichert.",
      msg_saving_order: "Ihre Bestellung wird gespeichert...",
      msg_order_failed: "Ihre Bestellung konnte nicht gespeichert werden. Bitte versuchen Sie es gleich erneut.",
      msg_price_changed: "Die Preise wurden aktualisiert. Bitte laden Sie die Seite neu und bestätigen Sie Ihren Warenkorb erneut.",
      checkout_fill_cta: "Bitte Kontaktdaten ausfüllen",
      top_sellers_title: "Am häufigsten bestellt",
      pay_method: "Zahlungsart",
      pay_card: "Jetzt per Karte bezahlen",
      pay_cash: "Barzahlung bei Lieferung",
      delivery_method: "Lieferart",
      delivery_hot: "Warm, verzehrfertig",
      delivery_hot_sub: "abends empfohlen",
      delivery_cold: "Zu Hause aufwärmen",
      delivery_cold_sub: "Ofen 10 Min, in Ihrem Tempo",
      msg_choose_delivery_temp: "Bitte wählen Sie eine Lieferart.",
      delivery_when: "Wann möchten Sie beliefert werden?",
      delivery_asap: "So schnell wie möglich",
      delivery_asap_sub: "sofort",
      delivery_scheduled: "Planen",
      delivery_scheduled_sub: "Zeitfenster wählen",
      delivery_asap_note: "Wir bestätigen die genaue Uhrzeit direkt nach Ihrer Bestellung per WhatsApp.",
      options_edit: "Ändern",
      opt_asap: "Sofort",
      opt_scheduled: "Geplant",
      opt_hot: "Warm",
      opt_cold: "Zum Aufwärmen",
      opt_card: "Karte",
      opt_cash: "Bar",
      f_slot: "Zeitfenster",
      slot_none_today: "Heute Abend kein Fenster mehr — wählen Sie einen anderen Tag",
      delivery_hint_base: "Lieferung 7 Tage die Woche, rund um die Uhr — sofort oder Zeitfenster planen.",
      delivery_closed_prefix: "Keine Lieferung: {list}.",
      closure_same_day: "{day} von {from} bis {to}",
      closure_range: "vom {day1} {from} bis {day2} {to}",
      news_need_email: "Bitte geben Sie Ihre E-Mail an.",
      news_need_consent: "Bitte das Einwilligungskästchen ankreuzen.",
      news_already: "Sie sind bereits angemeldet, danke!",
      news_almost: "Fast fertig: Eine Bestätigungs-E-Mail wurde an Sie gesendet.",
      news_invalid: "Diese E-Mail scheint ungültig zu sein.",
      news_fail: "Anmeldung derzeit nicht möglich.",
      news_error: "Ein Fehler ist aufgetreten, bitte später erneut versuchen.",
    },
  };

  // ---- Familles (les six bandes du menu) --------------------------------
  const FAMILY_LABELS = {
    pizzas: { fr: "Pizzas", en: "Pizzas", de: "Pizzas" },
    pizzas26: { fr: "Pizzas 26 cm", en: "26 cm pizzas", de: "Pizzen 26 cm" },
    quiches: { fr: "Quiches & tartes", en: "Quiches & tarts", de: "Quiches & Tartes" },
    snacking: { fr: "Snacking salé", en: "Savoury snacks", de: "Herzhafte Snacks" },
    douceurs: { fr: "Douceurs & cakes", en: "Sweets & cakes", de: "Süßes & Kuchen" },
    boissons: { fr: "Boissons", en: "Drinks", de: "Getränke" },
    packs: { fr: "Packs", en: "Packs", de: "Pakete" },
    menus: { fr: "Menus", en: "Set menus", de: "Menüs" },
  };

  const FAMILY_SUBS = {
    pizzas: { fr: "Individuelles, 26 cm & pincées", en: "Individual, 26 cm & pinched", de: "Einzeln, 26 cm & Pizzataschen" },
    quiches: { fr: "Recettes individuelles", en: "Individual recipes", de: "Einzelportionen" },
    snacking: { fr: "Croques, bretzels, panwichs", en: "Toasties, pretzels, panwichs", de: "Toasts, Brezeln, Panwichs" },
    douceurs: { fr: "Donuts, brioches, cakes à partager", en: "Donuts, brioches, cakes to share", de: "Donuts, Brioches, Kuchen zum Teilen" },
    boissons: { fr: "Softs, jus, eaux", en: "Sodas, juices, water", de: "Softdrinks, Säfte, Wasser" },
    packs: { fr: "Sélections prêtes à partager", en: "Ready-to-share selections", de: "Fertige Auswahl zum Teilen" },
    menus: { fr: "Un plat, une boisson, un donut", en: "A dish, a drink, a donut", de: "Gericht, Getränk, Donut" },
  };

  // Libellés courts, utilisés pour composer le sous-titre d'une bande à partir
  // des catégories qui contiennent réellement des produits.
  const CATEGORY_SHORT = {
    pizzas: { fr: "individuelles", en: "individual", de: "einzeln" },
    "pizzas-26": { fr: "26 cm", en: "26 cm", de: "26 cm" },
    "pizza-pincees": { fr: "pincées", en: "pinched", de: "Pizzataschen" },
  };

  // ---- Catégories --------------------------------------------------------
  const CATEGORIES = {
    all: { fr: "Tout", en: "All", de: "Alle" },
    quiches: { fr: "Quiches", en: "Quiches", de: "Quiches" },
    snacking: { fr: "Snacking", en: "Snacking", de: "Snacks" },
    pizzas: { fr: "Pizzas individuelles", en: "Individual pizzas", de: "Einzelpizzas" },
    "pizzas-26": { fr: "Pizzas 26 cm", en: "26 cm pizzas", de: "Pizzen 26 cm" },
    "pizza-pincees": { fr: "Pizzas pincées", en: "Pinched pizzas", de: "Pizzataschen" },
    panwichs: { fr: "Panwichs", en: "Panwichs", de: "Panwichs" },
    douceurs: { fr: "Douceurs", en: "Sweets", de: "Süßes" },
    softs: { fr: "Softs", en: "Soft drinks", de: "Softdrinks" },
    eaux: { fr: "Eaux", en: "Water", de: "Wasser" },
    jus: { fr: "Jus premium", en: "Premium juices", de: "Premium-Säfte" },
    bieres: { fr: "Bières", en: "Beers", de: "Biere" },
    vins: { fr: "Vins", en: "Wines", de: "Weine" },
    bulles: { fr: "Bulles", en: "Sparkling", de: "Schaumweine" },
    pack: { fr: "Packs", en: "Packs", de: "Pakete" },
  };

  // ---- Allergènes --------------------------------------------------------
  const ALLERGENS = {
    Gluten: { fr: "Gluten", en: "Gluten", de: "Gluten" },
    "Œufs": { fr: "Œufs", en: "Eggs", de: "Eier" },
    Lait: { fr: "Lait", en: "Milk", de: "Milch" },
    "Fruits à coque": { fr: "Fruits à coque", en: "Nuts", de: "Schalenfrüchte" },
    Soja: { fr: "Soja", en: "Soy", de: "Soja" },
    "Sésame": { fr: "Sésame", en: "Sesame", de: "Sesam" },
    Moutarde: { fr: "Moutarde", en: "Mustard", de: "Senf" },
    "Céleri": { fr: "Céleri", en: "Celery", de: "Sellerie" },
    Sulfites: { fr: "Sulfites", en: "Sulphites", de: "Sulfite" },
    Poisson: { fr: "Poisson", en: "Fish", de: "Fisch" },
    Lupin: { fr: "Lupin", en: "Lupin", de: "Lupine" },
    Arachides: { fr: "Arachides", en: "Peanuts", de: "Erdnüsse" },
    Mollusques: { fr: "Mollusques", en: "Molluscs", de: "Weichtiere" },
  };

  // ---- Produits (FR = source dans script.js, ici EN + DE) ----------------
  const PRODUCT_I18N = {
    "quiche-lorraine": {
      en: {
        name: "Lorraine quiche",
        description: "145 g - generous and tasty individual quiche.",
        highlights: ["Gourmet recipe", "Ready to enjoy", "Quality ingredients"],
      },
      de: {
        name: "Lothringer Quiche",
        description: "145 g - großzügige und schmackhafte Einzelquiche.",
        highlights: ["Feinschmecker-Rezept", "Genussfertig", "Hochwertige Zutaten"],
      },
    },
    "quiche-saumon": {
      en: { name: "Salmon & broccoli quiche", description: "145 g - a complete, mild and tasty recipe." },
      de: { name: "Lachs-Brokkoli-Quiche", description: "145 g - ein vollständiges, mildes und schmackhaftes Rezept." },
    },
    "quiche-epinards": {
      en: { name: "Spinach & pine nut quiche", description: "145 g - vegetarian recipe with nutty notes." },
      de: { name: "Spinat-Pinienkern-Quiche", description: "145 g - vegetarisches Rezept mit nussigen Noten." },
    },
    "quiche-poulet": {
      en: { name: "Chicken quiche", description: "145 g - individual chicken quiche." },
      de: { name: "Hähnchen-Quiche", description: "145 g - Einzelquiche mit Hähnchen." },
    },
    "quiche-dinde-halal": {
      en: { name: "Halal turkey quiche", description: "145 g - individual halal turkey quiche." },
      de: { name: "Halal-Puten-Quiche", description: "145 g - Einzelquiche mit Halal-Pute." },
    },
    "quiche-poireaux": {
      en: { name: "Leek quiche", description: "145 g - vegetarian leek recipe." },
      de: { name: "Lauch-Quiche", description: "145 g - vegetarisches Lauch-Rezept." },
    },
    "quiche-mediterraneenne": {
      en: { name: "Mediterranean quiche", description: "145 g - vegetarian recipe with sunny flavours." },
      de: { name: "Mediterrane Quiche", description: "145 g - vegetarisches Rezept mit sonnigen Aromen." },
    },
    "quiche-3-fromages": {
      en: { name: "3-cheese quiche", description: "145 g - melting vegetarian cheese recipe." },
      de: { name: "3-Käse-Quiche", description: "145 g - schmelzendes vegetarisches Käse-Rezept." },
    },
    "quiche-chevre-tomate": {
      en: { name: "Goat cheese & tomato quiche", description: "145 g - vegetarian goat cheese and tomato recipe." },
      de: { name: "Ziegenkäse-Tomaten-Quiche", description: "145 g - vegetarisches Ziegenkäse-Tomaten-Rezept." },
    },
    croque: {
      en: { name: "Premium croque-monsieur", description: "190 g - vegetarian version, handy and tasty." },
      de: { name: "Premium Croque Monsieur", description: "190 g - vegetarische Variante, praktisch und lecker." },
    },
    "bretzel-nature": {
      en: { name: "Plain pretzel", description: "110 g - classic savoury snack." },
      de: { name: "Brezel natur", description: "110 g - klassischer herzhafter Snack." },
    },
    "bretzel-gratine-lard": {
      en: { name: "Pretzel gratin with bacon & emmental", description: "130 g - gratin with bacon and emmental." },
      de: { name: "Überbackene Brezel mit Speck & Emmentaler", description: "130 g - überbacken mit Speck und Emmentaler." },
    },
    "pizza-napolitaine": {
      en: { name: "Neapolitan pizza", description: "approx. 290 g - generous pizza ready to enjoy." },
      de: { name: "Pizza Napoletana", description: "ca. 290 g - großzügige Pizza, genussfertig." },
    },
    "pizza-jambon-fromage": {
      en: { name: "Ham & cheese pizza", description: "approx. 290 g - ham and cheese, simple and effective." },
      de: { name: "Schinken-Käse-Pizza", description: "ca. 290 g - Schinken und Käse, einfach und gut." },
    },
    "pizza-chevre": {
      en: { name: "Goat cheese & honey pizza", description: "approx. 290 g - vegetarian goat cheese and honey recipe." },
      de: { name: "Ziegenkäse-Honig-Pizza", description: "ca. 290 g - vegetarisches Ziegenkäse-Honig-Rezept." },
    },
    "pizza-poulet-curry": {
      en: { name: "Chicken curry pizza", description: "450 g - chicken curry." },
      de: { name: "Hähnchen-Curry-Pizza", description: "450 g - Hähnchen-Curry." },
    },
    "pizza-poulet": {
      en: { name: "Chicken pizza", description: "450 g - chicken pizza." },
      de: { name: "Hähnchen-Pizza", description: "450 g - Pizza mit Hähnchen." },
    },
    "pizza-4-fromages": {
      en: { name: "4-cheese pizza", description: "approx. 290 g - vegetarian cheese recipe." },
      de: { name: "4-Käse-Pizza", description: "ca. 290 g - vegetarisches Käse-Rezept." },
    },
    "pizza-pincee-margherita": {
      en: { name: "Pinched pizza margherita", description: "250 g - vegetarian pizza pocket." },
      de: { name: "Pizzatasche Margherita", description: "250 g - vegetarische Pizzatasche." },
    },
    "pizza-pincee-diavola": {
      en: { name: "Pinched pizza diavola", description: "250 g - salami pizza pocket." },
      de: { name: "Pizzatasche Diavola", description: "250 g - Pizzatasche mit Salami." },
    },
    "pizza-pincee-jambon": {
      en: { name: "Pinched pizza ham & cheese", description: "250 g - ham and cheese pizza pocket." },
      de: { name: "Pizzatasche Schinken-Käse", description: "250 g - Pizzatasche mit Schinken und Käse." },
    },
    "panwich-jambon-emmental": {
      en: { name: "Ham & emmental panwich", description: "220 g - hot ham and emmental panwich." },
      de: { name: "Panwich Schinken-Emmentaler", description: "220 g - warmer Panwich mit Schinken und Emmentaler." },
    },
    "panwich-mozzarella-pesto": {
      en: { name: "Mozzarella, tomato & pesto panwich", description: "220 g - vegetarian panwich with mozzarella, tomato and pesto." },
      de: { name: "Panwich Mozzarella-Tomate-Pesto", description: "220 g - vegetarischer Panwich mit Mozzarella, Tomate und Pesto." },
    },
    "panwich-jambon-fromage": {
      en: { name: "Ham, cheese & emmental panwich", description: "220 g - ham, cheese and emmental panwich." },
      de: { name: "Panwich Schinken-Käse-Emmentaler", description: "220 g - Panwich mit Schinken, Käse und Emmentaler." },
    },
    "donut-speculoos": {
      en: { name: "Speculoos donut", description: "90 g - individual treat." },
      de: { name: "Spekulatius-Donut", description: "90 g - einzelne Süßigkeit." },
    },
    "donut-lion": {
      en: { name: "Lion donut", description: "90 g - individual treat." },
      de: { name: "Lion-Donut", description: "90 g - einzelne Süßigkeit." },
    },
    "brioche-babka": {
      en: { name: "Babka brioche", description: "450 g - serves 4 to 5." },
      de: { name: "Babka-Brioche", description: "450 g - für 4 bis 5 Personen." },
    },
    "cake-marbre-rocher": {
      en: { name: "Rocher marble cake", description: "600 g - serves 6 to 8." },
      de: { name: "Rocher-Marmorkuchen", description: "600 g - für 6 bis 8 Personen." },
    },
    "carrot-cake": {
      en: { name: "Carrot cake", description: "500 g - serves 6 to 8." },
      de: { name: "Karottenkuchen", description: "500 g - für 6 bis 8 Personen." },
    },
    "cake-citron": {
      en: { name: "Lemon cake", description: "450 g - serves 4 to 5." },
      de: { name: "Zitronenkuchen", description: "450 g - für 4 bis 5 Personen." },
    },
    "cake-marbre": {
      en: { name: "Marble cake", description: "450 g - serves 6 to 8." },
      de: { name: "Marmorkuchen", description: "450 g - für 6 bis 8 Personen." },
    },
    "cake-pain-epices": {
      en: { name: "Gingerbread cake", description: "450 g - serves 6 to 8." },
      de: { name: "Lebkuchen", description: "450 g - für 6 bis 8 Personen." },
    },
    "kouglof-sucre": {
      en: { name: "Sweet kouglof", description: "400 g - serves 4 to 5." },
      de: { name: "Süßer Gugelhupf", description: "400 g - für 4 bis 5 Personen." },
    },
    evian: {
      en: { description: "Chilled drink, keep refrigerated." },
      de: { description: "Kaltes Getränk, gekühlt aufbewahren." },
    },
    "perrier-33": {
      en: { description: "Chilled sparkling water." },
      de: { description: "Kaltes Sprudelwasser." },
    },
    "san-pellegrino-50": {
      en: { description: "Chilled sparkling water." },
      de: { description: "Kaltes Sprudelwasser." },
    },
    coca: {
      en: { description: "A chilled classic to go with your order." },
      de: { description: "Ein kühler Klassiker zu Ihrer Bestellung." },
    },
    "coca-zero": {
      en: { description: "Sugar-free classic, served chilled." },
      de: { description: "Zuckerfreier Klassiker, kühl serviert." },
    },
    "ice-tea-peche": {
      en: { name: "Peach iced tea", description: "Peach iced tea served chilled." },
      de: { name: "Pfirsich-Eistee", description: "Pfirsich-Eistee, kühl serviert." },
    },
    "oasis-tropical": {
      en: { description: "Fruity orange-pineapple drink served chilled." },
      de: { description: "Fruchtiges Orange-Ananas-Getränk, kühl serviert." },
    },
    orangina: {
      en: { description: "Sparkling orange drink." },
      de: { description: "Spritziges Orangengetränk." },
    },
    "schweppes-agrumes": {
      en: { name: "Schweppes Citrus", description: "Sparkling citrus drink." },
      de: { name: "Schweppes Zitrus", description: "Spritziges Zitrusgetränk." },
    },
    "lemonaid-citron": {
      en: { name: "Lemonaid lemon organic", description: "Organic lemon lemonade, served chilled." },
      de: { name: "Lemonaid Zitrone bio", description: "Bio-Zitronenlimonade, kühl serviert." },
    },
    "lemonaid-passion": {
      en: { name: "Lemonaid passion fruit organic", description: "Organic passion fruit lemonade, served chilled." },
      de: { name: "Lemonaid Maracuja bio", description: "Bio-Maracuja-Limonade, kühl serviert." },
    },
    "lemonaid-ginger": {
      en: { name: "Lemonaid ginger organic", description: "Organic ginger lemonade, served chilled." },
      de: { name: "Lemonaid Ingwer bio", description: "Bio-Ingwerlimonade, kühl serviert." },
    },
    "jus-goyave-litchi": {
      en: { name: "Guava & lychee juice 25 cl", description: "Drink made from guava and lychee purées." },
      de: { name: "Guaven-Litschi-Saft 25 cl", description: "Getränk aus Guaven- und Litschipüree." },
    },
    "jus-pomme-kiwi": {
      en: { name: "Apple & kiwi juice 25 cl", description: "Apple and kiwi drink, 50% fruit." },
      de: { name: "Apfel-Kiwi-Saft 25 cl", description: "Apfel-Kiwi-Getränk, 50 % Fruchtanteil." },
    },
    "jus-ananas-gingembre": {
      en: { name: "Pineapple & ginger juice 25 cl", description: "Pineapple, apple, ginger and lime - 96% fruit." },
      de: { name: "Ananas-Ingwer-Saft 25 cl", description: "Ananas, Apfel, Ingwer und Limette - 96 % Fruchtanteil." },
    },
    desperados: {
      en: { description: "Lager - sold with food only." },
      de: { description: "Helles Bier - nur mit Speisen erhältlich." },
    },
    heineken: {
      en: { description: "Lager - sold with food only." },
      de: { description: "Helles Bier - nur mit Speisen erhältlich." },
    },
    corona: {
      en: { description: "Lager - sold with food only." },
      de: { description: "Helles Bier - nur mit Speisen erhältlich." },
    },
    "lorraine-peu-blond": {
      en: { description: "Local beer - sold with food only." },
      de: { description: "Lokales Bier - nur mit Speisen erhältlich." },
    },
    "lorraine-duchasse": {
      en: { description: "Local beer - sold with food only." },
      de: { description: "Lokales Bier - nur mit Speisen erhältlich." },
    },
    "saint-nicolas": {
      en: { description: "Local beer - sold with food only." },
      de: { description: "Lokales Bier - nur mit Speisen erhältlich." },
    },
    "loroyse-triple": {
      en: { description: "Local triple beer - sold with food only." },
      de: { description: "Lokales Triple-Bier - nur mit Speisen erhältlich." },
    },
    "noiraude-blanche": {
      en: { description: "Local wheat beer - sold with food only." },
      de: { description: "Lokales Weißbier - nur mit Speisen erhältlich." },
    },
    "riesling-alsace": {
      en: { description: "White wine - sold with food only." },
      de: { description: "Weißwein - nur mit Speisen erhältlich." },
    },
    chardonnay: {
      en: { description: "White wine - sold with food only." },
      de: { description: "Weißwein - nur mit Speisen erhältlich." },
    },
    "cotes-du-rhone": {
      en: { description: "Red wine - sold with food only." },
      de: { description: "Rotwein - nur mit Speisen erhältlich." },
    },
    "coteaux-aix-rose": {
      en: { name: "Coteaux d'Aix rosé", description: "Rosé wine - sold with food only." },
      de: { name: "Coteaux d'Aix Rosé", description: "Roséwein - nur mit Speisen erhältlich." },
    },
    "uby-3": {
      en: { description: "UBY white wine - sold with food only." },
      de: { description: "UBY Weißwein - nur mit Speisen erhältlich." },
    },
    prosecco: {
      en: { description: "Sparkling wine - sold with food only." },
      de: { description: "Schaumwein - nur mit Speisen erhältlich." },
    },
    "champagne-brut": {
      en: { description: "Brut champagne - sold with food only." },
      de: { description: "Brut-Champagner - nur mit Speisen erhältlich." },
    },
  };

  // ---- Moteur ------------------------------------------------------------
  function t(key, vars) {
    let str = UI[currentLang] && UI[currentLang][key];
    if (str === undefined) str = UI.en[key];
    if (str === undefined) str = UI.fr[key];
    if (str === undefined) return key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        str = str.split("{" + k + "}").join(String(vars[k]));
      });
    }
    return str;
  }

  function tList(key) {
    const value = (UI[currentLang] && UI[currentLang][key]) || UI.en[key] || UI.fr[key] || [];
    return Array.isArray(value) ? value.slice() : [];
  }

  function pEntry(product) {
    const map = product && PRODUCT_I18N[product.id];
    return (map && map[currentLang]) || null;
  }

  function pName(product) {
    const entry = pEntry(product);
    return (entry && entry.name) || (product && product.name) || "";
  }

  function pDesc(product) {
    const entry = pEntry(product);
    if (entry && entry.description !== undefined) return entry.description;
    return (product && product.description) || "";
  }

  function pHigh(product) {
    const entry = pEntry(product);
    if (entry && Array.isArray(entry.highlights) && entry.highlights.length) return entry.highlights.slice();
    if (product && Array.isArray(product.highlights) && product.highlights.length) return product.highlights.slice();
    return tList("highlights_default");
  }

  function tAllergen(frLabel) {
    const map = ALLERGENS[frLabel];
    return (map && map[currentLang]) || frLabel;
  }

  function tCategory(key) {
    const map = CATEGORIES[key];
    return (map && map[currentLang]) || key;
  }

  function tFamily(key) {
    const map = FAMILY_LABELS[key];
    return (map && map[currentLang]) || key;
  }

  function tFamilySub(key) {
    const map = FAMILY_SUBS[key];
    return (map && map[currentLang]) || "";
  }

  function tCategoryShort(key) {
    const map = CATEGORY_SHORT[key];
    return (map && map[currentLang]) || tCategory(key);
  }

  function locale() {
    return LOCALES[currentLang] || "fr-FR";
  }

  function updateSwitcher() {
    const buttons = document.querySelectorAll("[data-lang-set]");
    buttons.forEach((btn) => {
      const isActive = btn.dataset.langSet === currentLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function applyStaticI18n() {
    document.documentElement.lang = currentLang;
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPh));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-cat]").forEach((el) => {
      el.textContent = tCategory(el.dataset.i18nCat);
    });
    document.querySelectorAll("[data-i18n-allergen]").forEach((el) => {
      el.textContent = tAllergen(el.dataset.i18nAllergen);
    });
    updateSwitcher();
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* ignore */
    }
    applyStaticI18n();
    if (typeof window.onI18nChange === "function") window.onI18nChange();
  }

  function initSwitcher() {
    document.querySelectorAll("[data-lang-set]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.langSet));
    });
  }

  // Exposition globale (utilisée par script.js)
  window.t = t;
  window.tList = tList;
  window.pName = pName;
  window.pDesc = pDesc;
  window.pHigh = pHigh;
  window.tAllergen = tAllergen;
  window.tCategory = tCategory;
  window.tFamily = tFamily;
  window.tFamilySub = tFamilySub;
  window.tCategoryShort = tCategoryShort;
  window.i18nLocale = locale;
  window.getLang = function () {
    return currentLang;
  };
  window.setLang = setLang;
  window.applyStaticI18n = applyStaticI18n;
  window.registerPackI18n = function (id, en, de) {
    PRODUCT_I18N[id] = { en: en || {}, de: de || {} };
  };

  document.documentElement.lang = currentLang;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      applyStaticI18n();
      initSwitcher();
    });
  } else {
    applyStaticI18n();
    initSwitcher();
  }
})();
