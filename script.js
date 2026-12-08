const PRODUCT_IMAGE_VERSION = "photos-2";

// Les photos d'origine pèsent 22 Mo à elles seules : sur un téléphone en 4G la
// page mettait une vingtaine de secondes à s'afficher. On sert donc des copies
// WebP redimensionnées (webp/sm pour les vignettes, webp/lg pour la fiche
// agrandie), en gardant les fichiers d'origine comme repli.
const SUPPORTS_WEBP = (() => {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    return canvas.toDataURL("image/webp").startsWith("data:image/webp");
  } catch (error) {
    return false;
  }
})();

// Photos arrivees apres la generation des copies WebP, et pour lesquelles on
// n'a pas d'encodeur sur place : demander leur variante produit un 404 a chaque
// chargement de page (mesure du 15 octobre : panwich-jambon, quatre fois par
// visite). On sert directement le fichier d'origine.
// A retirer de cette liste des que les WebP correspondantes existent.
const SANS_WEBP = ["assets/panwich-jambon", "assets/pizza-chevre"];

function webpVariant(path, size) {
  if (!SUPPORTS_WEBP || !path) return path;
  const [file, query] = path.split("?");
  const match = file.match(/^(assets|products)\/(.+)\.(?:jpe?g|png)$/i);
  if (!match) return path;
  if (SANS_WEBP.indexOf(`${match[1]}/${match[2]}`) !== -1) return path;
  return `webp/${size}/${match[1]}/${match[2]}.webp${query ? `?${query}` : ""}`;
}

// ⚠️ Les prix sont vérifiés côté serveur contre la table Supabase
// catalog_products avant tout paiement. Un prix modifié ou un produit ajouté ici
// sans être reporté là-bas bloque la commande (message « prix mis à jour ») et
// déclenche une alerte Telegram.
const products = [
  {
    id: "quiche-lorraine",
    name: "Quiche lorraine",
    category: "quiches",
    description: "145 g - quiche individuelle généreuse et savoureuse.",
    price: 5.9,
    icon: "🥧",
    featured: true,
    images: ["assets/quiche-lorraine-1.png"],
    highlights: ["Recette gourmande", "Prête à savourer", "Ingrédients de qualité"],
    allergens: ["Gluten", "Œufs", "Lait"],
  },
  {
    id: "quiche-saumon",
    images: ["assets/quiche-saumon.jpeg?v=1"],
    name: "Quiche saumon & brocoli",
    category: "quiches",
    description: "145 g - une recette complète, douce et savoureuse.",
    price: 5.9,
    icon: "🥧",
    allergens: ["Gluten", "Œufs", "Lait", "Poisson"],
  },
  {
    id: "quiche-epinards",
    images: ["assets/quiche-epinards.jpeg?v=1"],
    name: "Quiche épinards, pignons de pin",
    category: "quiches",
    description: "145 g - recette végétarienne aux notes de fruits secs.",
    price: 5.9,
    icon: "🥧",
    allergens: ["Gluten", "Œufs", "Lait", "Fruits à coque"],
  },
  {
    id: "quiche-poulet",
    images: ["assets/quiche-poulet.jpeg?v=1"],
    name: "Quiche poulet",
    category: "quiches",
    description: "145 g - quiche individuelle au poulet.",
    price: 5.9,
    icon: "🥧",
    allergens: ["Gluten", "Œufs", "Lait"],
  },
  {
    id: "quiche-dinde-halal",
    images: ["assets/quiche-dinde-halal.jpeg?v=1"],
    name: "Quiche dinde halal",
    category: "quiches",
    description: "145 g - quiche individuelle à la dinde halal.",
    price: 5.9,
    icon: "🥧",
    allergens: ["Gluten", "Œufs", "Lait"],
  },
  {
    id: "quiche-poireaux",
    images: ["assets/quiche-poireaux.jpeg?v=1"],
    name: "Quiche poireaux",
    category: "quiches",
    description: "145 g - recette végétarienne aux poireaux.",
    price: 5.9,
    icon: "🥧",
    allergens: ["Gluten", "Œufs", "Lait"],
  },
  {
    id: "quiche-mediterraneenne",
    images: ["assets/quiche-mediterraneenne.jpeg?v=1"],
    name: "Quiche méditerranéenne",
    category: "quiches",
    description: "145 g - recette végétarienne aux saveurs du soleil.",
    price: 5.9,
    icon: "🥧",
    allergens: ["Gluten", "Œufs", "Lait"],
  },
  {
    id: "quiche-3-fromages",
    name: "Quiche 3 fromages",
    images: ["assets/quiche-3-fromages.jpeg"],
    category: "quiches",
    description: "145 g - recette végétarienne fondante aux fromages.",
    price: 5.9,
    icon: "🥧",
    allergens: ["Gluten", "Œufs", "Lait"],
  },
  {
    id: "quiche-chevre-tomate",
    images: ["assets/quiche-chevre-tomate.jpeg?v=1"],
    name: "Quiche chèvre tomate",
    category: "quiches",
    description: "145 g - recette végétarienne chèvre et tomate.",
    price: 5.9,
    icon: "🥧",
    allergens: ["Gluten", "Œufs", "Lait"],
  },
  {
    id: "quiche-tartiflette",
    images: ["assets/quiche-tartiflette.jpeg?v=1"],
    name: "Quiche tartiflette",
    category: "quiches",
    description: "145 g - pommes de terre, lardons et fromage fondant.",
    price: 5.9,
    icon: "🥧",
    allergens: ["Gluten", "Œufs", "Lait"],
  },
  {
    id: "croque",
    images: ["assets/croque.jpeg?v=1"],
    name: "Croque-monsieur premium",
    category: "snacking",
    description: "190 g - version végétarienne, pratique et gourmande.",
    price: 8.9,
    icon: "🥪",
    allergens: ["Gluten", "Œufs", "Lait"],
  },
  {
    id: "bretzel-nature",
    images: ["assets/bretzel-nature.jpeg?v=1"],
    name: "Bretzel nature",
    category: "snacking",
    description: "110 g - classique salé à grignoter.",
    price: 3.9,
    icon: "🥨",
    allergens: ["Gluten"],
  },
  {
    id: "bretzel-gratine-lard",
    images: ["assets/bretzel-gratine-lard.jpeg?v=1"],
    name: "Bretzel gratiné lard & emmental",
    category: "snacking",
    description: "130 g - gratiné au lard et emmental.",
    price: 5.9,
    icon: "🥨",
    allergens: ["Gluten", "Lait"],
  },
  {
    id: "pizza-napolitaine",
    images: ["assets/pizza-napolitaine.jpeg?v=1"],
    name: "Pizza napolitaine",
    category: "pizzas",
    description: "environ 290 g - pizza généreuse prête à savourer.",
    price: 8.9,
    icon: "🍕",
    allergens: ["Gluten", "Lait"],
  },
  {
    id: "pizza-jambon-fromage",
    name: "Pizza jambon fromage",
    images: ["assets/pizza-jambon-fromage.jpeg?v=1"],
    category: "pizzas",
    description: "environ 290 g - jambon fromage, simple et efficace.",
    price: 8.9,
    icon: "🍕",
    allergens: ["Gluten", "Lait"],
  },
{
    id: "pizza-chevre",
    images: ["assets/pizza-chevre.jpeg?v=1"],
    name: "Pizza chèvre miel",
    category: "pizzas",
    description: "environ 290 g - recette végétarienne chèvre et miel.",
    price: 8.9,
    icon: "🍕",
    allergens: ["Gluten", "Lait"],
  },
{
    id: "pizza-4-fromages",
    images: ["assets/pizza-4-fromages.jpeg?v=1"],
    name: "Pizza 4 fromages",
    category: "pizzas",
    description: "environ 290 g - recette végétarienne aux fromages.",
    price: 8.9,
    icon: "🍕",
    allergens: ["Gluten", "Lait"],
  },
  {
    id: "pizza-pincee-margherita",
    images: ["assets/pizza-pincee-margherita.jpeg?v=1"],
    name: "Pizza pincée margherita",
    category: "pizza-pincees",
    description: "250 g - sandwich pizza végétarien.",
    price: 7.9,
    icon: "🥙",
    allergens: ["Gluten", "Lait"],
  },
  {
    id: "pizza-pincee-diavola",
    name: "Pizza pincée diavola",
    images: ["assets/pizza-pincee-diavola.jpeg?v=1"],
    category: "pizza-pincees",
    description: "250 g - sandwich pizza au salami.",
    price: 7.9,
    icon: "🥙",
    allergens: ["Gluten", "Lait"],
  },
  {
    id: "pizza-pincee-jambon",
    images: ["assets/pizza-pincee-jambon.jpeg?v=1"],
    name: "Pizza pincée jambon fromage",
    category: "pizza-pincees",
    description: "250 g - sandwich pizza jambon fromage.",
    price: 7.9,
    icon: "🥙",
    allergens: ["Gluten", "Lait"],
  },
  {
    id: "panwich-jambon-emmental",
    images: ["assets/panwich-jambon.jpeg?v=1"],
    name: "Panwich jambon emmental",
    category: "panwichs",
    description: "220 g - panwich chaud jambon emmental.",
    price: 8.9,
    icon: "🥖",
    allergens: ["Gluten", "Lait"],
  },
  {
    id: "panwich-mozzarella-pesto",
    images: ["assets/panwich-mozzarella-pesto.jpeg?v=1"],
    name: "Panwich mozzarella tomate pesto",
    category: "panwichs",
    description: "220 g - panwich végétarien mozzarella, tomate et pesto.",
    price: 8.9,
    icon: "🥖",
    allergens: ["Gluten", "Lait", "Fruits à coque"],
  },
  {
    id: "panwich-jambon-fromage",
    images: ["assets/panwich-jambon.jpeg?v=1"],
    name: "Panwich jambon fromage emmental",
    category: "panwichs",
    description: "220 g - panwich jambon fromage emmental.",
    price: 8.9,
    icon: "🥖",
    allergens: ["Gluten", "Lait"],
  },
  {
    id: "donut-speculoos",
    images: ["assets/donut-speculoos.jpeg?v=1"],
    name: "Donut Spéculoos",
    category: "douceurs",
    description: "90 g - douceur individuelle.",
    price: 4.9,
    icon: "🍩",
    allergens: ["Gluten", "Œufs", "Lait", "Soja"],
  },
  {
    id: "donut-lion",
    images: ["assets/donut-lion.jpeg?v=1"],
    name: "Donut Lion",
    category: "douceurs",
    description: "90 g - douceur individuelle.",
    price: 4.9,
    icon: "🍩",
    allergens: ["Gluten", "Œufs", "Lait", "Soja"],
  },
  {
    id: "brioche-babka",
    name: "Brioche Babka",
    images: ["assets/brioche-babka.jpeg?v=3"],
    category: "douceurs",
    description: "450 g - pour 4 à 5 personnes.",
    price: 14.9,
    icon: "🍞",
    allergens: ["Gluten", "Œufs", "Lait", "Fruits à coque"],
  },
  {
    id: "cake-marbre-rocher",
    images: ["assets/cake-marbre-rocher.jpeg?v=1"],
    name: "Cake marbré rocher",
    category: "douceurs",
    description: "600 g - pour 6 à 8 personnes.",
    price: 24.9,
    icon: "🍰",
    allergens: ["Gluten", "Œufs", "Lait", "Fruits à coque"],
  },
  {
    id: "carrot-cake",
    images: ["assets/carrot-cake.jpeg?v=1"],
    name: "Carrot cake",
    category: "douceurs",
    description: "500 g - pour 6 à 8 personnes.",
    price: 19.9,
    icon: "🍰",
    allergens: ["Gluten", "Œufs", "Lait", "Fruits à coque"],
  },
  {
    id: "cake-citron",
    images: ["assets/cake-citron.jpeg?v=1"],
    name: "Cake citron",
    category: "douceurs",
    description: "450 g - pour 4 à 5 personnes.",
    price: 18.9,
    icon: "🍰",
    allergens: ["Gluten", "Œufs", "Lait"],
  },
  {
    id: "cake-marbre",
    images: ["assets/cake-marbre.jpeg?v=1"],
    name: "Cake marbré",
    category: "douceurs",
    description: "450 g - pour 6 à 8 personnes.",
    price: 17.9,
    icon: "🍰",
    allergens: ["Gluten", "Œufs", "Lait"],
  },
  {
    id: "cake-pain-epices",
    images: ["assets/cake-pain-epices.jpeg?v=1"],
    name: "Cake pain d'épices",
    category: "douceurs",
    description: "450 g - pour 6 à 8 personnes.",
    price: 17.9,
    icon: "🍰",
    allergens: ["Gluten", "Œufs", "Lait"],
  },
  {
    id: "kouglof-sucre",
    images: ["assets/kouglof-sucre.jpeg?v=1"],
    name: "Kouglof sucré",
    category: "douceurs",
    description: "400 g - pour 4 à 5 personnes.",
    price: 14.9,
    icon: "🥮",
    allergens: ["Gluten", "Œufs", "Lait", "Fruits à coque"],
  },
  {
    id: "evian",
    name: "Evian 50 cl",
    category: "eaux",
    description: "Boisson fraîche à conserver au réfrigérateur.",
    price: 2.5,
    icon: "💧",
    images: ["products/evian.jpeg"],
  },
  {
    id: "perrier-33",
    name: "Perrier 33 cl",
    category: "eaux",
    description: "Eau pétillante fraîche.",
    price: 3.5,
    icon: "💧",
    images: ["products/perrier-33.jpeg"],
  },
  {
    id: "san-pellegrino-50",
    name: "San Pellegrino 50 cl",
    category: "eaux",
    description: "Eau pétillante fraîche.",
    price: 3.9,
    icon: "💧",
    images: ["products/san-pellegrino-50.jpeg"],
  },
  {
    id: "coca",
    name: "Coca-Cola 33 cl",
    category: "softs",
    description: "Classique frais pour accompagner votre commande.",
    price: 3.5,
    icon: "🥤",
    images: ["products/coca.jpeg"],
  },
  {
    id: "coca-zero",
    name: "Coca-Cola Zero 33 cl",
    category: "softs",
    description: "Classique sans sucres, servi frais.",
    price: 3.5,
    icon: "🥤",
    images: ["products/coca-zero.jpeg"],
  },
  {
    id: "ice-tea-peche",
    name: "Ice Tea pêche",
    category: "softs",
    description: "Thé glacé pêche servi frais.",
    price: 3.5,
    icon: "🥤",
    images: ["products/ice-tea-peche.jpeg"],
  },
  {
    id: "oasis-tropical",
    name: "Tropico",
    category: "softs",
    description: "Boisson fruitée orange-ananas servie fraîche.",
    price: 3.5,
    icon: "🥤",
    images: ["products/oasis-tropical.jpeg"],
  },
  {
    id: "orangina",
    name: "Orangina",
    category: "softs",
    description: "Boisson pétillante à l'orange.",
    price: 3.9,
    icon: "🥤",
    images: ["products/orangina.jpeg"],
  },
  {
    id: "schweppes-agrumes",
    name: "Schweppes Agrumes",
    category: "softs",
    description: "Boisson pétillante aux agrumes.",
    price: 3.9,
    icon: "🥤",
    images: ["products/schweppes-agrumes.jpeg"],
  },
  {
    id: "lemonaid-citron",
    name: "Lemonaid citron bio",
    category: "softs",
    description: "Limonade bio au citron, servie fraîche.",
    price: 5.9,
    icon: "🥤",
    images: ["products/lemonaid-citron.jpeg"],
  },
  {
    id: "lemonaid-passion",
    name: "Lemonaid passion bio",
    category: "softs",
    description: "Limonade bio passion, servie fraîche.",
    price: 5.9,
    icon: "🥤",
    images: ["products/lemonaid-passion.jpeg"],
  },
  {
    id: "lemonaid-ginger",
    name: "Lemonaid ginger bio",
    category: "softs",
    description: "Limonade bio ginger, servie fraîche.",
    price: 5.9,
    icon: "🥤",
    images: ["products/lemonaid-ginger.jpeg"],
  },
  {
    id: "jus-goyave-litchi",
    name: "Jus goyave - litchi 25 cl",
    category: "jus",
    description: "Boisson à base de purées de goyave et de litchi.",
    price: 3.9,
    icon: "🧃",
    images: ["products/jus-goyave-litchi.jpeg"],
  },
  {
    id: "jus-pomme-kiwi",
    name: "Jus pomme - kiwi 25 cl",
    category: "jus",
    description: "Boisson pomme et kiwi, 50 % de fruits.",
    price: 3.9,
    icon: "🧃",
    images: ["products/jus-pomme-kiwi.jpeg"],
  },
  {
    id: "jus-ananas-gingembre",
    name: "Jus ananas - gingembre 25 cl",
    category: "jus",
    description: "Ananas, pomme, gingembre et citron vert - 96 % de fruits.",
    price: 3.9,
    icon: "🧃",
    images: ["products/jus-ananas-gingembre.jpeg"],
  },
  {
    id: "desperados",
    name: "Desperados 33 cl",
    category: "bieres",
    description: "Bière blonde - vendue avec nourriture uniquement.",
    price: 5.9,
    icon: "🍺",
    images: ["products/desperados.jpeg"],
    alcohol: true,
  },
  {
    id: "heineken",
    name: "Heineken 33 cl",
    category: "bieres",
    description: "Bière blonde, vendue avec nourriture uniquement.",
    price: 4.9,
    icon: "🍺",
    images: ["products/heineken.jpeg"],
    alcohol: true,
  },
  {
    id: "corona",
    name: "Corona 33 cl",
    category: "bieres",
    description: "Bière blonde - vendue avec nourriture uniquement.",
    price: 5.9,
    icon: "🍺",
    images: ["products/corona.jpeg"],
    alcohol: true,
  },
  {
    id: "lorraine-peu-blond",
    name: "Lorraine Peu Blond",
    category: "bieres",
    description: "Bière locale - vendue avec nourriture uniquement.",
    price: 5.9,
    icon: "🍺",
    images: ["products/lorraine-peu-blond.jpeg"],
    alcohol: true,
  },
  {
    id: "lorraine-duchasse",
    name: "Lorraine Duchasse",
    category: "bieres",
    description: "Bière locale - vendue avec nourriture uniquement.",
    price: 6.9,
    icon: "🍺",
    images: ["products/lorraine-duchasse.jpeg"],
    alcohol: true,
  },
  {
    id: "saint-nicolas",
    name: "Saint Nicolas",
    category: "bieres",
    description: "Bière locale - vendue avec nourriture uniquement.",
    price: 7.5,
    icon: "🍺",
    images: ["products/saint-nicolas.jpeg"],
    alcohol: true,
  },
  {
    id: "loroyse-triple",
    name: "Loroyse Triple",
    category: "bieres",
    description: "Bière locale triple - vendue avec nourriture uniquement.",
    price: 7.5,
    icon: "🍺",
    images: ["products/loroyse-triple.jpeg"],
    alcohol: true,
  },
  {
    id: "noiraude-blanche",
    name: "Noiraude Blanche",
    category: "bieres",
    description: "Bière blanche locale - vendue avec nourriture uniquement.",
    price: 7.9,
    icon: "🍺",
    images: ["products/noiraude-blanche.jpeg"],
    alcohol: true,
  },
  {
    id: "riesling-alsace",
    name: "Riesling",
    category: "vins",
    description: "Vin blanc - vendu avec nourriture uniquement.",
    price: 6.9,
    icon: "🍷",
    images: ["products/riesling-alsace.jpeg"],
    alcohol: true,
  },
  {
    id: "chardonnay",
    name: "Chardonnay Pierres",
    category: "vins",
    description: "Vin blanc - vendu avec nourriture uniquement.",
    price: 19.9,
    icon: "🍷",
    images: ["products/chardonnay.jpeg"],
    alcohol: true,
  },
  {
    id: "cotes-du-rhone",
    name: "Côtes-du-Rhône",
    category: "vins",
    description: "Vin rouge - vendu avec nourriture uniquement.",
    price: 19.9,
    icon: "🍷",
    images: ["products/cotes-du-rhone.jpeg"],
    alcohol: true,
  },
  {
    id: "coteaux-aix-rose",
    name: "Rosé Coteaux d'Aix",
    category: "vins",
    description: "Vin rosé - vendu avec nourriture uniquement.",
    price: 17.9,
    icon: "🍷",
    images: ["products/coteaux-aix-rose.jpeg"],
    alcohol: true,
  },
  {
    id: "uby-3",
    name: "UBY n°3",
    category: "vins",
    description: "Vin blanc UBY - vendu avec nourriture uniquement.",
    price: 19.9,
    icon: "🍷",
    images: ["products/uby-3.jpeg"],
    alcohol: true,
  },
  {
    id: "prosecco",
    name: "Prosecco",
    category: "bulles",
    description: "Bulles - vendues avec nourriture uniquement.",
    price: 18.9,
    icon: "🍾",
    images: ["products/prosecco.jpeg"],
    alcohol: true,
  },
  {
    id: "champagne-brut",
    name: "Champagne Veuve Pelletier",
    category: "bulles",
    description: "Champagne brut - vendu avec nourriture uniquement.",
    price: 39.9,
    icon: "🍾",
    images: ["products/champagne-brut.jpeg"],
    alcohol: true,
  },
];

