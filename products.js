/* BROCODE settings. Edit values between the quotes or after the colons, then commit. */
var SITE={
  whatsapp:"9779767564243",
  email:"thiprince69@gmail.com",
  instagram:"bro_code_ktm",
  promo:"",        /* banner text, e.g. "Winter sale: free delivery in Kathmandu." Empty hides it */
  promoCode:"",    /* e.g. "BRO10". Added to the top banner and to every WhatsApp order message */
  ga:""            /* Google Analytics ID like "G-XXXXXXX" to see which items get order taps */
};
/* status: "" = available, "new", "sale" (also set old = the old price), "soldout", "archived" = hidden.
   To add a product, copy a line, give it the next code (21, 22...) and upload its photo with the same file name. */
var PRODUCTS=[
{"code": 1, "name": "Embroidered jeans", "section": "Unisex", "type": "Jeans", "size": "32", "price": 3500, "old": 0, "status": "", "img": "brocode-1.jpg"},
{"code": 2, "name": "Flame patch jeans", "section": "Men", "type": "Jeans", "size": "32", "price": 3500, "old": 0, "status": "", "img": "brocode-2.jpg"},
{"code": 3, "name": "Distressed jeans", "section": "Unisex", "type": "Jeans", "size": "30", "price": 3500, "old": 0, "status": "", "img": "brocode-3.jpg"},
{"code": 4, "name": "Washed hoodie", "section": "Unisex", "type": "Hoodies", "size": "L", "price": 3500, "old": 0, "status": "", "img": "brocode-4.jpg"},
{"code": 5, "name": "Striped rugby shirt", "section": "Men", "type": "T-shirts", "size": "M", "price": 2500, "old": 0, "status": "", "img": "brocode-5.jpg"},
{"code": 6, "name": "Tribal print joggers", "section": "Unisex", "type": "Trousers", "size": "L", "price": 2500, "old": 0, "status": "", "img": "brocode-6.jpg"},
{"code": 7, "name": "Plaid bleached jeans", "section": "Women", "type": "Jeans", "size": "28", "price": 5000, "old": 0, "status": "", "img": "brocode-7.jpg"},
{"code": 8, "name": "Piped t-shirt", "section": "Unisex", "type": "T-shirts", "size": "M", "price": 2500, "old": 0, "status": "", "img": "brocode-8.jpg"},
{"code": 9, "name": "Stitch crewneck", "section": "Men", "type": "Sweaters", "size": "L", "price": 2500, "old": 0, "status": "", "img": "brocode-9.jpg"},
{"code": 10, "name": "Knit sweater", "section": "Unisex", "type": "Sweaters", "size": "M", "price": 2500, "old": 0, "status": "", "img": "brocode-10.jpg"},
{"code": 11, "name": "Piped joggers", "section": "Men", "type": "Trousers", "size": "L", "price": 2500, "old": 0, "status": "", "img": "brocode-11.jpg"},
{"code": 12, "name": "Track pants", "section": "Unisex", "type": "Trousers", "size": "M", "price": 2500, "old": 0, "status": "", "img": "brocode-12.jpg"},
{"code": 13, "name": "Camo trousers", "section": "Unisex", "type": "Trousers", "size": "32", "price": 2500, "old": 0, "status": "", "img": "brocode-13.jpg"},
{"code": 14, "name": "Tailored trousers", "section": "Women", "type": "Trousers", "size": "S", "price": 3000, "old": 0, "status": "", "img": "brocode-14.jpg"},
{"code": 15, "name": "Tailored trousers", "section": "Men", "type": "Trousers", "size": "M", "price": 3000, "old": 0, "status": "", "img": "brocode-15.jpg"},
{"code": 16, "name": "Plaid trousers", "section": "Women", "type": "Trousers", "size": "M", "price": 3000, "old": 0, "status": "", "img": "brocode-16.jpg"},
{"code": 17, "name": "Black sneakers", "section": "Unisex", "type": "Shoes", "size": "42", "price": 8000, "old": 0, "status": "", "img": "brocode-17.jpg"},
{"code": 18, "name": "Chelsea boots", "section": "Women", "type": "Shoes", "size": "38", "price": 8000, "old": 0, "status": "", "img": "brocode-18.jpg"},
{"code": 19, "name": "Utility jacket", "section": "Men", "type": "Jackets", "size": "L", "price": 6000, "old": 0, "status": "", "img": "brocode-19.jpg"},
{"code": 20, "name": "Pattern shirt jacket", "section": "Unisex", "type": "Jackets", "size": "M", "price": 5000, "old": 0, "status": "", "img": "brocode-20.jpg"}
];
/* Customer reviews. Example: {name:"Aayush",stars:5,text:"Perfect fit."}  Empty hides the section. */
var REVIEWS=[];
