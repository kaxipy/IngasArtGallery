/* =====================================================
   EDIT YOUR SHOP HERE — brand, contacts and products
   ===================================================== */
const SETTINGS = {
  brand: "BRAND NAME HERE",
  whatsapp: "995555000000",          // mom's WhatsApp, digits only (country code first, no + or spaces)
  phoneDisplay: "+995 555 00 00 00",
  email: "EMAIL HERE",
  instagram: "INSTAGRAM LINK HERE",  // full link, e.g. https://instagram.com/yourpage
  address: "ADDRESS HERE",
  heroImage: "img/hero.jpg",         // empty = placeholder
  storyImage: "img/story.jpg"
};

/* To add a product: copy one block, change the values.
   image: path to a photo, e.g. "img/pearl-01.jpg" (empty = placeholder)
   sizes: list of sizes, e.g. ["30x40 cm","50x70 cm"]
   price: a number (e.g. 120 → shows "120 ₾") or text like "PRICE HERE" */
const PRODUCTS = [
  { id: 1, name: "PRODUCT NAME HERE", image: "img/pearl-white-frame.jpg", sizes: ["SIZE HERE"], price: "PRICE HERE" },
  { id: 2, name: "PRODUCT NAME HERE", image: "img/pink-flowers.jpg", sizes: ["SIZE HERE"], price: "PRICE HERE" },
  { id: 3, name: "PRODUCT NAME HERE", image: "img/black-flowers.jpg", sizes: ["SIZE HERE"], price: "PRICE HERE" },
  { id: 4, name: "PRODUCT NAME HERE", image: "img/pearl-gold-frame.jpg", sizes: ["SIZE HERE"], price: "PRICE HERE" },
  { id: 5, name: "PRODUCT NAME HERE", image: "img/pearl-heart.jpg", sizes: ["SIZE HERE"], price: "PRICE HERE" },
  { id: 6, name: "PRODUCT NAME HERE", image: "img/pearl-fan-small.jpg", sizes: ["SIZE HERE"], price: "PRICE HERE" }
];