const ALCOHOL_SALES_ENABLED = true;
const FIRST_DELIVERY_DATE = "2026-05-31";
const MIN_DELIVERY_LEAD_MINUTES = 30;
const WHATSAPP_ORDER_NUMBER = "33675748449";
const grid = document.querySelector("[data-product-grid]");
const tabs = document.querySelectorAll("[data-filter]");
const cartPanel = document.querySelector("[data-cart-panel]");
const cartItems = document.querySelector("[data-cart-items]");
const cartCount = document.querySelector("[data-cart-count]");
const cartTotal = document.querySelector("[data-cart-total]");
const cartMessage = document.querySelector("[data-cart-message]");
const checkoutForm = document.querySelector("[data-checkout-form]");
// Le surlignage rouge disparait des que le client corrige le champ.
checkoutForm?.addEventListener("input", (event) => {
  event.target.classList?.remove("field-error");
  // Le message rouge sous le bouton, lui, ne partait jamais : « il manque votre
  // prenom, votre telephone ou votre adresse » restait affiche alors que le
  // client venait de tout remplir. Il croyait donc etre encore bloque.
  if (cartMessage && cartMessage.textContent) cartMessage.textContent = "";
});
const deliveryDateInput = checkoutForm.querySelector('input[name="date"]');
const deliverySlotInput = checkoutForm.querySelector('input[name="slot"]');
const deliveryWhenRadios = checkoutForm.querySelectorAll('input[name="deliveryWhen"]');
const scheduleFields = checkoutForm.querySelector("[data-schedule-fields]");
const asapNote = document.querySelector("[data-asap-note]");
const deliveryHint = document.querySelector("[data-delivery-hint]");
const alcoholConfirm = document.querySelector("[data-alcohol-confirm]");
const reheatNote = document.querySelector("[data-reheat-note]");
const checkoutOptions = document.querySelector("[data-checkout-options]");
const checkoutOptionsToggle = document.querySelector("[data-checkout-options-toggle]");
const checkoutOptionsRecap = document.querySelector("[data-checkout-options-recap]");
const productModal = document.querySelector("[data-product-modal]");
const productModalContent = document.querySelector("[data-product-modal-content]");
const scrim = document.querySelector(".scrim");
const cartToast = document.querySelector("[data-cart-toast]");
const checkoutButton = document.querySelector("[data-checkout]");
const upsellModal = document.querySelector("[data-upsell-modal]");
const upsellList = document.querySelector("[data-upsell-list]");
const promoInput = document.querySelector("[data-promo-input]");
const promoApplyButton = document.querySelector("[data-promo-apply]");
const promoMessage = document.querySelector("[data-promo-message]");
const cartDiscountRow = document.querySelector("[data-cart-discount-row]");
const cartDiscountAmount = document.querySelector("[data-cart-discount]");
const promoTag = document.querySelector("[data-promo-tag]");
const promoBanner = document.querySelector("[data-promo-banner]");
const geoLocateButton = document.querySelector("[data-geo-locate]");
const geoMessage = document.querySelector("[data-geo-message]");
const addressInput = checkoutForm.querySelector('input[name="address"]');
const phoneInput = checkoutForm.querySelector('input[name="phone"]');
const cart = new Map();
const featuredState = {
  quantity: 1,
  activeImage: "assets/quiche-lorraine-1.png",
  productId: null,
};
let checkoutFormVisible = false;
let activePromos = [];

// Vente incitative : au 1er clic sur "Finaliser", on propose des douceurs si
// le panier n'en contient pas déjà. Affiché une seule fois par panier.
const UPSELL_CATEGORY = "douceurs";
const UPSELL_MAX = 4;
let upsellShown = false;
// Produits configurés en back-office. Vide = repli auto sur la catégorie douceurs.
let upsellConfig = [];

function getPromoForProduct(productId) {
  return activePromos.find((p) => p.product_id === productId) || null;
}

function getEffectivePrice(product) {
  const promo = getPromoForProduct(product.id);
  return promo ? Number(promo.promo_price) : product.price;
}

function renderPromoPrice(product) {
  const promo = getPromoForProduct(product.id);
  if (!promo) return `<span class="price">${formatPrice(product.price)}</span>`;
  return `
    <span class="price is-promo">${formatPrice(Number(promo.promo_price))}</span>
    <span class="price-was" title="${t("price_was")}">${formatPrice(product.price)}</span>`;
}

