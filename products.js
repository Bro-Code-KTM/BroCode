/* BROCODE settings. Edit values between the quotes or after the colons, then commit. */
var SITE={
  whatsapp:"9779767564243",
  email:"thiprince69@gmail.com",
  instagram:"bro_code_ktm",
  promo:"Christmas sale: 25% off every piece. Cash on delivery, Kathmandu Valley only.",        /* banner text, e.g. "Winter sale: free delivery in Kathmandu." Empty hides it */
  promoCode:"",    /* e.g. "BRO10". Added to the top banner and to every WhatsApp order message */
  salePercent:25,  /* percent off every available item. 0 turns the sale off (also empty the promo line above) */
  ga:""            /* Google Analytics ID like "G-XXXXXXX" to see which items get order taps */
};
/* status: "" = available, "new", "sale" (also set old = the old price), "soldout", "archived" = hidden.
   Optional per product: "back":"brocode-21-back.jpg" adds a photo button, "more":["a.jpg","b.jpg"] adds extra photos, "video":"brocode-21.mp4" adds a Video button.
   To add a product, copy a line, give it the next code (21, 22...) and upload its photo with the same file name. */
var PRODUCTS=[
{"code": 1, "name": "Embroidered jeans", "section": "Unisex", "type": "Jeans", "size": "32", "price": 3500, "old": 0, "status": "soldout", "img": "brocode-1.jpg"},
{"code": 2, "name": "Flame patch jeans", "section": "Men", "type": "Jeans", "size": "32", "price": 3500, "old": 0, "status": "soldout", "img": "brocode-2.jpg"},
{"code": 3, "name": "Distressed jeans", "section": "Unisex", "type": "Jeans", "size": "30", "price": 3500, "old": 0, "status": "soldout", "img": "brocode-3.jpg"},
{"code": 4, "name": "Washed hoodie", "section": "Unisex", "type": "Hoodies", "size": "L", "price": 3500, "old": 0, "status": "soldout", "img": "brocode-4.jpg"},
{"code": 5, "name": "Striped rugby shirt", "section": "Men", "type": "T-shirts", "size": "M", "price": 2500, "old": 0, "status": "soldout", "img": "brocode-5.jpg"},
{"code": 6, "name": "Tribal print joggers", "section": "Unisex", "type": "Trousers", "size": "L", "price": 2500, "old": 0, "status": "soldout", "img": "brocode-6.jpg"},
{"code": 7, "name": "Plaid bleached jeans", "section": "Women", "type": "Jeans", "size": "28", "price": 5000, "old": 0, "status": "soldout", "img": "brocode-7.jpg"},
{"code": 8, "name": "Piped t-shirt", "section": "Unisex", "type": "T-shirts", "size": "M", "price": 2500, "old": 0, "status": "soldout", "img": "brocode-8.jpg"},
{"code": 9, "name": "Stitch crewneck", "section": "Men", "type": "Sweaters", "size": "L", "price": 2500, "old": 0, "status": "soldout", "img": "brocode-9.jpg"},
{"code": 10, "name": "Knit sweater", "section": "Unisex", "type": "Sweaters", "size": "M", "price": 2500, "old": 0, "status": "soldout", "img": "brocode-10.jpg"},
{"code": 11, "name": "Piped joggers", "section": "Men", "type": "Trousers", "size": "L", "price": 2500, "old": 0, "status": "soldout", "img": "brocode-11.jpg"},
{"code": 12, "name": "Track pants", "section": "Unisex", "type": "Trousers", "size": "M", "price": 2500, "old": 0, "status": "soldout", "img": "brocode-12.jpg"},
{"code": 13, "name": "Camo trousers", "section": "Unisex", "type": "Trousers", "size": "32", "price": 2500, "old": 0, "status": "soldout", "img": "brocode-13.jpg"},
{"code": 14, "name": "Tailored trousers", "section": "Women", "type": "Trousers", "size": "S", "price": 3000, "old": 0, "status": "soldout", "img": "brocode-14.jpg"},
{"code": 15, "name": "Tailored trousers", "section": "Men", "type": "Trousers", "size": "M", "price": 3000, "old": 0, "status": "soldout", "img": "brocode-15.jpg"},
{"code": 16, "name": "Plaid trousers", "section": "Women", "type": "Trousers", "size": "M", "price": 3000, "old": 0, "status": "soldout", "img": "brocode-16.jpg"},
{"code": 17, "name": "Black sneakers", "section": "Unisex", "type": "Shoes", "size": "42", "price": 8000, "old": 0, "status": "soldout", "img": "brocode-17.jpg"},
{"code": 18, "name": "Chelsea boots", "section": "Women", "type": "Shoes", "size": "38", "price": 8000, "old": 0, "status": "soldout", "img": "brocode-18.jpg"},
{"code": 19, "name": "Utility jacket", "section": "Men", "type": "Jackets", "size": "L", "price": 6000, "old": 0, "status": "soldout", "img": "brocode-19.jpg"},
{"code": 20, "name": "Pattern shirt jacket", "section": "Unisex", "type": "Jackets", "size": "M", "price": 7000, "old": 0, "status": "", "img": "brocode-20.jpg", "video": "brocode-20.mp4"},
{"code": 21, "name": "Floral zip hoodie", "section": "Women", "type": "Hoodies", "size": "S", "price": 3000, "old": 0, "status": "", "img": "brocode-21.jpg"},
{"code": 22, "name": "Colorblock cargo pants", "section": "Unisex", "type": "Trousers", "size": "L", "price": 4000, "old": 0, "status": "", "img": "brocode-22.jpg"},
{"code": 23, "name": "White frayed-waist jeans", "section": "Women", "type": "Jeans", "size": "M (waist 30)", "price": 3500, "old": 0, "status": "", "img": "brocode-23.jpg"},
{"code": 24, "name": "Leopard print shirt", "section": "Unisex", "type": "Shirts", "size": "L", "price": 3000, "old": 0, "status": "", "img": "brocode-24.jpg", "back": "brocode-24-back.jpg"},
{"code": 25, "name": "Olive chore jacket", "section": "Men", "type": "Jackets", "size": "L", "price": 2000, "old": 0, "status": "", "img": "brocode-25.jpg", "back": "brocode-25-back.jpg"},
{"code": 26, "name": "Two-tone work pants", "section": "Men", "type": "Trousers", "size": "L (waist 33)", "price": 3500, "old": 0, "status": "", "img": "brocode-26.jpg"},
{"code": 27, "name": "Check wool bomber", "section": "Men", "type": "Jackets", "size": "L", "price": 5000, "old": 0, "status": "soldout", "img": "brocode-27.jpg"},
{"code": 28, "name": "Reversible tiger jacket", "section": "Unisex", "type": "Jackets", "size": "L", "price": 10000, "old": 0, "status": "", "img": "brocode-28.jpg", "back": "brocode-28-back.jpg", "more": ["brocode-28-white.jpg","brocode-28-white-back.jpg"]},
{"code": 29, "name": "Navy hoodie", "section": "Unisex", "type": "Hoodies", "size": "L", "price": 3000, "old": 0, "status": "", "img": "brocode-29.jpg"},
{"code": 30, "name": "Black flight jacket", "section": "Men", "type": "Jackets", "size": "L", "price": 4000, "old": 0, "status": "", "img": "brocode-30.jpg"},
{"code": 31, "name": "Leopard fleece jacket", "section": "Unisex", "type": "Jackets", "size": "M", "price": 5500, "old": 0, "status": "", "img": "brocode-31.jpg"},
{"code": 32, "name": "Blue pullover windbreaker", "section": "Men", "type": "Jackets", "size": "L", "price": 3000, "old": 0, "status": "", "img": "brocode-32.jpg"},
{"code": 33, "name": "Leather panel knit sweater", "section": "Unisex", "type": "Sweaters", "size": "L", "price": 3500, "old": 0, "status": "", "img": "brocode-33.jpg"},
{"code": 34, "name": "White zip track jacket", "section": "Unisex", "type": "Jackets", "size": "M", "price": 3500, "old": 0, "status": "", "img": "brocode-34.jpg"},
{"code": 35, "name": "Leaf embroidered hoodie", "section": "Unisex", "type": "Hoodies", "size": "L", "price": 3000, "old": 0, "status": "", "img": "brocode-35.jpg"},
{"code": 36, "name": "White ski jacket", "section": "Men", "type": "Jackets", "size": "L", "price": 7000, "old": 0, "status": "", "img": "brocode-36.jpg", "back": "brocode-36-back.jpg"},
{"code": 37, "name": "White snap-button track pants", "section": "Men", "type": "Trousers", "size": "XL", "price": 7000, "old": 0, "status": "soldout", "img": "brocode-37.jpg"},
{"code": 38, "name": "White oxford shirt", "section": "Men", "type": "Shirts", "size": "L", "price": 3500, "old": 0, "status": "", "img": "brocode-38.jpg"},
{"code": 39, "name": "Black hooded parka", "section": "Men", "type": "Jackets", "size": "L", "price": 5000, "old": 0, "status": "", "img": "brocode-39.jpg", "video": "brocode-39.mp4"},
{"code": 40, "name": "Beige puffer jacket", "section": "Men", "type": "Jackets", "size": "M", "price": 4000, "old": 0, "status": "soldout", "img": "brocode-40.jpg"},
{"code": 41, "name": "Red snowflake hoodie", "section": "Unisex", "type": "Hoodies", "size": "S", "price": 2500, "old": 0, "status": "", "img": "brocode-41.jpg"},
{"code": 42, "name": "Black puffer bomber", "section": "Men", "type": "Jackets", "size": "L", "price": 3000, "old": 0, "status": "", "img": "brocode-42.jpg"},
{"code": 43, "name": "Sky blue zip hoodie", "section": "Men", "type": "Hoodies", "size": "M", "price": 2500, "old": 0, "status": "", "img": "brocode-43.jpg", "back": "brocode-43-back.jpg"},
{"code": 44, "name": "Lime green hooded jacket", "section": "Women", "type": "Jackets", "size": "S", "price": 2500, "old": 0, "status": "", "img": "brocode-44.jpg"},
{"code": 45, "name": "White wide-leg jeans", "section": "Men", "type": "Jeans", "size": "30", "price": 3000, "old": 0, "status": "", "img": "brocode-45.jpg", "back": "brocode-45-back.jpg"},
{"code": 46, "name": "Black logo hoodie", "section": "Men", "type": "Hoodies", "size": "S", "price": 2000, "old": 0, "status": "", "img": "brocode-46.jpg"},
{"code": 47, "name": "Cream fleece joggers", "section": "Men", "type": "Trousers", "size": "M", "price": 4000, "old": 0, "status": "", "img": "brocode-47.jpg"},
{"code": 48, "name": "Houndstooth bomber", "section": "Men", "type": "Jackets", "size": "M", "price": 4000, "old": 0, "status": "", "img": "brocode-48.jpg"},
{"code": 49, "name": "Black barcode hoodie", "section": "Men", "type": "Hoodies", "size": "L", "price": 3300, "old": 0, "status": "", "img": "brocode-49.jpg"},
{"code": 50, "name": "Black leather biker jacket", "section": "Men", "type": "Jackets", "size": "?", "price": 8000, "old": 9500, "status": "soldout", "img": "brocode-50.jpg", "back": "brocode-50-back.jpg"},
{"code": 51, "name": "Navy and maroon track jacket", "section": "Men", "type": "Jackets", "size": "L", "price": 3000, "old": 0, "status": "", "img": "brocode-51.jpg"}
];
/* Customer reviews. Example: {name:"Aayush",stars:5,text:"Perfect fit."}  Empty hides the section. */
var REVIEWS=[];
