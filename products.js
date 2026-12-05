/* =====================================================
   EDIT YOUR SHOP HERE — brand, contacts and products
   Anything containing the word HERE is treated as "not set up yet".
   ===================================================== */
const SETTINGS = {
  brand: "Inga.K art ინგას გალერეა, ხელნაკეთი სურათები",
  address: "აღმაშენებლის გამზირი, Rustavi, Georgia, 3700",
  email: "inga.k.artgallery@gmail.com",
  phoneDisplay: "+995 555 43 27 00",   // text shown on the page

  /* ---- CONTACT CHANNELS (used by the "Contact the Artist" selector) ---- */
  whatsapp: "995555432700",            // digits only, country code first, no + or spaces
  phone: "995555432700",               // number for "Call" (digits only)
  messenger: "Inga.K.artgallery", // the name after facebook.com/ (e.g. "ingaart" from facebook.com/ingaart)
  viber: "995555432700",             // digits only, country code first, e.g. 995555000000

  /* ---- SOCIAL PROFILES (header + footer buttons, open in a new tab) ---- */
  facebook: "https://www.facebook.com/Inga.K.artgallery", // full link, e.g. https://www.facebook.com/yourpage
  instagram: "https://www.instagram.com/inga_k_art2025", // also used for Instagram messages

  /* ---- PHOTOS ---- */
  heroImage: "hero.jpg",
  storyImage: "story.jpg"
};

/* To add a product: copy one block, change the values.
   image: photo file name (empty = placeholder)
   sizes: list of sizes, e.g. ["30x40 cm","50x70 cm"]
   price: a number (e.g. 120 → shows "120 ₾") or text like "PRICE HERE" */
const PRODUCTS = [
  { id: 1, name: "PRODUCT NAME HERE", image: "pearl-white-frame.jpg", sizes: ["SIZE HERE"], price: "PRICE HERE" },
  { id: 2, name: "PRODUCT NAME HERE", image: "pink-flowers.jpg", sizes: ["SIZE HERE"], price: "PRICE HERE" },
  { id: 3, name: "PRODUCT NAME HERE", image: "black-flowers.jpg", sizes: ["SIZE HERE"], price: "PRICE HERE" },
  { id: 4, name: "PRODUCT NAME HERE", image: "pearl-gold-frame.jpg", sizes: ["SIZE HERE"], price: "PRICE HERE" },
  { id: 5, name: "PRODUCT NAME HERE", image: "pearl-heart.jpg", sizes: ["SIZE HERE"], price: "PRICE HERE" },
  { id: 6, name: "PRODUCT NAME HERE", image: "pearl-fan-small.jpg", sizes: ["SIZE HERE"], price: "PRICE HERE" }
];