const formatPrice = (price) =>
  new Intl.NumberFormat(typeof i18nLocale === "function" ? i18nLocale() : "fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(price);

function formatDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const pad2 = (value) => String(value).padStart(2, "0");

// Livraison 24h/24 : le 1er créneau possible = maintenant + MIN_DELIVERY_LEAD_MINUTES.
// Secondes remises a zero : le champ "heure" du formulaire ne connait que les
// minutes. Sans cette remise a zero, un creneau saisi a HH:MM tombait toujours
// quelques secondes AVANT la limite HH:MM:SS et se faisait refuser alors qu'il
// etait valide.
function earliestDeliveryDate() {
  const earliest = new Date(Date.now() + MIN_DELIVERY_LEAD_MINUTES * 60000);
  earliest.setSeconds(0, 0);
  return earliest;
}

// Creneau PROPOSE par defaut : le 1er creneau possible arrondi au quart d'heure
// superieur. Propose a la minute pres, il etait refuse des que le client mettait
// plus de quelques secondes a remplir ses coordonnees. Mesure le 28 novembre a
// 19h21 : le site proposait 19h50 et refusait tout avant 19h51'43" — autrement
// dit il refusait sa propre proposition, a chaque fois, sans jamais en offrir
// une autre. Un client a telephone, bloque. Le quart d'heure laisse le temps de
// remplir le formulaire.
function suggestedDeliveryDate() {
  const suggestion = earliestDeliveryDate();
  const reste = suggestion.getMinutes() % 15;
  if (reste) suggestion.setMinutes(suggestion.getMinutes() + (15 - reste), 0, 0);
  return suggestion;
}

// Livraison planifiée : le client saisit librement son heure (aucun blocage de
// frappe). Le jour ne peut simplement pas être dans le passé.
function initScheduleDefaults() {
  const earliestDay = formatDateInput(earliestDeliveryDate());
  const floorDate = earliestDay > FIRST_DELIVERY_DATE ? earliestDay : FIRST_DELIVERY_DATE;

  deliveryDateInput.min = floorDate;

  // Le jour vient de la suggestion, pas du 1er creneau possible : arrondir au
  // quart d'heure peut faire passer minuit (23h55 -> 00h00 le lendemain).
  const suggestion = suggestedDeliveryDate();
  const suggestionDay = formatDateInput(suggestion);
  const defaultDate = suggestionDay > floorDate ? suggestionDay : floorDate;

  if (!deliveryDateInput.value || deliveryDateInput.value < floorDate) {
    deliveryDateInput.value = defaultDate;
  }
  // Valeur par défaut = créneau proposé, mais l'heure reste librement modifiable.
  if (!deliverySlotInput.value) {
    deliverySlotInput.value = `${pad2(suggestion.getHours())}:${pad2(suggestion.getMinutes())}`;
  }
  deliverySlotInput.removeAttribute("min");
}

// Le bouton de validation est colle en bas de l'ecran, le bloc « Planifier »
// est plus haut et replie : un refus portant sur le creneau passait donc
// totalement inapercu sur telephone. On surligne et on amene a l'ecran.
function scrollToScheduleFields() {
  [deliveryDateInput, deliverySlotInput].forEach((input) => {
    if (input) input.classList.add("field-error");
  });
  if (deliverySlotInput) {
    deliverySlotInput.scrollIntoView({ block: "center", behavior: "smooth" });
  }
}

// Si l'heure saisie est déjà passée pour le jour choisi (ex : 1h du matin alors
// qu'il est 23h), on avance automatiquement le jour au lendemain.
function rollDateForPastTime() {
  const day = deliveryDateInput.value;
  const time = deliverySlotInput.value;
  if (!day || !time) return;
  const dt = new Date(`${day}T${time}`);
  if (Number.isNaN(dt.getTime())) return;
  if (dt.getTime() <= Date.now()) {
    const next = new Date(dt.getTime() + 24 * 60 * 60 * 1000);
    deliveryDateInput.value = formatDateInput(next);
  }
}

// Le jour ne peut jamais repasser sous le 1er jour livrable.
function clampScheduleDate() {
  if (deliveryDateInput.value && deliveryDateInput.value < deliveryDateInput.min) {
    deliveryDateInput.value = deliveryDateInput.min;
  }
}

// Bascule l'affichage du bloc "Planifier" (jour + créneau) selon la tuile.
function updateDeliveryWhen() {
  const scheduled =
    checkoutForm.querySelector('input[name="deliveryWhen"]:checked')?.value === "scheduled";
  scheduleFields.classList.toggle("hidden", !scheduled);
  if (asapNote) asapNote.classList.toggle("hidden", scheduled);
  if (scheduled) initScheduleDefaults();
}

// Libellés courts des trois choix, pour la ligne récap quand ils sont repliés.
const OPTION_RECAP_KEYS = {
  asap: "opt_asap",
  scheduled: "opt_scheduled",
  hot: "opt_hot",
  cold: "opt_cold",
  card: "opt_card",
  cash: "opt_cash",
};

// « 🚀 Au plus vite · 🔥 Chaude » : le client voit ses choix sans avoir à
// déplier des blocs déjà pré-répondus.
// Le PAIEMENT ne figure plus dans ce résumé : il est désormais affiché en
// clair sous le bloc replié. L'y laisser l'aurait montré deux fois — et c'est
// justement parce qu'il n'apparaissait QUE dans cette ligne, derrière le mot
// « Modifier », que personne ne trouvait le paiement en espèces.
function updateCheckoutOptionsRecap() {
  const parts = ["deliveryWhen", "deliveryTemp"].map((name) => {
    const checked = checkoutForm.querySelector(`input[name="${name}"]:checked`);
    if (!checked) return "";
    const icon = checked.closest(".pay-option")?.querySelector(".pay-icon")?.textContent || "";
    return `${icon} ${t(OPTION_RECAP_KEYS[checked.value])}`.trim();
  });
  checkoutOptionsRecap.textContent = parts.filter(Boolean).join(" · ");
}

// Déplié aussi par le code quand une erreur vise un champ replié (créneau
// manquant) : sinon le client lit un message sans voir le champ concerné.
function setCheckoutOptionsOpen(open) {
  checkoutOptions.classList.toggle("hidden", !open);
  checkoutOptionsToggle.setAttribute("aria-expanded", String(open));
}

function setupDeliveryDateInput() {
  deliveryHint.textContent = t("delivery_hint_base");
  deliverySlotInput.addEventListener("change", rollDateForPastTime);
  deliveryDateInput.addEventListener("change", () => {
    clampScheduleDate();
    rollDateForPastTime();
  });
  deliveryWhenRadios.forEach((radio) => radio.addEventListener("change", updateDeliveryWhen));
  updateDeliveryWhen();

  // Le message "produits livrés froids, à réchauffer" ne concerne que la
  // livraison froide : on l'affiche uniquement quand ce mode est sélectionné.
  const updateReheatNote = () => {
    const selected = checkoutForm.querySelector('input[name="deliveryTemp"]:checked');
    reheatNote.classList.toggle("hidden", !selected || selected.value !== "cold");
  };
  checkoutForm
    .querySelectorAll('input[name="deliveryTemp"]')
    .forEach((radio) => radio.addEventListener("change", updateReheatNote));

  checkoutOptionsToggle.addEventListener("click", () => {
    setCheckoutOptionsOpen(checkoutOptions.classList.contains("hidden"));
  });
  checkoutForm
    .querySelectorAll('input[name="deliveryWhen"], input[name="deliveryTemp"], input[name="payment"]')
    .forEach((radio) => radio.addEventListener("change", updateCheckoutOptionsRecap));
  updateCheckoutOptionsRecap();
}

// Fermetures de livraison : créneaux où le client ne peut pas se faire livrer
// (ex : pas de livreur ce soir). Chargées depuis Supabase au boot, re-vérifiées
// à la commande. Chaque entrée : { startsAt:Date, endsAt:Date, reason:string }.
let deliveryClosures = [];

function formatClosureLabel(closure) {
  const dayOpts = { weekday: "long", day: "numeric", month: "long" };
  const loc = typeof i18nLocale === "function" ? i18nLocale() : "fr-FR";
  const hm = (d) => (d.getMinutes() ? `${pad2(d.getHours())}h${pad2(d.getMinutes())}` : `${pad2(d.getHours())}h`);
  const day1 = closure.startsAt.toLocaleDateString(loc, dayOpts);
  if (closure.startsAt.toDateString() === closure.endsAt.toDateString()) {
    return t("closure_same_day", { day: day1, from: hm(closure.startsAt), to: hm(closure.endsAt) });
  }
  const day2 = closure.endsAt.toLocaleDateString(loc, dayOpts);
  return t("closure_range", { day1, from: hm(closure.startsAt), day2, to: hm(closure.endsAt) });
}

function closureForDate(deliveryAt) {
  return deliveryClosures.find((closure) => deliveryAt >= closure.startsAt && deliveryAt < closure.endsAt) || null;
}

function renderDeliveryClosuresHint() {
  if (!deliveryHint) return;
  const base = t("delivery_hint_base");
  if (!deliveryClosures.length) {
    deliveryHint.textContent = base;
    return;
  }
  const list = deliveryClosures.slice(0, 4).map(formatClosureLabel).join(" · ");
  deliveryHint.innerHTML = `${base}<br><span class="delivery-closed-note">${t("delivery_closed_prefix", { list })}</span>`;
}

async function loadDeliveryClosures() {
  try {
    const rows = await listClosures();
    deliveryClosures = (Array.isArray(rows) ? rows : [])
      .map((closure) => ({
        startsAt: new Date(closure.starts_at),
        endsAt: new Date(closure.ends_at),
        reason: closure.reason || "",
      }))
      .filter((closure) => !Number.isNaN(closure.startsAt.getTime()) && !Number.isNaN(closure.endsAt.getTime()));
    renderDeliveryClosuresHint();
  } catch (error) {
    console.warn(error);
  }
}

function isAlcoholLocked(product) {
  return Boolean(product.alcohol) && !ALCOHOL_SALES_ENABLED;
}

function isPurchasable(product) {
  return getProductStock(product.id) > 0 && !isAlcoholLocked(product);
}

function renderPromoSection() {
  const promoProducts = products.filter((p) => getPromoForProduct(p.id) && getProductStock(p.id) > 0);
  if (!promoProducts.length) return "";
  const cards = promoProducts.map((product) =>
    product.scalable ? renderScalablePackCard(product) : `
      <article class="product-card" data-product-card="${product.id}">
        <div class="promo-ribbon product-ribbon"><span>${getPromoForProduct(product.id).label || t("badge_promo")}</span></div>
        ${renderProductCardImage(product)}
        <div class="product-body">
          <h3>${pName(product)}</h3>
          <p>${pDesc(product)}</p>
          ${renderStockBadge(product)}
          ${renderAllergens(product)}
          <div class="product-meta">
            ${renderPromoPrice(product)}
            ${renderProductCardControl(product)}
          </div>
        </div>
      </article>`
  ).join("");
  return `
    <div class="promo-section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">${t("promo_eyebrow")}</p>
          <h2>${t("promo_title")}</h2>
        </div>
      </div>
      <div class="product-grid">${cards}</div>
    </div>`;
}

function renderProducts(filter = "all") {
  // Dans une famille, « Tout » veut dire « tout ce que contient cette
  // famille », et les anciennes catégories reviennent en intertitres. C'est là
  // que le regroupement se paie : rien n'est perdu, tout est rangé.
  if (currentFamily && filter === "all") {
    const cats = familyCategories(currentFamily);
    grid.innerHTML = cats
      .map((cat) => {
        const liste = products.filter((product) => product.category === cat);
        if (!liste.length) return "";
        const titre = cats.length > 1 ? `<h3 class="family-section-title">${tCategory(cat)}</h3>` : "";
        return titre + liste.map(renderCatalogueCard).join("");
      })
      .join("");
    return;
  }

  // Sur la vue « Tout », les produits en promo (en stock) sont déjà mis en avant
  // dans « Offres du moment » → on les retire du catalogue principal pour éviter
  // le doublon. Ils réapparaissent normalement quand on filtre par catégorie.
  const visibleProducts =
    filter === "all"
      ? products.filter((product) => !(getPromoForProduct(product.id) && getProductStock(product.id) > 0))
      : products.filter((product) => product.category === filter);

  grid.innerHTML = `
    ${filter === "all" ? renderPromoSection() : ""}
    ${visibleProducts.map(renderCatalogueCard).join("")}
  `;
}

// Une seule définition de la carte : la vue « famille » et la vue « catégorie »
// affichaient sinon deux cartes légèrement différentes, et toute correction
// devait être faite deux fois.
function renderCatalogueCard(product) {
  if (product.scalable) return renderScalablePackCard(product);
  const soldOut = getProductStock(product.id) <= 0;
  const promo = getPromoForProduct(product.id);
  return `
    <article class="product-card ${soldOut ? "is-sold-out" : ""}" data-product-card="${product.id}">
      ${soldOut ? `<div class="sold-out-ribbon product-ribbon"><span>${t("ribbon_soldout")}</span></div>` : ""}
      ${promo ? `<div class="promo-ribbon product-ribbon"><span>${promo.label || t("badge_promo")}</span></div>` : ""}
      ${renderProductCardImage(product)}
      <div class="product-body">
        <h3>${pName(product)}</h3>
        <p>${pDesc(product)}</p>
        ${renderStockBadge(product)}
        ${renderAllergens(product)}
        <div class="product-meta">
          ${renderPromoPrice(product)}
          ${renderProductCardControl(product)}
        </div>
      </div>
    </article>
  `;
}

// Packs adaptables au nombre de personnes : le client choisit 1..10 personnes,
// le contenu et le prix sont multipliés. La dispo (getProductStock) = nombre max
// de personnes assemblable (calculé par list_packs). État UI : packPersons[id].
const packPersons = {};

function packComponentName(productId) {
  const found = products.find((item) => item.id === productId);
  return found ? found.name : productId;
}

function clampPackPersons(product, value) {
  const stockMax = getProductStock(product.id);
  const max = Math.max(0, Math.min(10, stockMax));
  if (max <= 0) return 0;
  return Math.min(max, Math.max(1, Math.round(value) || 1));
}

function getPackPersons(product) {
  const stored = packPersons[product.id];
  const base = stored !== undefined ? stored : product.defaultPersons || 2;
  const persons = clampPackPersons(product, base);
  packPersons[product.id] = persons;
  return persons;
}

function renderScalablePackCard(product) {
  const stockMax = getProductStock(product.id);
  const soldOut = stockMax <= 0;
  const persons = getPackPersons(product);
  const total = product.price * Math.max(1, persons);
  const contents = (product.components || [])
    .map((component) => `<li>${component.quantity * Math.max(1, persons)} × ${packComponentName(component.product_id)}</li>`)
    .join("");
  const inCart = getCartQuantity(product.id) > 0;

  return `
    <article class="product-card pack-card ${soldOut ? "is-sold-out" : ""}" data-product-card="${product.id}">
      ${soldOut ? `<div class="sold-out-ribbon product-ribbon"><span>${t("ribbon_soldout")}</span></div>` : ""}
      ${renderProductCardImage(product)}
      <div class="product-body">
        <h3>${pName(product)}</h3>
        <p>${pDesc(product)}</p>
        ${renderStockBadge(product)}
        ${
          soldOut
            ? ""
            : `
        <div class="pack-persons">
          <span class="pack-persons-label">${t("pack_persons_label")}</span>
          <div class="pack-persons-stepper" data-pack-persons="${product.id}">
            <button type="button" data-pack-person="${product.id}" data-pack-person-delta="-1" aria-label="${t("pack_less_aria")}" ${persons <= 1 ? "disabled" : ""}>−</button>
            <strong>${persons}</strong>
            <button type="button" data-pack-person="${product.id}" data-pack-person-delta="1" aria-label="${t("pack_more_aria")}" ${persons >= Math.min(10, stockMax) ? "disabled" : ""}>+</button>
          </div>
        </div>
        ${contents ? `<ul class="pack-contents">${contents}</ul>` : ""}`
        }
        <div class="product-meta">
          <span class="price">${soldOut ? formatPrice(product.price) : formatPrice(total)}${!soldOut ? `<small class="pack-price-unit">${formatPrice(product.price)}${t("pack_per_person")}</small>` : ""}</span>
          <button class="add-btn pack-add-btn" type="button" data-pack-add="${product.id}" ${soldOut ? "disabled" : ""}>${inCart ? t("pack_update") : t("pack_add")}</button>
        </div>
      </div>
    </article>
  `;
}

// Ajoute / met à jour un pack adaptable dans le panier : la quantité de ligne
// = le nombre de personnes (sémantique « remplacer », pas « +1 »). La commande
// décrémente recette(par personne) × personnes côté serveur.
function setPackPersonsInCart(packId) {
  const product = products.find((item) => item.id === packId);
  if (!product) return;

  if (isAlcoholLocked(product)) {
    cartMessage.textContent = t("msg_alcohol_pending", { name: pName(product) });
    showCartToast(t("toast_alcohol_pending"));
    openCart();
    return;
  }

  const persons = clampPackPersons(product, getPackPersons(product));
  if (persons <= 0) {
    cartMessage.textContent = t("msg_unavailable", { name: pName(product) });
    showCartToast(t("toast_unavailable"));
    openCart();
    return;
  }

  packPersons[packId] = persons;
  cart.set(packId, { product, quantity: persons });
  recordProductAdd(product, 1);
  cartMessage.textContent = "";
  renderCart();
  refreshAddButtons();
  rerenderPackCard(product);
  showCartToast(t("toast_pack_added", { name: pName(product), n: persons }));
}

function rerenderPackCard(product) {
  const card = grid.querySelector(`[data-product-card="${product.id}"]`);
  if (card) card.outerHTML = renderScalablePackCard(product);
}

function renderStockBadge(product) {
  if (isAlcoholLocked(product)) return `<span class="stock-badge hold">${t("badge_hold")}</span>`;
  const stock = getProductStock(product.id);
  if (stock <= 0) return `<span class="stock-badge out">${t("badge_out")}</span>`;
  if (stock <= 3) return `<span class="stock-badge low">${t("badge_low", { n: stock })}</span>`;
  return `<span class="stock-badge">${t("badge_instock")}</span>`;
}

function renderAllergens(product) {
  if (!product.allergens?.length) return "";

  return `
    <div class="allergen-tags" aria-label="${t("allergens_aria", { name: pName(product) })}">
      ${product.allergens.map((allergen) => `<span>${tAllergen(allergen)}</span>`).join("")}
    </div>
  `;
}

// Quand on remplace une photo produit sans changer son nom de fichier, le
// navigateur garde l'ancienne en cache. Le numéro de version dans l'URL le
// force à la retélécharger.
function withVersion(image) {
  if (image && image.startsWith("products/") && !image.includes("?")) {
    return `${image}?v=${PRODUCT_IMAGE_VERSION}`;
  }

  return image;
}

function getProductCardImage(product) {
  return withVersion(product.images?.[0] || `products/${product.id}.jpeg`);
}

// Si la copie WebP est absente, on revient au fichier d'origine.
function useOriginalImage(img, original) {
  if (!original || img.dataset.fallbackTried === "1") return;
  img.dataset.fallbackTried = "1";
  img.src = original;
}

// Repli en deux temps : si la copie WebP manque, on retente le fichier
// d'origine ; si celui-ci manque aussi, on bascule sur l'icône du produit.
function handleProductImageError(img, original) {
  if (original && img.dataset.fallbackTried !== "1") {
    img.dataset.fallbackTried = "1";
    img.src = original;
    return;
  }
  const wrapper = img.closest(".product-image");
  if (wrapper) {
    wrapper.classList.remove("has-photo");
    wrapper.classList.add("has-icon");
  }
  img.remove();
}

function renderProductCardImage(product) {
  const image = getProductCardImage(product);
  const isUploadedPhoto = image.startsWith("products/");
  const uploadedImageClass = isUploadedPhoto ? " product-image--uploaded" : "";
  const uploadedPhotoClass = isUploadedPhoto ? " product-card-photo--uploaded" : "";

  return `
    <div class="product-image has-photo${uploadedImageClass}" aria-hidden="true">
      <img class="product-card-photo${uploadedPhotoClass}" src="${webpVariant(image, "sm")}" alt="" loading="lazy" decoding="async" onerror="handleProductImageError(this, '${image}')" />
      <span class="product-icon-fallback">${product.icon}</span>
    </div>
  `;
}

function renderFeaturedProduct(product) {
  const activeImage = product.images.includes(featuredState.activeImage) ? featuredState.activeImage : product.images[0];
  const stock = getProductStock(product.id);
  const selectedQuantity = Math.min(featuredState.quantity, Math.max(1, stock));
  featuredState.quantity = selectedQuantity;

  return `
    <article class="featured-product ${stock <= 0 ? "is-sold-out" : ""}" data-featured-card="${product.id}">
      ${stock <= 0 ? `<div class="sold-out-ribbon product-ribbon"><span>${t("ribbon_soldout")}</span></div>` : ""}
      <div class="featured-gallery">
        <img class="featured-main-image" src="${webpVariant(withVersion(activeImage), "sm")}" alt="${pName(product)}" decoding="async" onerror="useOriginalImage(this, '${activeImage}')" />
      </div>
      <div class="featured-details product-body">
        <h3>${pName(product)}</h3>
        <p class="featured-description">${pDesc(product)}</p>
        ${renderStockBadge(product)}
        ${renderAllergens(product)}
        <div class="product-meta">
          ${renderPromoPrice(product)}
          <button class="add-btn" type="button" data-add="${product.id}" aria-label="${t("add_aria", { name: pName(product) })}" ${!isPurchasable(product) ? "disabled" : ""}>${renderCartQuantityLabel(product.id)}</button>
        </div>
      </div>
    </article>
  `;
}

function renderProductModal(product) {
  const stock = getProductStock(product.id);
  const productImages = product.images || [];
  const activeImage = productImages.includes(featuredState.activeImage) ? featuredState.activeImage : productImages[0];
  const highlights = pHigh(product);
  const selectedQuantity = Math.min(featuredState.quantity, Math.max(1, stock));
  featuredState.quantity = selectedQuantity;

  return `
    <article class="modal-product-detail ${stock <= 0 ? "is-sold-out" : ""}">
      <div class="modal-gallery">
        ${
          activeImage
            ? `<img class="modal-main-image" src="${webpVariant(withVersion(activeImage), "lg")}" alt="${pName(product)}" decoding="async" onerror="useOriginalImage(this, '${activeImage}')" />`
            : `<div class="modal-main-image modal-icon-image" aria-hidden="true">${product.icon}</div>`
        }
        ${stock <= 0 ? `<div class="sold-out-ribbon modal-ribbon"><span>${t("ribbon_soldout")}</span></div>` : ""}
        ${
          productImages.length > 1
            ? `<div class="featured-thumbs" aria-label="${t("modal_photos_aria", { name: pName(product) })}">
                ${productImages
                  .map(
                    (image, index) => `
                      <button class="${image === activeImage ? "active" : ""}" type="button" data-featured-image="${image}" aria-label="${t("modal_photo_view_aria", { n: index + 1, name: pName(product) })}">
                        <img src="${webpVariant(withVersion(image), "sm")}" alt="" loading="lazy" decoding="async" onerror="useOriginalImage(this, '${image}')" />
                      </button>
                    `
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>
      <div class="modal-product-info">
        <div class="featured-icon" aria-hidden="true">${product.icon}</div>
        <h3>${pName(product)}</h3>
        <p class="featured-description">${pDesc(product)}</p>
        ${renderStockBadge(product)}
        ${renderAllergens(product)}
        <ul class="featured-highlights">
          ${highlights.map((highlight) => `<li><span aria-hidden="true">✦</span>${highlight}</li>`).join("")}
        </ul>
        <div class="featured-buy">
          <strong class="featured-price">${renderPromoPrice(product)}</strong>
          <div class="featured-quantity" aria-label="${t("modal_qty_aria")}">
            <button type="button" data-featured-delta="-1" aria-label="${t("modal_qty_less")}">−</button>
            <span data-featured-quantity>${featuredState.quantity}</span>
            <button type="button" data-featured-delta="1" aria-label="${t("modal_qty_more")}">+</button>
          </div>
        </div>
        <button class="primary-btn featured-cart-btn" type="button" data-featured-add="${product.id}" ${!isPurchasable(product) ? "disabled" : ""}>
          ${isAlcoholLocked(product) ? t("badge_hold") : stock <= 0 ? t("badge_out") : t("modal_add_cart")}
        </button>
      </div>
    </article>
  `;
}

// ── Meta Pixel + Conversions API (déduplication via event_id partagé) ──
const META_CAPI_URL = "https://uqlqgfmlvyejenxbxjnx.supabase.co/functions/v1/meta-capi";
const META_CAPI_KEY = "sb_publishable_IeCEj5v9LP9GQ-3DZVw_sg__IBZtvxg";

function metaCookie(name) {
  const m = document.cookie.match("(?:^|;)\\s*" + name + "=([^;]*)");
  return m ? decodeURIComponent(m[1]) : "";
}

function metaTrack(eventName, custom = {}) {
  const eventId = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  if (typeof fbq === "function") {
    fbq("track", eventName, custom, { eventID: eventId });
  }
  // Même event_id côté serveur → Meta déduplique navigateur + CAPI.
  fetch(META_CAPI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: META_CAPI_KEY,
      Authorization: `Bearer ${META_CAPI_KEY}`,
    },
    body: JSON.stringify({
      event_name: eventName,
      event_id: eventId,
      event_source_url: window.location.href,
      client_user_agent: navigator.userAgent,
      fbp: metaCookie("_fbp"),
      fbc: metaCookie("_fbc"),
      ...custom,
    }),
  }).catch(() => {});
}

function openProductModal(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  featuredState.productId = product.id;
  featuredState.activeImage = product.images?.[0] || "";
  featuredState.quantity = 1;
  productModalContent.innerHTML = renderProductModal(product);
  productModal.classList.add("open");
  scrim.classList.add("open");

  metaTrack("ViewContent", {
    value: getEffectivePrice(product),
    currency: "EUR",
    content_type: "product",
    content_ids: [product.id],
    content_name: product.name,
  });
}

function closeProductModal() {
  productModal.classList.remove("open");
  productModalContent.innerHTML = "";
  if (!cartPanel.classList.contains("open")) scrim.classList.remove("open");
}

function getCartQuantity(productId) {
  return cart.get(productId)?.quantity || 0;
}

function renderCartQuantityLabel(productId) {
  const quantity = getCartQuantity(productId);
  return quantity > 0 ? quantity : "+";
}

function renderProductCardControl(product) {
  const quantity = getCartQuantity(product.id);

  if (quantity > 0) {
    return `
      <div class="card-qty" data-card-control="${product.id}">
        <button type="button" data-qty="${product.id}" data-delta="-1" aria-label="${t("remove_aria", { name: pName(product) })}">−</button>
        <strong>${quantity}</strong>
        <button type="button" data-qty="${product.id}" data-delta="1" aria-label="${t("addone_aria", { name: pName(product) })}">+</button>
      </div>`;
  }

  return `
    <div class="card-qty" data-card-control="${product.id}">
      <button class="add-btn" type="button" data-add="${product.id}" aria-label="${t("add_aria", { name: pName(product) })}" ${!isPurchasable(product) ? "disabled" : ""}>+</button>
    </div>`;
}

function refreshAddButtons() {
  document.querySelectorAll("[data-card-control]").forEach((control) => {
    const product = products.find((item) => item.id === control.dataset.cardControl);
    if (product) control.outerHTML = renderProductCardControl(product);
  });
  grid.querySelectorAll(".pack-card[data-product-card]").forEach((card) => {
    const product = products.find((item) => item.id === card.dataset.productCard);
    if (product && product.scalable) card.outerHTML = renderScalablePackCard(product);
  });
}

function showCartToast(message) {
  cartToast.textContent = message;
  cartToast.classList.add("show");
  clearTimeout(showCartToast.timeout);
  showCartToast.timeout = window.setTimeout(() => {
    cartToast.classList.remove("show");
  }, 2200);
}

function addToCart(productId, quantity = 1) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existing = cart.get(productId);
  const stock = getProductStock(productId);
  const requestedQuantity = existing ? existing.quantity + quantity : quantity;
  const allowedQuantity = Math.min(stock, requestedQuantity);

  if (isAlcoholLocked(product)) {
    cartMessage.textContent = t("msg_alcohol_pending", { name: pName(product) });
    showCartToast(t("toast_alcohol_pending"));
    openCart();
    return;
  }

  if (stock <= 0 || allowedQuantity <= 0) {
    cartMessage.textContent = t("msg_unavailable", { name: pName(product) });
    showCartToast(t("toast_unavailable"));
    openCart();
    return;
  }

  cart.set(productId, { product, quantity: allowedQuantity });
  recordProductAdd(product, quantity);
  metaTrack("AddToCart", {
    value: getEffectivePrice(product) * quantity,
    currency: "EUR",
    content_type: "product",
    content_ids: [productId],
    contents: [{ id: productId, quantity }],
  });
  cartMessage.textContent =
    requestedQuantity > stock ? t("msg_stock_limited", { n: stock, name: pName(product) }) : "";
  renderCart();
  refreshAddButtons();
  if (!upsellModal.classList.contains("hidden")) renderUpsellList();
  if (productModal.classList.contains("open")) closeProductModal();
  showCartToast(t("toast_added", { name: pName(product) }));
}

function updateQuantity(productId, delta) {
  const item = cart.get(productId);
  if (!item) return;

  const nextQuantity = item.quantity + delta;
  if (nextQuantity <= 0) {
    cart.delete(productId);
  } else {
    cart.set(productId, { ...item, quantity: Math.min(nextQuantity, getProductStock(productId)) });
  }

  if (!cart.size) upsellShown = false;
  renderCart();
  refreshAddButtons();
}

function cartHasCategory(category) {
  return [...cart.values()].some((item) => item.product.category === category);
}

function getUpsellSuggestions() {
  // Config back-office prioritaire (ordre conservé) ; sinon repli catégorie douceurs.
  const base = upsellConfig.length
    ? upsellConfig.map((id) => products.find((product) => product.id === id)).filter(Boolean)
    : products.filter((product) => product.category === UPSELL_CATEGORY);
  return base
    .filter((product) => !cart.has(product.id) && isPurchasable(product))
    .slice(0, UPSELL_MAX);
}

function shouldShowUpsell() {
  if (upsellShown || cart.size === 0) return false;
  // En mode auto (pas de config), on n'insiste pas si le panier a déjà une douceur.
  if (!upsellConfig.length && cartHasCategory(UPSELL_CATEGORY)) return false;
  return getUpsellSuggestions().length > 0;
}

function renderUpsellList() {
  const suggestions = getUpsellSuggestions();
  if (!suggestions.length) {
    upsellList.innerHTML = "";
    return;
  }
  upsellList.innerHTML = suggestions
    .map(
      (product) => `
      <div class="upsell-item">
        <img class="upsell-item-photo" src="${webpVariant(getProductCardImage(product), "sm")}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'" />
        <h3>${pName(product)}</h3>
        <div class="upsell-item-foot">
          ${renderPromoPrice(product)}
          <button class="upsell-add-btn" type="button" data-add="${product.id}">${t("upsell_add")}</button>
        </div>
      </div>`
    )
    .join("");
}

function openUpsell() {
  upsellShown = true;
  renderUpsellList();
  upsellModal.classList.remove("hidden");
}

function closeUpsell() {
  upsellModal.classList.add("hidden");
}

function setCheckoutFormVisible(isVisible) {
  checkoutFormVisible = isVisible;
  checkoutForm.classList.toggle("hidden", !checkoutFormVisible);
  refreshCheckoutButtonLabel();
  if (checkoutFormVisible) cartMessage.textContent = t("checkout_fill");
}

async function checkoutCart() {
  const items = [...cart.values()];
  const menuItems = expandMenuCheckoutItems();

  if (!items.length && !menuCart.length) {
    cartMessage.textContent = t("cart_empty");
    return;
  }

  // Tracking sur mesure : compte chaque clic « Payer » (panier non vide),
  // puis la raison exacte du blocage si la validation échoue. Silent-fail.
  logProductEvent("pay_click");

  const formData = new FormData(checkoutForm);
  const fullAddress = String(formData.get("address") || "").trim();
  const customer = {
    name: String(formData.get("name") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    address: fullAddress,
    email: String(formData.get("email") || "").trim(),
    date: "",
    time: "",
    notes: String(formData.get("notes") || "").trim(),
  };
  const hasAlcohol = items.some((item) => item.product.alcohol);

  if (!customer.name || !customer.phone || !fullAddress) {
    // On journalise le ou les champs vides, pas seulement le fait qu'il en
    // manque un : 25 refus sur 62 clics en 30 jours, sans savoir lesquels.
    // Le nom du champ part dans product_id, faute de colonne dediee.
    const champsVides = [
      !customer.name ? "nom" : null,
      !customer.phone ? "telephone" : null,
      !fullAddress ? "adresse" : null,
    ].filter(Boolean);
    logProductEvent("pay_blocked_fields", { id: champsVides.join("+") });
    cartMessage.textContent = t("msg_fill_fields");
    // Sans ce qui suit, le clic ne produisait aucun effet visible : le bouton
    // flotte en bas de l'ecran, les champs sont plus haut, et le message seul
    // passait inapercu. 32 tentatives de paiement sur 72 s'arretaient ici.
    // On surligne les champs vides, on amene le premier a l'ecran, on y place
    // le curseur, puis on laisse le navigateur afficher son propre message.
    const missing = missingCheckoutFields();
    missing.forEach((input) => input.classList.add("field-error"));
    if (missing[0]) {
      missing[0].scrollIntoView({ block: "center", behavior: "smooth" });
      missing[0].focus({ preventScroll: true });
    }
    checkoutForm.reportValidity();
    return;
  }

  // Mode de livraison (froid/chaud) : choix obligatoire, transmis au gérant
  // via les notes (visibles dans la notif Telegram + email + admin).
  const deliveryTemp = String(formData.get("deliveryTemp") || "");
  if (deliveryTemp !== "cold" && deliveryTemp !== "hot") {
    logProductEvent("pay_blocked_temp");
    setCheckoutOptionsOpen(true);
    cartMessage.textContent = t("msg_choose_delivery_temp");
    return;
  }
  const deliveryTempLabel =
    deliveryTemp === "hot"
      ? "🔥 Livraison chaude (prête à déguster)"
      : "🍽️ À réchauffer (livrée non chauffée)";

  // Quand : "au plus vite" (aucune heure promise, convenue par WhatsApp après la
  // commande) ou "planifier" (le client choisit son créneau lui-même). On envoie
  // toujours une date + heure valides en base (colonnes NOT NULL), même en ASAP.
  const deliveryWhen = String(formData.get("deliveryWhen") || "asap");
  let deliveryAt;
  let deliveryWhenLabel;
  if (deliveryWhen === "scheduled") {
    const scheduledDate = String(formData.get("date") || "").trim();
    const scheduledSlot = String(formData.get("slot") || "").trim();
    if (!scheduledDate || !scheduledSlot) {
      logProductEvent("pay_blocked_slot_missing");
      setCheckoutOptionsOpen(true);
      // Message dedie : on annoncait ici « il manque votre prenom, votre
      // telephone ou votre adresse » a un client dont les coordonnees etaient
      // completes. Il cherchait donc son erreur la ou il n'y en avait pas.
      cartMessage.textContent = t("msg_fill_slot");
      scrollToScheduleFields();
      return;
    }
    deliveryAt = new Date(`${scheduledDate}T${scheduledSlot}`);
    if (Number.isNaN(deliveryAt.getTime()) || deliveryAt < earliestDeliveryDate()) {
      logProductEvent("pay_blocked_slot_soon");
      setCheckoutOptionsOpen(true);
      // On ne se contente plus de refuser : le creneau a vieilli pendant que le
      // client remplissait le formulaire. On lui pose le prochain creneau
      // valide et on l'amene a l'ecran, sinon il reste devant un refus sans
      // qu'aucune proposition ne lui soit faite — c'est ce qui bloquait.
      deliveryDateInput.value = "";
      deliverySlotInput.value = "";
      initScheduleDefaults();
      cartMessage.textContent = t("msg_slot_too_soon");
      scrollToScheduleFields();
      return;
    }
    customer.date = scheduledDate;
    customer.time = scheduledSlot;
    deliveryWhenLabel = `📅 Créneau souhaité : ${scheduledDate} à ${scheduledSlot.replace(":", "h")}`;
  } else {
    const now = new Date();
    deliveryAt = now;
    customer.date = formatDateInput(now);
    customer.time = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
    deliveryWhenLabel = "🚀 Au plus vite (heure à convenir)";
  }
  customer.deliveryWhen = deliveryWhen;

  // Point GPS exact si le client a géolocalisé : lien Maps pour le livreur.
  const geoPinLabel = geoCoords
    ? `📍 Position GPS : https://www.google.com/maps?q=${geoCoords.lat},${geoCoords.lng}`
    : "";

  // Mode de paiement : sans cette ligne, rien ne distingue une commande déjà
  // payée d'une commande à encaisser — ni dans Telegram, ni dans l'admin.
  const paymentMethod = String(formData.get("payment") || "card");
  const paymentLabel =
    paymentMethod === "cash"
      ? "💶 ESPÈCES — à encaisser à la livraison"
      : "💳 Payé en ligne par carte (Stripe)";

  // Récap livraison en tête des notes (visible Telegram + email + admin).
  customer.notes = [paymentLabel, deliveryWhenLabel, deliveryTempLabel, geoPinLabel, customer.notes]
    .filter(Boolean)
    .join("\n");

  // Re-vérifie les fermetures (au cas où une nouvelle serait ajoutée pendant
  // que la page est ouverte), puis bloque si le créneau choisi tombe dedans.
  await loadDeliveryClosures();
  const closure = closureForDate(deliveryAt);
  if (closure) {
    const windowLabel = `${formatClosureLabel(closure)}${closure.reason ? ` (${closure.reason})` : ""}`;
    logProductEvent("pay_blocked_closure");
    cartMessage.textContent = t("msg_no_delivery", { window: windowLabel });
    return;
  }
  customer.deliveryAt = deliveryAt.toISOString();

  if (hasAlcohol && formData.get("alcoholAge") !== "on") {
    logProductEvent("pay_blocked_age");
    cartMessage.textContent = t("msg_confirm_age");
    return;
  }

  // Code promo saisi mais jamais validé : « Appliquer » non cliqué, ou téléphone
  // rempli par la saisie automatique du navigateur, qui ne déclenche pas l'événement
  // « change » censé appliquer le code. Sans ceci la remise est perdue EN SILENCE :
  // le code part vide, le client paie plein tarif et aucun message ne l'avertit.
  if (!appliedPromo && promoInput && promoInput.value.trim()) {
    await applyPromoCode();
  }

  const productTotal = items.reduce((sum, item) => sum + getEffectivePrice(item.product) * item.quantity, 0);
  // Remise déduite ici aussi : c'est ce total qui est mémorisé pour la page
  // « Merci » et le message WhatsApp, qui annonçaient jusqu'ici le plein tarif.
  const subtotalBeforePromo = productTotal + menuCartTotalPrice();
  const totalPrice = Math.max(subtotalBeforePromo - promoDiscountAmount(subtotalBeforePromo), 0);
  const menuLines = menuCart.map(
    (line) =>
      `- ${line.qty} x ${line.label} (${formatPrice(line.price)}) : ${line.plat.name} + ${line.boisson.name} + ${line.donut.name}`
  );
  const productLines = items.map((item) => {
    const effPrice = getEffectivePrice(item.product);
    const promoNote = effPrice < item.product.price ? ` [promo ${formatPrice(effPrice)}]` : "";
    return `- ${item.quantity} x ${item.product.name} (${formatPrice(item.product.price)}${promoNote})`;
  });
  const lines = [...menuLines, ...productLines];
  const orderReference = `EDC-${Date.now().toString().slice(-6)}`;

  // Mémorise la commande : la page "Merci" en aura besoin pour le message
  // WhatsApp après paiement, et le panier sera restauré si le paiement est annulé.
  try {
    localStorage.setItem(
      "epicerie-last-order",
      JSON.stringify({
        reference: orderReference,
        total: totalPrice,
        lines,
        customer,
        contents: items.map((item) => ({ id: item.product.id, quantity: item.quantity })),
      })
    );
    localStorage.setItem(
      "epicerie-pending-cart",
      JSON.stringify(items.map((item) => ({ id: item.product.id, quantity: item.quantity })))
    );
    localStorage.setItem(
      "epicerie-pending-menus",
      JSON.stringify(
        menuCart.map((line) => ({
          formulaId: line.formulaId,
          qty: line.qty,
          plat: line.plat.id,
          boisson: line.boisson.id,
          donut: line.donut.id,
        }))
      )
    );
  } catch (error) {
    console.warn(error);
  }

  const metaContentIds = [...menuItems.map((item) => item.product_id), ...items.map((item) => item.product.id)];
  metaTrack("InitiateCheckout", {
    value: totalPrice,
    currency: "EUR",
    content_type: "product",
    content_ids: metaContentIds,
    contents: [
      ...menuItems.map((item) => ({ id: item.product_id, quantity: item.quantity })),
      ...items.map((item) => ({ id: item.product.id, quantity: item.quantity })),
    ],
    num_items: items.reduce((sum, item) => sum + item.quantity, 0) + menuCartTotalQuantity(),
  });

  // Toute la validation est passee : on marque le depart, par mode de paiement.
  // Sans ca, 24 commandes disparaissaient entre la validation et la base sans
  // qu'on puisse dire si elles se perdaient a l'enregistrement ou sur Stripe.
  logProductEvent(paymentMethod === "cash" ? "pay_ok_cash" : "pay_ok_card");

  // Paiement à la livraison (espèces) : on enregistre la commande directement
  // (RPC create_order_request → stock + notif Telegram), sans passer par Stripe.
  if (paymentMethod === "cash") {
    cartMessage.textContent = t("msg_saving_order");
    try {
      await createCashOrder(items, customer, orderReference, menuItems, appliedPromo?.code || "");
      // Note : l'événement Meta "Purchase" est déclenché par merci.html
      // (pixel + CAPI dédupliqués via event_id = référence), comme le flux carte.
      // Commande enregistrée : on vide le panier (pas de restauration comme Stripe).
      cart.clear();
      menuCart.length = 0;
      try {
        localStorage.removeItem("epicerie-pending-cart");
        localStorage.removeItem("epicerie-pending-menus");
      } catch (error) {
        console.warn(error);
      }
      window.location.href = "merci.html?mode=cash";
    } catch (error) {
      console.warn(error);
      // Refus du serveur sur les prix : le plus souvent un panier ouvert avant un
      // changement de prix ou la fin d'une promo — recharger suffit.
      logProductEvent("pay_error", { id: isPriceMismatch(error) ? "prix_change" : "enregistrement" });
      cartMessage.textContent = isPriceMismatch(error) ? t("msg_price_changed") : t("msg_order_failed");
    }
    return;
  }

  // Paiement par carte : flux Stripe existant.
  cartMessage.textContent = t("msg_redirect_payment");

  try {
    const session = await createCheckoutSession(items, customer, orderReference, menuItems, appliedPromo?.code || "");
    if (!session?.url) throw new Error("URL de paiement manquante.");
    logProductEvent("pay_card_redirect");
    window.location.href = session.url;
  } catch (error) {
    console.warn(error);
    if (error?.code === "stock_insufficient") {
      const names = (error.items || []).join(", ");
      cartMessage.textContent = names
        ? t("msg_stock_insufficient").replace("{items}", names)
        : t("msg_payment_failed");
      // Réaligne l'affichage sur le stock réel (badges « Rupture »).
      refreshStockThenShop();
    } else if (isPriceMismatch(error)) {
      cartMessage.textContent = t("msg_price_changed");
    } else {
      cartMessage.textContent = t("msg_payment_failed");
    }
  }
}

// Carte : create-checkout renvoie { error: "price_mismatch" }.
// Espèces : le RPC lève « price_mismatch:[…] », repris dans le texte de l'erreur.
function isPriceMismatch(error) {
  return String(error?.message || "").includes("price_mismatch");
}

// ── Vente d'alcool ───────────────────────────────────────────────────────────
// Tant que la licence à emporter n'est pas délivrée, la vente d'alcool est une
// infraction à toute heure : les produits alcoolisés sont retirés du catalogue.
// Le serveur refuse de toute façon ces commandes ; ici, c'est pour que le client
// ne voie jamais un produit qu'il ne peut pas acheter.
let alcoholSalesEnabled = true;

async function loadShopSettings() {
  if (typeof getShopSettings !== "function") return;
  const settings = await getShopSettings();
  if (settings && typeof settings.alcohol_sales === "boolean") {
    alcoholSalesEnabled = settings.alcohol_sales;
  }
  if (settings && Array.isArray(settings.family_order)) {
    applyFamilyOrder(settings.family_order);
  }
}

// Ordre choisi depuis l'admin. Volontairement tolerant : une cle inconnue est
// ignoree, une famille absente de la liste est remise a la fin. Ajouter une
// famille dans le code ne peut donc pas la faire disparaitre du menu parce
// qu'un ordre enregistre ne la mentionne pas.
function applyFamilyOrder(order) {
  const connues = new Map(FAMILIES.map((family) => [family.key, family]));
  const triees = [];
  order.forEach((key) => {
    const family = connues.get(key);
    if (family && !triees.includes(family)) triees.push(family);
  });
  FAMILIES.forEach((family) => {
    if (!triees.includes(family)) triees.push(family);
  });
  FAMILIES.length = 0;
  FAMILIES.push(...triees);
}

function applyAlcoholPolicy() {
  if (alcoholSalesEnabled) return;
  for (let i = products.length - 1; i >= 0; i -= 1) {
    if (products[i].alcohol) products.splice(i, 1);
  }
}

// ── Menu par familles ─────────────────────────────────────────────────────
// Treize onglets alignés sur une ligne, c'est treize décisions avant de voir
// un seul produit — et sur mobile, la moitié est hors écran. Six familles : le
// client choisit une envie, et les anciennes catégories deviennent les
// sous-sections à l'intérieur. Rien n'est supprimé du catalogue.
const FAMILY_ICONS = {
  bouteille:
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 5h10v6.5l4.2 6.4A9 9 0 0 1 34.7 23v16a4 4 0 0 1-4 4H17.3a4 4 0 0 1-4-4V23a9 9 0 0 1 1.5-5.1L19 11.5V5Z"/><path d="M14 27h20.7"/></svg>',
  cloche:
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 35h38"/><path d="M8.5 35a15.5 15.5 0 0 1 31 0"/><path d="M24 19.5v-4"/><circle cx="24" cy="13" r="2.4"/><path d="M10 40h28"/></svg>',
  panier:
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18h36l-3.4 20a4 4 0 0 1-4 3.3H13.4a4 4 0 0 1-4-3.3L6 18Z"/><path d="M16 18 22 6"/><path d="M32 18 26 6"/><path d="M18 26v9"/><path d="M30 26v9"/></svg>',
};

// La photo des boissons est volontairement absente : toutes les photos de
// bouteilles sont verticales, prises sur le même tissu sombre. Recadrées dans
// une bande large, elles donnent un rectangle rapporté. Le pictogramme tient
// mieux en attendant une photo horizontale.
const FAMILIES = [
  { key: "pizzas", cats: ["pizzas", "pizza-pincees"], image: "assets/pizza-napolitaine.jpeg",
    dynamicSub: true },
  // Famille a part entiere, pas une section dans Pizzas. Sans photo declaree :
  // la bande prendra automatiquement celle de la premiere pizza 26 cm creee
  // depuis l'admin.
  { key: "pizzas26", cats: ["pizzas-26"], countSub: true },
  { key: "quiches", cats: ["quiches"], image: "assets/quiche-tartiflette.jpeg" },
  { key: "snacking", cats: ["snacking", "panwichs"], image: "assets/croque.jpeg" },
  { key: "douceurs", cats: ["douceurs"], image: "assets/carrot-cake.jpeg" },
  { key: "boissons", cats: ["softs", "jus", "eaux", "bieres", "vins", "bulles"], icon: "bouteille",
    montage: ["products/coca.jpeg", "products/orangina.jpeg", "products/oasis-tropical.jpeg"] },
  { key: "packs", cats: ["pack"], icon: "panier" },
  // Le composeur de menu n'est pas une categorie mais une formule : il n'a
  // aucun produit a lui. « always » le garde affiche, et le fait entrer dans
  // l'ordre reorganisable depuis l'admin au meme titre que les autres.
  { key: "menus", cats: [], icon: "cloche", always: true, composer: true },
];

let currentFamily = null;
// Vue « tout le catalogue » : le mode d'avant les familles, conservé tel quel.
// Six bandes donnent six choix ; le client qui veut juste faire défiler tout
// le magasin n'a plus de porte d'entrée sans ça.
let fullCatalogueOpen = false;

function categoryHasProducts(cat) {
  return products.some((product) => product.category === cat);
}

function familyCategories(family) {
  return family.cats.filter(categoryHasProducts);
}

function familyProducts(family) {
  const cats = familyCategories(family);
  return products.filter((product) => cats.includes(product.category));
}

// Le visuel d'une bande : la photo choisie si elle existe encore, sinon la
// première photo de produit de la famille, sinon le pictogramme. Comme ça une
// bande ne se retrouve jamais vide parce qu'un fichier a été renommé.
function familyVisual(family) {
  // Un montage remplace la photo unique quand aucune photo horizontale
  // n'existe : toutes les bouteilles sont photographiees sur le meme tissu
  // sombre, donc trois vignettes fondues dans le panneau se lisent comme une
  // composition, pas comme trois images rapportees.
  if (family.montage) return renderFamilyMontage(family.montage);
  const photo = family.icon ? null : family.image || firstFamilyPhoto(family);
  if (photo) {
    return `<img class="family-photo" src="${photo}" alt="" loading="lazy" decoding="async" />`;
  }
  return `<span class="family-emblem">${FAMILY_ICONS[family.icon] || FAMILY_ICONS.cloche}</span>`;
}

// Une famille creee depuis l'admin n'a pas de photo choisie dans le code : on
// prend celle d'un de ses produits, pour qu'elle ne se retrouve jamais avec un
// pictogramme par defaut alors que de vraies photos existent.
function firstFamilyPhoto(family) {
  const avecPhoto = familyProducts(family).find((product) => (product.images || [])[0]);
  return avecPhoto ? avecPhoto.images[0] : null;
}

function renderFamilyMontage(sources) {
  return `<span class="family-montage" aria-hidden="true">${sources
    .map((src) => `<img src="${src}" alt="" loading="lazy" decoding="async" />`)
    .join("")}</span>`;
}

// Le sous-titre de la famille Pizzas enumere les formats. Ecrit en dur, il
// annoncait « 26 cm » avant meme que la categorie contienne un produit — le
// client voyait trois formats promis et deux sections a l'interieur. Il se
// compose donc a partir des categories qui ont reellement des produits, et se
// mettra a jour tout seul a la premiere pizza 26 cm enregistree.
function familySubtitle(family) {
  if (family.countSub) {
    const total = familyProducts(family).length;
    return t(total > 1 ? "family_recipes" : "family_recipe", { count: total });
  }
  if (!family.dynamicSub) return tFamilySub(family.key);
  const mots = familyCategories(family).map(tCategoryShort);
  if (!mots.length) return tFamilySub(family.key);
  const phrase = mots.join(" · ");
  return phrase.charAt(0).toUpperCase() + phrase.slice(1);
}

function renderFamilyMenu() {
  const menu = document.querySelector("[data-family-menu]");
  if (!menu) return;

  const bandes = FAMILIES.map((family) => {
    const liste = familyProducts(family);
    if (!liste.length && !family.always) return "";
    // Plus de prix sur les bandes de familles. « Des 12,90 € » etait faux la
    // ou tous les produits valent le meme prix : les huit pizzas 26 cm sont
    // toutes a 12,90 €, et « des » laissait croire a un tarif d'appel. Les
    // cles family_from et family_menu_from restent dans i18n.js, traduites,
    // au cas ou un affichage juste serait remis plus tard.
    const sansPhoto = Boolean(family.icon);
    return `
      <button class="family-band ${sansPhoto ? "is-emblem" : ""}" type="button" data-family="${family.key}">
        ${familyVisual(family)}
        <span class="family-veil"></span>
        <span class="family-text">
          <strong>${tFamily(family.key)}</strong>
          <small>${familySubtitle(family)}</small>
        </span>
        <span class="family-chevron" aria-hidden="true">&rsaquo;</span>
      </button>
    `;
  }).join("");

  menu.innerHTML = `
    ${bandes}
    <button class="family-all" type="button" data-family="tout">
      ${t("family_all_cta")}
      <span aria-hidden="true">&rsaquo;</span>
    </button>
  `;
}

// Le catalogue complet, exactement comme avant les familles : la barre des
// treize onglets, les offres du moment, tous les produits à la suite.
// « defilement: false » : appelé par le lien produit des annonces, qui fait son
// propre defilement vers la carte. Deux defilements animes lances en meme temps
// se battent, et dans le navigateur interne de Facebook c'est souvent le nôtre
// qui perd — le client restait en haut de page.
function openFullCatalogue(options) {
  currentFamily = null;
  fullCatalogueOpen = true;
  document.querySelector("[data-family-current]").textContent = t("family_all_title");
  document.querySelector("[data-family-menu]")?.classList.add("hidden");
  document.querySelector("[data-family-bar]")?.classList.remove("hidden");
  document.querySelector(".category-tabs")?.classList.remove("hidden");
  grid?.classList.remove("hidden");

  tabs.forEach((tab) => tab.classList.remove("active"));
  document.querySelector('[data-filter="all"]')?.classList.add("active");
  hideEmptyCategoryTabs();
  renderProducts("all");
  if (!options || options.defilement !== false) {
    document.querySelector("[data-family-bar]")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function openFamily(key, options) {
  const famille = FAMILIES.find((item) => item.key === key);
  if (famille && famille.composer) {
    document.querySelector("[data-open-composer]")?.click();
    return;
  }
  if (key === "tout") {
    openFullCatalogue(options);
    return;
  }
  const family = famille;
  if (!family || !familyProducts(family).length) return;

  currentFamily = family;
  fullCatalogueOpen = false;
  document.querySelector("[data-family-current]").textContent = tFamily(key);
  document.querySelector("[data-family-menu]")?.classList.add("hidden");
  document.querySelector("[data-family-bar]")?.classList.remove("hidden");
  document.querySelector(".category-tabs")?.classList.remove("hidden");
  grid?.classList.remove("hidden");

  tabs.forEach((tab) => tab.classList.remove("active"));
  document.querySelector('[data-filter="all"]')?.classList.add("active");
  hideEmptyCategoryTabs();
  renderProducts("all");
  // On cale la barre de retour en haut, pas le titre du catalogue : sinon le
  // client retrouve l'intitulé et le bandeau « Les plus commandés » avant ses
  // produits, et croit que rien ne s'est passé.
  if (!options || options.defilement !== false) {
    document.querySelector("[data-family-bar]")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function closeFamily() {
  currentFamily = null;
  fullCatalogueOpen = false;
  document.querySelector("[data-family-menu]")?.classList.remove("hidden");
  document.querySelector("[data-family-bar]")?.classList.add("hidden");
  document.querySelector(".category-tabs")?.classList.add("hidden");
  grid?.classList.add("hidden");
  renderFamilyMenu();
}

document.querySelector("[data-family-back]")?.addEventListener("click", () => {
  closeFamily();
  document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("[data-family-menu]")?.addEventListener("click", (event) => {
  const bande = event.target.closest("[data-family]");
  if (bande) openFamily(bande.dataset.family);
});

// Un onglet sans aucun produit est un cul-de-sac : il envoie le client sur une
// page vide. Vrai pour les alcools retirés, mais aussi pour les packs, dont le
// seul actif contient de la bière. À l'intérieur d'une famille, on masque en
// plus tout ce qui n'appartient pas à cette famille.
function hideEmptyCategoryTabs() {
  const catsFamille = currentFamily ? familyCategories(currentFamily) : null;

  document.querySelectorAll("[data-filter]").forEach((tab) => {
    const cat = tab.dataset.filter;
    if (cat === "all") return;
    const horsFamille = catsFamille ? !catsFamille.includes(cat) : false;
    const vide = horsFamille || !products.some((p) => p.category === cat);
    tab.classList.toggle("hidden", vide);
    if (vide && tab.classList.contains("active")) {
      tab.classList.remove("active");
      document.querySelector('[data-filter="all"]')?.classList.add("active");
    }
  });

  // Une famille à une seule catégorie n'a rien à filtrer : les onglets
  // « Tout / Quiches » sur une page qui ne contient que des quiches sont du
  // bruit. On masque la barre entière.
  const uneSeule = catsFamille ? catsFamille.length < 2 : false;
  document.querySelector(".category-tabs")?.classList.toggle("no-tabs", uneSeule);

  // Les boutons « Voir nos packs » mènent à l'onglet Packs : sans pack en vente,
  // ils filtrent sur une catégorie vide, donc ne font visiblement rien. Mesuré
  // dans Clarity : c'est le genre de clic mort qui déclenche les rage clicks.
  const sansPack = !products.some((p) => p.category === "pack");
  document.querySelectorAll('[href="#packs"]').forEach((lien) => {
    lien.classList.toggle("hidden", sansPack);
    lien.closest(".door")?.classList.toggle("hidden", sansPack);
  });
}

// Champs de coordonnées obligatoires encore vides.
let lastCartTotal = 0;

// Le libellé était écrit à deux endroits : renderCart() puis, juste après,
// setCheckoutFormVisible() — qui écrasait le premier. D'où un bouton « Envoyer
// la demande » sur un formulaire vide. Un seul point de vérité désormais.
function refreshCheckoutButtonLabel() {
  if (!checkoutFormVisible) {
    checkoutButton.textContent = t("checkout_btn");
    return;
  }
  checkoutButton.textContent = missingCheckoutFields().length
    ? t("checkout_fill_cta")
    : `${t("checkout_send")} · ${formatPrice(lastCartTotal)}`;
}

function missingCheckoutFields() {
  // Pas de condition sur l'affichage du formulaire : renderCart() s'exécute
  // AVANT que le panier ne s'ouvre, et le bouton affichait alors « Envoyer la
  // demande » sur un formulaire vide — exactement l'inverse du but recherché.
  return ["name", "phone", "address"]
    .map((champ) => checkoutForm.elements[champ])
    .filter((input) => input && !input.value.trim());
}

function refreshShopFromStock() {
  // Appliqué à chaque rendu : les packs et les produits créés depuis l'admin
  // arrivent après le démarrage, et peuvent eux aussi contenir de l'alcool.
  applyAlcoholPolicy();
  hideEmptyCategoryTabs();
  renderFamilyMenu();
  // Une famille peut se vider en cours de route (rupture, coupure alcool) :
  // mieux vaut renvoyer le client au menu que le laisser sur une page vide.
  if (currentFamily && !familyProducts(currentFamily).length) closeFamily();
  if (currentFamily || fullCatalogueOpen) {
    renderProducts(document.querySelector("[data-filter].active")?.dataset.filter || "all");
  }
  renderCart();
}

// La dispo d'un pack n'est pas stockée : list_packs() la recalcule à partir du
// stock de ses ingrédients. Mais product_stock contient aussi une ligne par pack
// (écrite à sa création), que refreshRemoteStock() réinjecte en remplaçant tout
// le cache — un pack vendable finissait « Épuisé », un pack non assemblable
// restait commandable. On réapplique donc le calcul après chaque rafraîchissement.
async function refreshPackStock() {
  if (typeof listRemotePacks !== "function") return;
  try {
    const remotePacks = await listRemotePacks();
    if (!Array.isArray(remotePacks)) return;
    remotePacks.forEach((pack) => {
      if (pack && pack.id) setProductStock(pack.id, Math.max(0, Number(pack.stock) || 0));
    });
  } catch (error) {
    console.warn(error);
  }
}

async function refreshStockThenShop() {
  await refreshRemoteStock();
  await refreshPackStock();
  refreshShopFromStock();
}

// Traduction automatique des packs via MyMemory (fr→en/de).
// Résultats mis en cache dans localStorage ; re-traduit si le contenu change.
async function translatePackText(text, targetLang) {
  if (!text) return "";
  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=fr|${targetLang}&de=contact@epicerieducoin.fr`
    );
    if (!res.ok) return text;
    const data = await res.json();
    return data.responseData?.translatedText || text;
  } catch {
    return text;
  }
}

function packI18nCacheKey(pack) {
  let h = 0;
  const s = (pack.name || "") + "|" + (pack.description || "");
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return `epicerie-pack-i18n-${pack.id}-${h.toString(36)}`;
}

async function translateAndRegisterPacks(packs) {
  await Promise.all(
    packs.map(async (pack) => {
      const cacheKey = packI18nCacheKey(pack);
      let cached = null;
      try {
        cached = JSON.parse(localStorage.getItem(cacheKey));
      } catch {}
      if (cached && cached.en && cached.de) {
        if (typeof registerPackI18n === "function") registerPackI18n(pack.id, cached.en, cached.de);
        return;
      }
      const [nameEn, descEn, nameDe, descDe] = await Promise.all([
        pack.name ? translatePackText(pack.name, "en") : Promise.resolve(""),
        pack.description ? translatePackText(pack.description, "en") : Promise.resolve(""),
        pack.name ? translatePackText(pack.name, "de") : Promise.resolve(""),
        pack.description ? translatePackText(pack.description, "de") : Promise.resolve(""),
      ]);
      const en = { name: nameEn || pack.name, description: descEn || pack.description };
      const de = { name: nameDe || pack.name, description: descDe || pack.description };
      try {
        localStorage.setItem(cacheKey, JSON.stringify({ en, de }));
      } catch {}
      if (typeof registerPackI18n === "function") registerPackI18n(pack.id, en, de);
    })
  );
  if (typeof getLang === "function" && getLang() !== "fr" && typeof window.onI18nChange === "function") {
    window.onI18nChange();
  }
}

// Packs personnalisés créés depuis l'admin : on les charge depuis Supabase
// et on les fusionne dans le catalogue (filtre « Packs »). Tout le reste
// (rendu, panier, paiement) fonctionne ensuite via products[] sans changement.
const customPackIds = new Set();

// ── Produits créés depuis l'admin ────────────────────────────────────────────
// Ils vivent en base (table extra_products) et rejoignent le catalogue au
// démarrage, exactement comme les packs. Leur stock est déjà dans le cache :
// il vient de product_stock, comme pour n'importe quel produit.
const extraProductIds = new Set();

async function loadExtraProducts() {
  if (typeof listExtraProducts !== "function") return;
  const rows = await listExtraProducts();
  if (!Array.isArray(rows)) return;

  // On retire la fournée précédente avant de réinjecter, sinon un produit
  // modifié apparaîtrait en double.
  for (let i = products.length - 1; i >= 0; i -= 1) {
    if (extraProductIds.has(products[i].id)) products.splice(i, 1);
  }
  extraProductIds.clear();

  rows.forEach((row) => {
    if (!row || !row.id) return;
    extraProductIds.add(row.id);
    products.push({
      id: row.id,
      name: row.name,
      category: row.category,
      description: row.description || "",
      price: Number(row.price) || 0,
      icon: row.icon || "🛒",
      images: row.image ? [row.image] : undefined,
      allergens: Array.isArray(row.allergens) ? row.allergens : [],
      alcohol: Boolean(row.alcohol),
    });
  });

  refreshShopFromStock();
}

// ── Bandeau « Les plus commandés » ───────────────────────────────────────────
// Classement réel (RPC list_top_products) : aucun entretien, il suit les ventes.
// On n'affiche que des produits du catalogue, avec photo et en stock — mettre en
// avant une rupture ferait fuir le client au lieu de l'aider.
const topSellers = document.querySelector("[data-top-sellers]");
const topSellersRail = document.querySelector("[data-top-sellers-rail]");
let topSellersTimer = null;
let topSellersResume = null;

async function loadTopSellers() {
  if (!topSellers || !topSellersRail || typeof listTopProducts !== "function") return;

  const ranking = await listTopProducts(90, 10);
  const shown = ranking
    .map((row) => products.find((p) => p.id === (row.product_id || row.id)))
    .filter((p) => p && p.images?.length && getProductStock(p.id) > 0);

  // Moins de 4 produits : le bandeau ferait vide et daterait la boutique.
  if (shown.length < 4) {
    topSellers.classList.add("hidden");
    return;
  }

  const cardHtml = (product, clone) => `
        <button type="button" class="top-seller-card" data-top-seller="${product.id}"
          ${clone ? 'aria-hidden="true" tabindex="-1"' : ""}>
          <img src="${webpVariant(product.images[0], "sm")}" alt="${clone ? "" : pName(product)}" loading="lazy" />
          <span class="top-seller-body">
            <span class="top-seller-name">${pName(product)}</span>
            <span class="top-seller-price">${formatPrice(getEffectivePrice(product))}</span>
          </span>
        </button>`;

  // La liste est écrite DEUX fois : quand le défilement atteint la copie, on
  // revient au début sans que rien ne bouge à l'écran. Sans ce doublon, la
  // boucle ferait un saut visible en fin de course.
  topSellersRail.innerHTML =
    shown.map((p) => cardHtml(p, false)).join("") + shown.map((p) => cardHtml(p, true)).join("");

  topSellers.classList.remove("hidden");
  startTopSellersAutoScroll();
}

// Glissement continu, à la vitesse d'une vitrine qui tourne. Un pas toutes les
// 4 s donnait des à-coups et paraissait figé ; ici le mouvement ne s'arrête
// jamais, ce qui se lit comme « la boutique est vivante ».
const TOP_SELLERS_SPEED = 60; // pixels par seconde (~1 carte toutes les 2,4 s)

function startTopSellersAutoScroll() {
  stopTopSellersAutoScroll();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let last = null;
  // Un tick toutes les 40 ms (~25 images/s) : assez fin pour que le mouvement
  // paraisse continu. On mesure le temps réellement écoulé plutôt que de se fier
  // au rythme du minuteur, que le téléphone ralentit quand il économise l'énergie.
  topSellersTimer = setInterval(() => {
    const now = Date.now();
    // Page en arrière-plan : on repart du temps courant, sinon le bandeau
    // rattraperait d'un bond tout le temps écoulé au retour du client.
    if (document.hidden) {
      last = null;
      return;
    }
    if (last !== null) advanceTopSellers(((now - last) * TOP_SELLERS_SPEED) / 1000);
    last = now;
  }, 40);
}

function stopTopSellersAutoScroll() {
  clearInterval(topSellersTimer);
  topSellersTimer = null;
}

function advanceTopSellers(pixels) {
  // La rangée contient la liste deux fois : au-delà de la moitié, on recule
  // d'une moitié exacte. Le contenu affiché est identique, l'œil ne voit rien.
  const moitie = topSellersRail.scrollWidth / 2;
  let next = topSellersRail.scrollLeft + pixels;
  if (next >= moitie) next -= moitie;
  topSellersRail.scrollLeft = next;
}

// Pause pendant que le client manipule le bandeau, reprise 8 s après son dernier
// geste. L'arrêt DÉFINITIF précédent le figeait dès le premier contact : sur
// téléphone, faire défiler la page en posant le doigt sur le bandeau suffisait
// à le bloquer pour toute la visite — il ne bougeait donc jamais.
function pauseTopSellersAutoScroll() {
  stopTopSellersAutoScroll();
  clearTimeout(topSellersResume);
  topSellersResume = setTimeout(startTopSellersAutoScroll, 4000);
}

if (topSellersRail) {
  ["pointerdown", "touchstart", "wheel", "focusin"].forEach((evt) =>
    topSellersRail.addEventListener(evt, pauseTopSellersAutoScroll, { passive: true })
  );
  topSellersRail.addEventListener("click", (event) => {
    const card = event.target.closest("[data-top-seller]");
    if (card) openProductModal(card.dataset.topSeller);
  });
}

async function loadCustomPacks() {
  if (typeof listRemotePacks !== "function") return;
  let remotePacks;
  try {
    remotePacks = await listRemotePacks();
  } catch (error) {
    console.error("Chargement des packs impossible :", error);
    return;
  }
  if (!Array.isArray(remotePacks)) return;

  // Retire les anciens packs persos avant de réinjecter la liste fraîche.
  for (let i = products.length - 1; i >= 0; i -= 1) {
    if (customPackIds.has(products[i].id)) products.splice(i, 1);
  }
  customPackIds.clear();

  remotePacks.forEach((pack) => {
    if (!pack || !pack.id) return;
    customPackIds.add(pack.id);
    products.push({
      id: pack.id,
      name: pack.name,
      category: "pack",
      description: pack.description || "",
      price: Number(pack.price) || 0,
      icon: pack.icon || "🧺",
      images: pack.image ? [pack.image] : undefined,
      alcohol: Boolean(pack.alcohol),
      scalable: Boolean(pack.scalable),
      defaultPersons: Math.min(10, Math.max(1, Number(pack.default_persons) || 2)),
      components: Array.isArray(pack.components) ? pack.components : [],
    });
    // Pack-formule : sa dispo est calculée par list_packs à partir du stock
    // des ingrédients (plus petit floor(stock ÷ quantité_recette)). On la
    // pousse dans le cache de stock pour que la boutique l'affiche/épuise.
    setProductStock(pack.id, Math.max(0, Number(pack.stock) || 0));
  });

  refreshShopFromStock();
  // Lancement asynchrone sans bloquer l'affichage ; re-render auto si lang ≠ fr.
  translateAndRegisterPacks(remotePacks.filter((p) => p && p.id));
}

if ("BroadcastChannel" in window) {
  const stockChannel = new BroadcastChannel(STOCK_EVENT);
  stockChannel.addEventListener("message", refreshShopFromStock);
}

// Code promo prévalidé côté client : { code, percent }. La remise réelle est
// recalculée par le serveur au paiement (check_promo_code fait foi).
let appliedPromo = null;

// Point GPS exact du client s'il a utilisé « Utiliser ma position ». Transmis
// au livreur (lien Google Maps dans les notes). Effacé si l'adresse est
// ressaisie à la main pour ne jamais envoyer un pin qui ne correspond plus.
let geoCoords = null;

function useMyLocation() {
  if (!geoMessage) return;
  const setGeoMsg = (text, kind) => {
    geoMessage.textContent = text;
    geoMessage.classList.toggle("is-valid", kind === "valid");
    geoMessage.classList.toggle("is-error", kind === "error");
  };
  if (!("geolocation" in navigator)) {
    setGeoMsg(t("geo_unsupported"), "error");
    return;
  }
  setGeoMsg(t("geo_locating"), "");
  logProductEvent("geo_click");
  if (geoLocateButton) geoLocateButton.disabled = true;
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;
      geoCoords = { lat: latitude, lng: longitude };
      let filled = false;
      try {
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`;
        const response = await fetch(url, { headers: { Accept: "application/json" } });
        const data = await response.json();
        // La valeur est posée en JS : cela ne déclenche pas l'event "input",
        // donc geoCoords n'est pas effacé par le listener de saisie manuelle.
        if (data && data.display_name && addressInput) {
          addressInput.value = data.display_name;
          filled = true;
        }
      } catch (error) {
        console.warn(error);
      }
      // Nominatim est un service gratuit, limité et faillible. S'il ne répond
      // pas, on garde les coordonnées (utiles au livreur) mais on ne prétend
      // pas avoir rempli l'adresse : sinon le client voit une coche verte
      // au-dessus d'un champ vide, ne comprend pas, et abandonne.
      setGeoMsg(filled ? t("geo_ok") : t("geo_partial"), filled ? "valid" : "");
      logProductEvent(filled ? "geo_ok" : "geo_reverse_failed");
      if (!filled && addressInput) addressInput.focus();
      if (geoLocateButton) geoLocateButton.disabled = false;
    },
    (error) => {
      console.warn(error);
      geoCoords = null;
      const denied = error.code === error.PERMISSION_DENIED;
      setGeoMsg(denied ? t("geo_denied") : t("geo_error"), "error");
      logProductEvent(denied ? "geo_denied" : error.code === error.TIMEOUT ? "geo_timeout" : "geo_error");
      if (geoLocateButton) geoLocateButton.disabled = false;
    },
    // Position réseau plutôt que GPS : en intérieur et de nuit — c'est-à-dire
    // l'usage réel du site — le GPS ne fixe pas et on tombait en timeout.
    { enableHighAccuracy: false, timeout: 15000, maximumAge: 60000 }
  );
}

function cartSubtotal() {
  const items = [...cart.values()];
  return (
    items.reduce((sum, item) => sum + getEffectivePrice(item.product) * item.quantity, 0) +
    menuCartTotalPrice()
  );
}

function promoDiscountAmount(subtotal) {
  if (!appliedPromo) return 0;
  return Math.round(subtotal * appliedPromo.percent) / 100;
}

function resetPromo() {
  appliedPromo = null;
  if (promoMessage) {
    promoMessage.textContent = "";
    promoMessage.classList.remove("is-valid", "is-error");
  }
}

async function applyWelcomeFromBanner() {
  if (promoInput) promoInput.value = "BIENVENUE10";
  const phone = (phoneInput?.value || "").trim();
  if (!phone) {
    // Pas d'erreur rouge : on guide simplement vers le champ téléphone déjà obligatoire.
    if (phoneInput) {
      phoneInput.scrollIntoView({ behavior: "smooth", block: "center" });
      phoneInput.focus();
    }
    if (promoMessage) {
      promoMessage.textContent = t("promo_no_phone");
      promoMessage.classList.remove("is-valid", "is-error");
    }
    return;
  }
  await applyPromoCode();
  // On fait défiler jusqu'à la remise pour que le client voie le −10 % appliqué.
  const target = (cartDiscountRow && !cartDiscountRow.classList.contains("hidden"))
    ? cartDiscountRow
    : checkoutButton;
  if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
}

async function applyPromoCode() {
  if (!promoInput) return;
  const code = promoInput.value.trim();
  const setMsg = (text, kind) => {
    if (!promoMessage) return;
    promoMessage.textContent = text;
    promoMessage.classList.toggle("is-valid", kind === "valid");
    promoMessage.classList.toggle("is-error", kind === "error");
  };

  if (!code) {
    resetPromo();
    renderCart();
    return;
  }

  const subtotal = cartSubtotal();
  if (subtotal <= 0) {
    resetPromo();
    setMsg(t("cart_empty"), "error");
    renderCart();
    return;
  }

  const phone = (phoneInput?.value || "").trim();

  try {
    const result = await validatePromoCode(code, phone, subtotal);
    if (result?.valid) {
      appliedPromo = { code: result.code, percent: Number(result.percent) || 0 };
      setMsg(t("promo_ok", { amount: formatPrice(Number(result.discount) || 0) }), "valid");
    } else {
      resetPromo();
      const reasonKey = {
        not_found: "promo_invalid",
        inactive: "promo_invalid",
        expired: "promo_expired",
        min_amount: "promo_min",
        no_phone: "promo_no_phone",
        not_first_order: "promo_not_first",
      }[result?.reason] || "promo_invalid";
      // "Téléphone manquant" n'est pas une erreur (le champ est déjà obligatoire
      // plus haut) : on l'affiche en info neutre, pas en rouge.
      setMsg(t(reasonKey), result?.reason === "no_phone" ? "info" : "error");
    }
  } catch (error) {
    console.warn(error);
    resetPromo();
    setMsg(t("promo_invalid"), "error");
  }
  renderCart();
}

function renderCart() {
  const items = [...cart.values()];
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0) + menuCartTotalQuantity();
  const subtotal =
    items.reduce((sum, item) => sum + getEffectivePrice(item.product) * item.quantity, 0) + menuCartTotalPrice();
  const discount = promoDiscountAmount(subtotal);
  const totalPrice = Math.max(subtotal - discount, 0);
  const hasAlcohol = items.some((item) => item.product.alcohol);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatPrice(totalPrice);
  alcoholConfirm.classList.toggle("hidden", !hasAlcohol);

  if (cartDiscountRow) {
    if (appliedPromo && discount > 0) {
      cartDiscountRow.classList.remove("hidden");
      if (promoTag) promoTag.textContent = `${appliedPromo.code} (−${appliedPromo.percent}%)`;
      if (cartDiscountAmount) cartDiscountAmount.textContent = `−${formatPrice(discount)}`;
    } else {
      cartDiscountRow.classList.add("hidden");
    }
  }

  if (promoBanner) {
    const showBanner = !appliedPromo && (items.length > 0 || menuCart.length > 0);
    promoBanner.classList.toggle("hidden", !showBanner);
  }

  if (!items.length && !menuCart.length) {
    cartItems.innerHTML = `<p class="empty-cart">${t("cart_empty")}</p>`;
    setCheckoutFormVisible(false);
    return;
  }

  // Formulaire toujours affiché dès qu'il y a des articles : un seul clic sur
  // « Finaliser » suffit (plus de double-clic ni d'écran d'upsell bloquant).
  setCheckoutFormVisible(true);
  // Montant rappelé sur le bouton : grâce à la barre collante il reste visible
  // en permanence, donc le client sait toujours ce qu'il va payer.
  // Le bouton est collé en bas de l'écran, les champs sont plus haut : beaucoup
  // cliquent sans les avoir vus et se font refuser. Mesuré en base sur 7 jours :
  // 11 refus pour 33 clics. Le bouton annonce donc ce qui manque AVANT le clic,
  // et redevient « Envoyer la demande » dès que les coordonnées sont remplies.
  lastCartTotal = totalPrice;
  refreshCheckoutButtonLabel();

  const menuLinesHtml = menuCart
    .map(
      (line) => `
        <div class="cart-line cart-line-menu">
          <div>
            <strong>${line.label}</strong>
            <span>${formatPrice(line.price)} · ${pName(line.plat)} + ${pName(line.boisson)} + ${pName(line.donut)}</span>
          </div>
          <div class="qty-controls">
            <button type="button" data-menu-qty="${line.uid}" data-menu-delta="-1" aria-label="${t("remove_aria", { name: line.label })}">−</button>
            <strong>${line.qty}</strong>
            <button type="button" data-menu-qty="${line.uid}" data-menu-delta="1" aria-label="${t("addone_aria", { name: line.label })}">+</button>
          </div>
        </div>
      `
    )
    .join("");

  const productLinesHtml = items
    .map(
      ({ product, quantity }) => `
        <div class="cart-line">
          <div>
            <strong>${pName(product)}</strong>
            <span>${product.scalable ? `${formatPrice(getEffectivePrice(product))} ${t("price_per_person")} · ${quantity}${t("pack_per_person")}` : `${formatPrice(getEffectivePrice(product))} ${t("price_per_unit")}`}</span>
          </div>
          <div class="qty-controls">
            <button type="button" data-qty="${product.id}" data-delta="-1" aria-label="${t("remove_aria", { name: pName(product) })}">−</button>
            <strong>${quantity}</strong>
            <button type="button" data-qty="${product.id}" data-delta="1" aria-label="${t("addone_aria", { name: pName(product) })}">+</button>
          </div>
        </div>
      `
    )
    .join("");

  cartItems.innerHTML = menuLinesHtml + productLinesHtml;
}

function openCart() {
  closeProductModal();
  setCheckoutFormVisible(cart.size > 0 || menuCart.length > 0);
  cartPanel.classList.add("open");
  scrim.classList.add("open");
}

function closeCart() {
  cartPanel.classList.remove("open");
  if (!productModal.classList.contains("open")) scrim.classList.remove("open");
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((button) => button.classList.remove("active"));
    tab.classList.add("active");
    renderProducts(tab.dataset.filter);
  });
});

// ── Menus composables (plat + boisson sans alcool + donut, prix menu fixe) ──
// Chaque menu part au paiement éclaté en ses 3 vrais produits (stock + CA
// justes), avec une étiquette menu_group/menu_label que create-checkout
// regroupe en 1 seule ligne « Menu » sur la facture Stripe.
const MENU_FORMULAS = [
  { id: "menu-pizza", label: "Menu Pizza", price: 14.9, platCategory: "pizzas" },
  { id: "menu-panwich", label: "Menu Panwich", price: 14.9, platCategory: "panwichs" },
  { id: "menu-croque", label: "Menu Croque", price: 14.9, platIds: ["croque"] },
  { id: "menu-pincee", label: "Menu Pincée", price: 13.9, platCategory: "pizza-pincees" },
  { id: "menu-quiche", label: "Menu Quiche", price: 12.9, platCategory: "quiches" },
];
const MENU_DRINK_CATEGORIES = ["eaux", "softs", "jus"];
const MENU_DONUT_IDS = ["donut-speculoos", "donut-lion"];

const menuCart = []; // { uid, formulaId, label, price, qty, plat, boisson, donut }
let menuComposerState = { formulaId: MENU_FORMULAS[0].id, plat: null, boisson: null, donut: null };
const menuComposer = document.querySelector("[data-menu-composer]");

function round2(n) {
  return Math.round(n * 100) / 100;
}
function currentMenuFormula() {
  return MENU_FORMULAS.find((f) => f.id === menuComposerState.formulaId) || MENU_FORMULAS[0];
}
function menuPlats(formula) {
  if (formula.platIds) return formula.platIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  return products.filter((p) => p.category === formula.platCategory);
}
function menuDrinks() {
  return products.filter((p) => MENU_DRINK_CATEGORIES.includes(p.category) && !p.alcohol);
}
function menuDonuts() {
  return MENU_DONUT_IDS.map((id) => products.find((p) => p.id === id)).filter(Boolean);
}
// Répartit le prix menu sur les 3 composants (proportionnel au prix catalogue)
// pour un stock et un CA justes ; la somme des 3 = prix menu exact.
function allocateMenuPrices(formula, plat, boisson, donut) {
  const sep = plat.price + boisson.price + donut.price;
  const f = sep > 0 ? formula.price / sep : 0;
  const dr = round2(boisson.price * f);
  const dn = round2(donut.price * f);
  const pl = round2(formula.price - dr - dn);
  return { plat: pl, boisson: dr, donut: dn };
}
function menuUnitFor(slot) {
  return slot === "plat" ? menuPlats(currentMenuFormula()) : slot === "boisson" ? menuDrinks() : menuDonuts();
}

function renderMenuComposer() {
  if (!menuComposer) return;
  const picker = menuComposer.querySelector("[data-menu-picker]");
  if (picker) {
    picker.innerHTML = MENU_FORMULAS.map(
      (f) =>
        `<button type="button" class="menu-pill ${f.id === menuComposerState.formulaId ? "active" : ""}" data-menu-formula="${f.id}">${f.label} <span>${formatPrice(f.price)}</span></button>`
    ).join("");
  }
  ["plat", "boisson", "donut"].forEach((slot) => renderMenuSlot(slot));
  updateMenuComposerSummary();
}
function renderMenuSlot(slot) {
  if (!menuComposer) return;
  const box = menuComposer.querySelector(`[data-menu-slot="${slot}"] .menu-options`);
  if (!box) return;
  box.innerHTML = menuUnitFor(slot)
    .map((p) => {
      const selected = menuComposerState[slot]?.id === p.id;
      return `<button type="button" class="menu-opt ${selected ? "selected" : ""}" data-menu-pick="${slot}" data-menu-pick-id="${p.id}">${pName(p)}<span class="menu-opt-price">${formatPrice(p.price)}</span></button>`;
    })
    .join("");
}
function updateMenuComposerSummary() {
  if (!menuComposer) return;
  const f = currentMenuFormula();
  const s = menuComposerState;
  const done = s.plat && s.boisson && s.donut;
  const totalEl = menuComposer.querySelector("[data-menu-total]");
  const sepEl = menuComposer.querySelector("[data-menu-separate]");
  const saveEl = menuComposer.querySelector("[data-menu-save]");
  const addBtn = menuComposer.querySelector("[data-menu-add]");
  if (totalEl) totalEl.textContent = formatPrice(f.price);
  if (done) {
    const sep = s.plat.price + s.boisson.price + s.donut.price;
    const save = round2(sep - f.price);
    if (sepEl) sepEl.textContent = formatPrice(sep);
    if (saveEl) saveEl.textContent = save > 0 ? t("menu_save", { amount: formatPrice(save) }) : "";
    if (addBtn) {
      addBtn.disabled = false;
      addBtn.textContent = t("menu_add_btn", { price: formatPrice(f.price) });
    }
  } else {
    if (sepEl) sepEl.textContent = "—";
    if (saveEl) saveEl.textContent = "";
    if (addBtn) {
      addBtn.disabled = true;
      addBtn.textContent = t("menu_add_pending");
    }
  }
}
function setMenuFormula(formulaId) {
  menuComposerState = { formulaId, plat: null, boisson: null, donut: null };
  renderMenuComposer();
}
function pickMenuOption(slot, id) {
  menuComposerState[slot] = menuUnitFor(slot).find((p) => p.id === id) || null;
  renderMenuSlot(slot);
  updateMenuComposerSummary();
}
function openMenuComposer() {
  closeProductModal();
  renderMenuComposer();
  menuComposer?.classList.add("open");
  scrim.classList.add("open");
  if (typeof recordProductClick === "function") {
    recordProductClick({ id: "menu-module", name: "Module Menu", category: "menu" });
  }
}
function closeMenuComposer() {
  menuComposer?.classList.remove("open");
  if (!productModal.classList.contains("open") && !cartPanel.classList.contains("open")) {
    scrim.classList.remove("open");
  }
}
function addComposedMenuToCart() {
  const f = currentMenuFormula();
  const s = menuComposerState;
  if (!s.plat || !s.boisson || !s.donut) return;
  const same = menuCart.find(
    (l) => l.formulaId === f.id && l.plat.id === s.plat.id && l.boisson.id === s.boisson.id && l.donut.id === s.donut.id
  );
  if (same) {
    same.qty += 1;
  } else {
    menuCart.push({
      uid: `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      formulaId: f.id,
      label: f.label,
      price: f.price,
      qty: 1,
      plat: s.plat,
      boisson: s.boisson,
      donut: s.donut,
    });
  }
  closeMenuComposer();
  renderCart();
  openCart();
  showCartToast(t("menu_added", { name: f.label }));
}
function changeMenuQty(uid, delta) {
  const line = menuCart.find((l) => l.uid === uid);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) menuCart.splice(menuCart.indexOf(line), 1);
  renderCart();
}
function removeMenuLine(uid) {
  const i = menuCart.findIndex((l) => l.uid === uid);
  if (i >= 0) menuCart.splice(i, 1);
  renderCart();
}
// Éclate le panier-menus en lignes produit (prix alloué) pour le paiement,
// le stock et l'email : 1 ligne par ingrédient, étiquetée menu_group/menu_label.
function expandMenuCheckoutItems() {
  const out = [];
  menuCart.forEach((line) => {
    const f = MENU_FORMULAS.find((m) => m.id === line.formulaId) || line;
    const alloc = allocateMenuPrices(f, line.plat, line.boisson, line.donut);
    [
      [line.plat, alloc.plat],
      [line.boisson, alloc.boisson],
      [line.donut, alloc.donut],
    ].forEach(([prod, price]) => {
      out.push({
        product_id: prod.id,
        name: prod.name,
        category: prod.category,
        price,
        quantity: line.qty,
        total: round2(price * line.qty),
        alcohol: false,
        menu_group: line.uid,
        menu_label: line.label,
      });
    });
  });
  return out;
}
function menuCartTotalPrice() {
  return menuCart.reduce((sum, l) => sum + l.price * l.qty, 0);
}
function menuCartTotalQuantity() {
  return menuCart.reduce((sum, l) => sum + l.qty, 0);
}

// Câblage des interactions menus (délégation).
document.addEventListener("click", (event) => {
  const openBtn = event.target.closest("[data-open-composer]");
  if (openBtn) {
    event.preventDefault();
    openMenuComposer();
    return;
  }
  const closeBtn = event.target.closest("[data-menu-close]");
  if (closeBtn) {
    event.preventDefault();
    closeMenuComposer();
    return;
  }
  const formulaBtn = event.target.closest("[data-menu-formula]");
  if (formulaBtn) {
    event.preventDefault();
    setMenuFormula(formulaBtn.dataset.menuFormula);
    return;
  }
  const pickBtn = event.target.closest("[data-menu-pick]");
  if (pickBtn) {
    event.preventDefault();
    pickMenuOption(pickBtn.dataset.menuPick, pickBtn.dataset.menuPickId);
    return;
  }
  const addBtn = event.target.closest("[data-menu-add]");
  if (addBtn) {
    event.preventDefault();
    addComposedMenuToCart();
    return;
  }
  const qtyBtn = event.target.closest("[data-menu-qty]");
  if (qtyBtn) {
    event.preventDefault();
    changeMenuQty(qtyBtn.dataset.menuQty, Number(qtyBtn.dataset.menuDelta));
    return;
  }
  const removeBtn = event.target.closest("[data-menu-remove]");
  if (removeBtn) {
    event.preventDefault();
    removeMenuLine(removeBtn.dataset.menuRemove);
    return;
  }
});

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const quantityButton = event.target.closest("[data-qty]");
  const featuredImageButton = event.target.closest("[data-featured-image]");
  const featuredDeltaButton = event.target.closest("[data-featured-delta]");
  const featuredAddButton = event.target.closest("[data-featured-add]");
  const featuredCard = event.target.closest("[data-featured-card]");
  const productCard = event.target.closest("[data-product-card]");
  const packPersonButton = event.target.closest("[data-pack-person]");
  const packAddButton = event.target.closest("[data-pack-add]");

  if (packPersonButton) {
    event.preventDefault();
    event.stopPropagation();
    const product = products.find((item) => item.id === packPersonButton.dataset.packPerson);
    if (product) {
      packPersons[product.id] = clampPackPersons(product, getPackPersons(product) + Number(packPersonButton.dataset.packPersonDelta));
      rerenderPackCard(product);
    }
    return;
  }

  if (packAddButton) {
    event.preventDefault();
    event.stopPropagation();
    setPackPersonsInCart(packAddButton.dataset.packAdd);
    return;
  }

  if (addButton) {
    event.preventDefault();
    event.stopPropagation();
    addToCart(addButton.dataset.add);
    return;
  }

  if (featuredAddButton) {
    event.preventDefault();
    event.stopPropagation();
    addToCart(featuredAddButton.dataset.featuredAdd, featuredState.quantity);
    return;
  }

  if (productCard && !event.target.closest("button")) {
    const product = products.find((item) => item.id === productCard.dataset.productCard);
    if (product && product.scalable) return;
    recordProductClick(product);
    openProductModal(productCard.dataset.productCard);
  }
  if (quantityButton) updateQuantity(quantityButton.dataset.qty, Number(quantityButton.dataset.delta));
  if (featuredImageButton) {
    featuredState.activeImage = featuredImageButton.dataset.featuredImage;
    if (productModal.classList.contains("open")) {
      const modalProduct = products.find((product) => product.id === featuredState.productId);
      productModalContent.innerHTML = renderProductModal(modalProduct);
    } else {
      renderProducts(document.querySelector("[data-filter].active")?.dataset.filter || "all");
    }
  }
  if (featuredDeltaButton) {
    const modalProduct = products.find((product) => product.id === featuredState.productId);
    const maxQuantity = modalProduct ? Math.max(1, getProductStock(modalProduct.id)) : 1;
    featuredState.quantity = Math.min(maxQuantity, Math.max(1, featuredState.quantity + Number(featuredDeltaButton.dataset.featuredDelta)));
    document.querySelector("[data-featured-quantity]").textContent = featuredState.quantity;
  }
  if (featuredCard && !event.target.closest("button")) {
    const product = products.find((item) => item.id === featuredCard.dataset.featuredCard);
    recordProductClick(product);
    openProductModal(featuredCard.dataset.featuredCard);
  }
});

document.querySelectorAll("[data-cart-open]").forEach((button) => button.addEventListener("click", openCart));
document.querySelectorAll("[data-cart-close]").forEach((button) => button.addEventListener("click", closeCart));
document.querySelectorAll("[data-product-modal-close]").forEach((button) => button.addEventListener("click", closeProductModal));
// Le bouton se verrouille pendant tout l'envoi. Mesure du 6 octobre a 15h00 :
// un client a tape deux fois en une seconde et la commande est partie DEUX FOIS
// (pay_click + checkout + pay_ok_card a 15:00:07 puis a 15:00:08). En carte le
// doublon est reste invisible — une session Stripe gagne, l'autre est perdue —
// mais en especes createCashOrder aurait cree deux vraies commandes, deux
// notifications, et retire le stock deux fois.
// Le drapeau arrete le deuxieme appui meme si le navigateur ignore « disabled »
// sur un appui deja parti ; « disabled » sert surtout a le montrer au client.
let envoiCommandeEnCours = false;
document.querySelector("[data-checkout]").addEventListener("click", async () => {
  if (envoiCommandeEnCours) return;
  envoiCommandeEnCours = true;
  checkoutButton.disabled = true;
  try {
    await checkoutCart();
  } finally {
    // Sur un depart reussi la page change ; ce deverrouillage ne sert que
    // lorsqu'on reste sur place, apres un refus de validation par exemple.
    envoiCommandeEnCours = false;
    checkoutButton.disabled = false;
  }
});

if (promoApplyButton) {
  promoApplyButton.addEventListener("click", applyPromoCode);
}
if (promoBanner) {
  promoBanner.addEventListener("click", applyWelcomeFromBanner);
}
["name", "phone", "address"].forEach((champ) => {
  const input = checkoutForm.elements[champ];
  // Sans ceci, le bouton garderait « Complétez vos coordonnées » alors que le
  // client vient de tout remplir.
  if (input) input.addEventListener("input", renderCart);
});

if (phoneInput) {
  // Dès que le téléphone est renseigné, on applique automatiquement le code
  // déjà saisi (ex : cliqué depuis le bandeau) — plus besoin de reclíquer.
  phoneInput.addEventListener("change", () => {
    if (!appliedPromo && promoInput && promoInput.value.trim()) applyPromoCode();
  });
}
if (geoLocateButton) {
  geoLocateButton.addEventListener("click", useMyLocation);
}
if (addressInput) {
  // Saisie manuelle de l'adresse : le pin GPS auto n'est plus fiable.
  addressInput.addEventListener("input", () => {
    geoCoords = null;
  });
}
if (promoInput) {
  // Toute modification du code invalide la remise déjà appliquée : il faut
  // recliquer sur « Appliquer » pour la revalider (évite un total incohérent).
  promoInput.addEventListener("input", () => {
    if (appliedPromo) {
      resetPromo();
      renderCart();
    }
  });
  promoInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      applyPromoCode();
    }
  });
}

document.querySelectorAll("[data-upsell-continue], [data-upsell-skip]").forEach((btn) =>
  btn.addEventListener("click", () => {
    closeUpsell();
    setCheckoutFormVisible(true);
  })
);
upsellModal.addEventListener("click", (event) => {
  if (event.target === upsellModal) {
    closeUpsell();
    setCheckoutFormVisible(true);
  }
});

// Saut brut de 12 000 px quand le lien est en bas de page sur mobile : le
// client ne comprend pas où il a atterri. Un défilement doux garde le repère.
// Un lien d'ancre vers une section DEJA visible ne fait rien bouger : le client
// en conclut que le bouton est casse et reclique. Mesure dans les
// enregistrements Clarity : 25 des 38 clics morts d'une semaine sont de ce
// type, dont une session a sept clics d'affilee sur le meme bouton.
// Quand le defilement ne changerait rien, on fait clignoter la cible : il se
// passe quelque chose, donc le bouton a repondu.
function signalerCible(cible) {
  cible.classList.remove("just-reached");
  void cible.offsetWidth; // force le redemarrage de l'animation
  cible.classList.add("just-reached");
  window.setTimeout(() => cible.classList.remove("just-reached"), 1100);
}

function allerAuCatalogue() {
  const section = document.getElementById("catalogue");
  if (!section) return;

  // « Catalogue » ramene au choix des familles plutot que de laisser le client
  // dans celle qu'il visitait sans comprendre pourquoi rien ne bouge.
  const sortiDUneFamille = Boolean(currentFamily || fullCatalogueOpen);
  if (sortiDUneFamille) closeFamily();

  // On vise le MENU des familles, pas le titre de la section. Viser le titre
  // ne bougeait rien quand il etait deja en haut de l'ecran — mesure du
  // 3 octobre : « Catalogue » et « Voir la boutique » recoltaient encore
  // 5 clics morts chacun malgre le clignotement. Le menu est ~340 px plus
  // bas, donc le defilement a toujours quelque chose a faire, et il amene
  // les produits a l'ecran au lieu d'un intitule.
  const menu = document.querySelector("[data-family-menu]");
  const cible = menu && !menu.classList.contains("hidden") ? menu : section;

  const haut = Math.round(cible.getBoundingClientRect().top);
  if (Math.abs(haut) > 8) {
    cible.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (!sortiDUneFamille) signalerCible(cible);
}

document.querySelectorAll('[href="#catalogue"]').forEach((lien) => {
  lien.addEventListener("click", (event) => {
    event.preventDefault();
    allerAuCatalogue();
  });
});

// Lien direct vers un produit : epicerieducoin.fr/?p=<identifiant>#catalogue
//
// Les 55 lignes du flux Google Shopping et du catalogue Meta pointent vers
// cette adresse depuis la mise en service du flux, mais RIEN ne lisait le
// parametre : le client qui cliquait sur l'annonce d'une pizza chorizo
// atterrissait devant les sept bandes familles et devait la retrouver seul.
// On ouvre sa famille, on amene sa carte au centre de l'ecran et on la fait
// clignoter — meme signal que partout ailleurs sur le site.
// ATTENTION au moment ou cette fonction s'execute. Premiere version, le
// 5 octobre : elle attendait la fin du chargement du stock, puis reorganisait
// la page. Mesure du 15 octobre sur le site en ligne, a l'arrivee d'une
// annonce : UN saut de mise en page de 0,946 a 1 085 ms, contre 0,074 sur la
// page d'accueil. Au-dessus de 0,25 c'est juge mauvais. Le client voyait la
// page se remettre en ordre sous son doigt une seconde apres l'ouverture, et
// Gael l'a constate lui-meme depuis son telephone.
//
// La cause : remplacer le menu des familles (1 176 px) par la grille pousse
// tout ce qui suit. Le remede n'est pas d'animer, c'est de le faire AVANT le
// premier affichage — la page arrive alors deja rangee, il n'y a aucun saut.
// Pour les produits crees depuis l'admin, qui n'arrivent qu'apres un
// aller-retour avec la base, on bascule quand meme la vue tout de suite : le
// changement de structure est passe, seul le contenu de la grille se remplit.
//
// CORRECTIF DU 12 NOVEMBRE. La version precedente marquait la cible comme
// atteinte AVANT d'avoir cherche la carte, et renvoyait « true » meme quand
// elle ne la trouvait pas :
//
//     cibleProduitFaite = true;              // <- des maintenant
//     const carte = document.querySelector(...);
//     if (!carte) return true;               // <- mensonge
//
// Consequence : le deuxieme essai, celui qui tourne apres le chargement du
// stock, repartait aussitot sans rien tenter (« cibleProduitFaite » etait deja
// vrai). Un seul echec, pour n'importe quelle raison — grille pas encore
// redessinee, produit arrive de l'admin, redessin tardif des promos — et le
// client restait sur une page ouverte sans jamais voir le produit de l'annonce.
// Il n'y avait aucune trace de l'echec : la fonction annoncait un succes.
//
// Desormais : on ne marque « fait » qu'une fois la carte REELLEMENT a l'ecran,
// verifiee au rectangle, et on reessaie tant que la grille bouge.
let cibleProduitFaite = false;
let vueOuvertePourCible = false;
// La famille du produit a deja ete ouverte : inutile de rebasculer la vue a
// chaque nouvel essai, ce qui provoquerait un saut de mise en page par essai.
let familleOuvertePourCible = false;

function identifiantCible() {
  return new URLSearchParams(window.location.search).get("p");
}

/** Le produit annonce est-il connu du catalogue a cet instant ? */
function cibleConnue() {
  const id = identifiantCible();
  return Boolean(id) && products.some((item) => item.id === id);
}

/**
 * La carte est-elle vraiment visible ? Un rectangle de hauteur nulle veut dire
 * que la carte existe dans le document mais n'est pas encore dessinee (image
 * pas chargee, conteneur replie) : le defilement irait alors n'importe ou.
 */
function carteEnVue(carte) {
  const r = carte.getBoundingClientRect();
  if (!r.height) return false;
  return r.bottom > 0 && r.top < window.innerHeight;
}

/** Premier passage, synchrone, avant le premier affichage. */
function preparerCibleProduit() {
  const id = identifiantCible();
  if (!id) return;

  // Les annonces pointent vers ...?p=xxx#catalogue. Le navigateur saute sur
  // l'ancre au chargement, puis notre defilement se bat avec le sien. On retire
  // l'ancre : le parametre suffit, et le client garde une adresse propre.
  if (window.location.hash === "#catalogue") {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  if (ouvrirProduitCible()) return;

  // La famille est deja ouverte, la carte n'etait juste pas encore dessinee :
  // surtout ne pas basculer sur le catalogue complet par-dessus.
  if (familleOuvertePourCible) return;

  // Produit inconnu a ce stade : c'est un produit cree depuis l'admin, il
  // n'arrivera qu'apres l'aller-retour avec la base. On bascule quand meme la
  // vue MAINTENANT, avant le premier affichage. Le gros du saut vient de la
  // disparition du menu des familles ; une fois ce changement passe, il ne
  // restera que la grille qui se remplit.
  vueOuvertePourCible = true;
  openFullCatalogue({ defilement: false });
}

/** Ouvre la famille du produit et amene sa carte a l'ecran. Idempotent. */
function ouvrirProduitCible() {
  const id = identifiantCible();
  if (!id || cibleProduitFaite) return cibleProduitFaite;

  // Produit retire du catalogue depuis que l'annonce est partie : on laisse le
  // client sur l'accueil plutot que de le planter devant une famille vide.
  const produit = products.find((item) => item.id === id);
  if (!produit) return false;

  // On ouvre toujours la FAMILLE du produit, meme si la vue « tout le
  // catalogue » a ete basculee plus haut en attendant. Essai du 15 octobre :
  // laisser le client dans le catalogue complet posait sa carte a 11 283 px
  // dans une page de 15 372 px — un defilement qu'aucun redessin ne survivait.
  // La famille tient en une poignee de cartes, la cible est atteignable.
  // Une seule fois : rebasculer la vue a chaque essai rejouerait le saut de
  // mise en page qu'on a passe trois jours a supprimer en octobre.
  if (!familleOuvertePourCible) {
    const famille = FAMILIES.find(
      (item) => !item.composer && item.cats.includes(produit.category)
    );
    // « defilement: false » : on vise la carte, pas la barre de retour. Sans ca
    // les deux defilements se battent.
    if (famille && familyProducts(famille).length) {
      openFamily(famille.key, { defilement: false });
      familleOuvertePourCible = true;
    } else if (!vueOuvertePourCible) {
      openFullCatalogue({ defilement: false });
    }
  }

  // Pas de carte dans le document : on renvoie false, et le prochain essai
  // retentera. C'est tout le correctif — l'ancienne version renvoyait true ici
  // et condamnait le lien pour le reste de la visite.
  const carte = document.querySelector(`[data-product-card="${CSS.escape(id)}"]`);
  if (!carte) return false;

  // Defilement immediat, pas anime : le navigateur interne de Facebook
  // interrompt volontiers un defilement doux lance au chargement.
  carte.scrollIntoView({ block: "center" });

  // Et on VERIFIE. getBoundingClientRect force le calcul de la mise en page,
  // donc on lit la position reelle apres defilement, pas une intention.
  if (!carteEnVue(carte)) return false;

  cibleProduitFaite = true;
  window.setTimeout(() => signalerCible(carte), 260);
  garderCibleEnVue(id);
  return true;
}

/**
 * Reessaie d'amener la carte a l'ecran tant que la grille se stabilise.
 * Le stock, les promos, les packs, les plus commandes et les produits de
 * l'admin arrivent chacun a leur rythme et redessinent la grille ; la carte
 * visee peut n'exister qu'au bout de plusieurs secondes sur un telephone en
 * 4G. Essais toutes les 200 ms pendant 8 s : une recherche de selecteur et un
 * rectangle par essai, c'est negligeable.
 */
function reessayerCibleProduit(dureeMs = 8000) {
  if (cibleProduitFaite || !identifiantCible()) return;
  const fin = Date.now() + dureeMs;

  // Si le client prend la main, on arrete. Rien n'agace plus qu'une page qui
  // vous ramene de force ou vous ne voulez plus etre. On ecoute le doigt, la
  // molette et le clavier, PAS l'evenement « scroll » : notre propre
  // scrollIntoView le declenche aussi et on s'arreterait soi-meme.
  let repris = false;
  const mainPrise = () => {
    repris = true;
  };
  const options = { passive: true, once: true };
  window.addEventListener("touchstart", mainPrise, options);
  window.addEventListener("wheel", mainPrise, options);
  window.addEventListener("keydown", mainPrise, options);

  const tenter = () => {
    if (cibleProduitFaite || repris) return;
    if (ouvrirProduitCible()) return;
    if (Date.now() < fin) {
      window.setTimeout(tenter, 200);
      return;
    }
    // Abandon. On ne laisse pas le client devant une vue ouverte pour rien :
    // s'il n'y a pas de famille ouverte sur laquelle se rabattre, retour a
    // l'accueil. Et on laisse une trace dans la console — un lien d'annonce
    // qui echoue doit etre constatable, pas silencieux.
    console.warn("Lien d'annonce : produit introuvable a l'ecran", identifiantCible());
    if (vueOuvertePourCible && !familleOuvertePourCible) closeFamily();
  };
  window.setTimeout(tenter, 200);
}

// Les promos, le stock et les plus commandes arrivent chacun a leur rythme et
// redessinent la grille. Chaque redessin detruit la carte qu'on visait et
// ramenait le client en haut de page — teste le 15 octobre sur la pizza
// chorizo : position 0 alors que sa carte etait a 11 670 px. On remet la carte
// a l'ecran apres chaque redessin, le temps que la page se stabilise.
function garderCibleEnVue(id) {
  if (!grid || typeof MutationObserver !== "function") return;
  const observateur = new MutationObserver(() => {
    const carte = document.querySelector(`[data-product-card="${CSS.escape(id)}"]`);
    if (!carte) return;
    const r = carte.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) carte.scrollIntoView({ block: "center" });
  });
  observateur.observe(grid, { childList: true });
  window.setTimeout(() => observateur.disconnect(), 5000);
}

// Le bandeau des services et l'image d'accueil ne sont pas des liens, mais ils
// se font cliquer : 8 clics morts dessus en une semaine. On les envoie vers le
// catalogue plutot que de ne rien faire.
// Le bandeau des services, lui, n'avait jamais ete cable malgre ce commentaire :
// seules l'image et sa legende l'etaient. « Commander a l'avance » recoltait
// encore une vingtaine de clics morts par semaine (mesure du 13 octobre).
document.querySelector(".hero-cover")?.addEventListener("click", allerAuCatalogue);
document.querySelector(".hero-note")?.addEventListener("click", allerAuCatalogue);
document.querySelector(".service-strip")?.addEventListener("click", allerAuCatalogue);

// Les trois cartes « Par ou commencer ? » ressemblent a des boutons mais seul
// le bouton du bas repond. Un client venu d'une publicite a tape « Le + malin »
// le 21 octobre : rien ne s'est passe. Meme famille que le bandeau des
// services. On fait repondre toute la carte, en declenchant son propre bouton.
document.querySelectorAll(".door").forEach((carte) => {
  carte.addEventListener("click", (event) => {
    if (event.target.closest("button, a")) return;
    carte.querySelector("button, a")?.click();
  });
});

// Un appel est une vraie vente, et personne ne le voyait. Le 18 octobre, un
// client arrive par une publicite Facebook a rempli tout le formulaire, n'a pas
// trouve le paiement en especes (alors replie), a renonce et a TELEPHONE pour
// commander. Il l'a dit lui-meme a Gael. Cote outils : Meta affichait zero
// achat, le tunnel zero commande. La vente etait invisible partout.
// On envoie donc un evenement « Lead » au clic sur le numero : Meta apprend que
// ses publicites produisent des appels, et on peut enfin les compter.
document.addEventListener("click", (event) => {
  if (!event.target.closest('a[href^="tel:"]')) return;
  metaTrack("Lead", { content_name: "appel_telephone" });
});

document.querySelectorAll('[href="#livraison"]').forEach((lien) => {
  lien.addEventListener("click", (event) => {
    const cible = document.getElementById("livraison");
    if (!cible) return;
    event.preventDefault();
    const haut = Math.round(cible.getBoundingClientRect().top);
    if (Math.abs(haut) > 8) cible.scrollIntoView({ behavior: "smooth", block: "start" });
    else signalerCible(cible);
  });
});

document.querySelectorAll('[href="#packs"]').forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openFamily("packs");
  });
});

// Les 3 cartes de services ressemblent à des boutons : Clarity remonte des
// clics morts dessus. On les envoie vers le catalogue plutôt que de ne rien
// faire.
document.querySelectorAll(".service-strip article").forEach((card) => {
  card.addEventListener("click", allerAuCatalogue);
});

// Inscription newsletter (double opt-in côté Supabase).
const newsletterForm = document.querySelector("[data-newsletter-form]");
if (newsletterForm) {
  const newsletterMessage = newsletterForm.querySelector("[data-newsletter-message]");
  const newsletterConsent = newsletterForm.querySelector("[data-newsletter-consent]");

  // Le message ne sert à rien s'il est hors écran : sur mobile le clavier ou le
  // bas de page peuvent le masquer, on le ramène dans la vue.
  function showNewsletterMessage(text, kind) {
    newsletterMessage.textContent = text;
    newsletterMessage.classList.add(kind);
    const box = newsletterMessage.getBoundingClientRect();
    if (box.top < 0 || box.bottom > window.innerHeight) {
      newsletterMessage.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }

  newsletterForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = newsletterForm.email.value.trim();
    const consent = newsletterForm.consent.checked;
    const submitButton = newsletterForm.querySelector("button[type='submit']");

    newsletterMessage.classList.remove("is-error", "is-success");
    newsletterConsent.classList.remove("is-flagged");

    if (!email) {
      showNewsletterMessage(t("news_need_email"), "is-error");
      newsletterForm.email.focus();
      return;
    }
    if (!consent) {
      showNewsletterMessage(t("news_need_consent"), "is-error");
      newsletterConsent.classList.add("is-flagged");
      return;
    }

    submitButton.disabled = true;
    try {
      const result = await window.subscribeNewsletter(email, consent, "shop_footer");
      if (result && result.ok) {
        const done = result.status === "already_confirmed"
          ? t("news_already")
          : t("news_almost");
        newsletterForm.reset();
        showNewsletterMessage(done, "is-success");
      } else {
        const reason = result && result.error === "invalid_email"
          ? t("news_invalid")
          : t("news_fail");
        showNewsletterMessage(reason, "is-error");
      }
    } catch (error) {
      console.warn(error);
      showNewsletterMessage(t("news_error"), "is-error");
    } finally {
      submitButton.disabled = false;
    }
  });
}

window.addEventListener("focus", refreshStockThenShop);
window.addEventListener(STOCK_EVENT, refreshShopFromStock);
window.addEventListener("pageshow", refreshStockThenShop);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshStockThenShop();
});

// Retour depuis Stripe avec paiement annulé : on restaure le panier conservé
// dans localStorage avant la redirection, pour que le client puisse réessayer.
function restoreCartIfPaymentCancelled() {
  if (!new URLSearchParams(window.location.search).has("paiement")) return;

  let pending = null;
  let pendingMenus = null;
  try {
    pending = JSON.parse(localStorage.getItem("epicerie-pending-cart") || "null");
    pendingMenus = JSON.parse(localStorage.getItem("epicerie-pending-menus") || "null");
  } catch (error) {
    console.warn(error);
  }

  const hasPending = (Array.isArray(pending) && pending.length) || (Array.isArray(pendingMenus) && pendingMenus.length);

  if (hasPending) {
    cart.clear();
    (Array.isArray(pending) ? pending : []).forEach((entry) => {
      const product = products.find((item) => item.id === entry.id);
      if (product) cart.set(product.id, { product, quantity: entry.quantity });
    });

    menuCart.length = 0;
    (Array.isArray(pendingMenus) ? pendingMenus : []).forEach((entry) => {
      const formula = MENU_FORMULAS.find((f) => f.id === entry.formulaId);
      const plat = products.find((p) => p.id === entry.plat);
      const boisson = products.find((p) => p.id === entry.boisson);
      const donut = products.find((p) => p.id === entry.donut);
      if (formula && plat && boisson && donut) {
        menuCart.push({
          uid: `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
          formulaId: formula.id,
          label: formula.label,
          price: formula.price,
          qty: Math.max(1, Number(entry.qty) || 1),
          plat,
          boisson,
          donut,
        });
      }
    });

    renderCart();
    refreshAddButtons();
    openCart();
    cartMessage.textContent = t("msg_payment_cancelled");
  }

  localStorage.removeItem("epicerie-pending-cart");
  localStorage.removeItem("epicerie-pending-menus");
  history.replaceState(null, "", window.location.pathname);
}

// Visites boutique : on compte chaque arrivée (QR du flyer ou accès direct),
// une fois par session (dédupe sessionStorage). Si l'URL contient ?src=qr on
// tague la source 'qr', sinon 'direct', puis on nettoie l'URL.
function trackVisit() {
  const params = new URLSearchParams(window.location.search);
  const source = params.get("src") === "qr" ? "qr" : "direct";

  if (!sessionStorage.getItem("epicerie-visit-counted")) {
    sessionStorage.setItem("epicerie-visit-counted", "1");
    logQrScan(source).catch((error) => console.warn(error));
  }

  if (params.has("src")) {
    params.delete("src");
    const query = params.toString();
    history.replaceState(null, "", window.location.pathname + (query ? `?${query}` : ""));
  }
}

// Appelé par i18n.js quand la langue change : on re-rend tout le contenu
// dynamique (cartes produits, panier, indice de livraison) dans la langue active.
window.onI18nChange = function () {
  renderFamilyMenu();
  if (currentFamily) {
    document.querySelector("[data-family-current]").textContent = tFamily(currentFamily.key);
  } else if (fullCatalogueOpen) {
    document.querySelector("[data-family-current]").textContent = t("family_all_title");
  }
  renderProducts(document.querySelector("[data-filter].active")?.dataset.filter || "all");
  renderCart();
  renderDeliveryClosuresHint();
  updateCheckoutOptionsRecap();
};

async function loadPromos() {
  if (typeof listPromos !== "function") return;
  try {
    activePromos = await listPromos();
  } catch {
    activePromos = [];
  }
  renderProducts(document.querySelector("[data-filter].active")?.dataset.filter || "all");
}

async function loadUpsell() {
  if (typeof listUpsell !== "function") return;
  try {
    const list = await listUpsell();
    upsellConfig = Array.isArray(list) ? list : [];
  } catch {
    upsellConfig = [];
  }
}

renderProducts();
// AVANT le premier affichage : si l'adresse porte ?p=, la page doit arriver
// deja ouverte sur le produit. Attendre le chargement du stock, c'est la
// reorganiser sous les yeux du client — 0,946 de saut mesure le 15 octobre.
// Couvre tous les produits du catalogue ; ceux de l'admin sont repris plus bas.
preparerCibleProduit();
renderCart();
setupDeliveryDateInput();
// On charge d'abord le stock central (réécrit tout le cache), PUIS les packs
// (qui injectent leur dispo calculée) pour éviter que le refresh ne l'écrase.
// Le réglage d'abord : il décide si les produits alcoolisés sont affichés.
loadShopSettings()
  .then(refreshStockThenShop)
  .then(loadCustomPacks)
  .then(loadExtraProducts)
  .then(loadTopSellers)
  // Apres le chargement, sinon les produits crees depuis l'admin ne sont pas
  // encore dans « products » et leur lien d'annonce ne trouverait rien.
  // « finally » plutot que « then » : si le stock ne repond pas, le lien doit
  // au moins fonctionner pour les produits du catalogue.
  .finally(() => {
    try {
      // Trois cas, et il faut les distinguer — l'ancienne version les
      // confondait tous les trois :
      //   1. la carte est a l'ecran -> fini ;
      //   2. le produit existe mais sa carte n'est pas encore dessinee ->
      //      on reessaie, surtout on ne ferme rien ;
      //   3. le produit est introuvable apres chargement : l'annonce pointe
      //      vers un article retire du catalogue -> on ramene l'accueil,
      //      sinon le client reste devant un catalogue ouvert pour rien.
      if (ouvrirProduitCible()) return;
      if (cibleConnue()) reessayerCibleProduit();
      else if (vueOuvertePourCible) closeFamily();
    } catch (error) {
      console.warn(error);
    }
  });
loadDeliveryClosures();
loadPromos();
loadUpsell();
trackVisit();
restoreCartIfPaymentCancelled();
