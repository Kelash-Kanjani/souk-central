/* ============================================================
   SOUK CENTRAL — static catalog data (stands in for a backend)
   ============================================================ */

const VENDORS = [
  { id: "v1", name: "Indus Loom Co.", initials: "IL", stall: "Stall 14", category: "Textiles", rating: 4.8, reviews: 214, since: 2018, city: "Karachi", bio: "Hand-loomed ajrak, sindhi topi and block-printed cotton, woven by a family collective in Hala." },
  { id: "v2", name: "Karez Spice House", initials: "KS", stall: "Stall 07", category: "Spices & Food", rating: 4.9, reviews: 341, since: 2015, city: "Multan", bio: "Small-batch masalas ground fresh weekly — sourced directly from farms across Punjab and Sindh." },
  { id: "v3", name: "Mirror & Clay", initials: "MC", stall: "Stall 22", category: "Home & Décor", rating: 4.6, reviews: 98, since: 2020, city: "Hyderabad", bio: "Shisha-work mirrors, blue pottery and glazed clay pieces made in small studio batches." },
  { id: "v4", name: "Naqsh Leatherwork", initials: "NL", stall: "Stall 03", category: "Leather Goods", rating: 4.7, reviews: 156, since: 2017, city: "Lahore", bio: "Vegetable-tanned leather bags and juttis, hand-stitched by artisans trained in Anarkali's old workshops." },
  { id: "v5", name: "Thar Silver", initials: "TS", stall: "Stall 19", category: "Jewellery", rating: 4.85, reviews: 267, since: 2016, city: "Mithi", bio: "Oxidised silver jewellery in traditional Thari patterns, cast using techniques passed through three generations." },
  { id: "v6", name: "Chai Kettle Co.", initials: "CK", stall: "Stall 11", category: "Spices & Food", rating: 4.5, reviews: 88, since: 2021, city: "Karachi", bio: "Loose-leaf doodh patti blends and hand-beaten copper kettles for the everyday dhaba-style brew." }
];

const PRODUCTS = [
  { id: "p1", image: "assets/img/products/p1.jpg", vendorId: "v1", title: "Indigo Ajrak Block-Print Shawl", category: "Textiles", price: 4200, oldPrice: 5200, rating: 4.8, reviews: 62, stock: 24, badge: "Bestseller",
    desc: "A hand block-printed ajrak shawl in deep indigo and madder red, dyed in small batches using traditional resist-printing techniques from Hala, Sindh. Soft, breathable cotton, generous 220cm length." },
  { id: "p2", image: "assets/img/products/p2.jpg", vendorId: "v1", title: "Sindhi Topi — Mirror Embroidered", category: "Textiles", price: 2800, oldPrice: null, rating: 4.6, reviews: 34, stock: 15, badge: null,
    desc: "Hand-embroidered Sindhi cap with mirror-work and thread detailing, made to order by artisans in the Indus Loom Co. collective." },
  { id: "p3", image: "assets/img/products/p3.jpg", vendorId: "v2", title: "Karahi Masala — 250g Tin", category: "Spices & Food", price: 650, oldPrice: null, rating: 4.9, reviews: 121, stock: 60, badge: "Vendor's Pick",
    desc: "A balanced blend of roasted coriander, red chilli and garam masala, stone-ground weekly for maximum freshness. Sealed in a reusable tin." },
  { id: "p4", image: "assets/img/products/p4.jpg", vendorId: "v2", title: "Sindhri Mango Chutney Jar", category: "Spices & Food", price: 480, oldPrice: 560, rating: 4.7, reviews: 76, stock: 40, badge: null,
    desc: "Slow-cooked chutney made from Sindhri mangoes, tamarind and roasted spices — no preservatives, small-batch jarred." },
  { id: "p5", image: "assets/img/products/p5.jpg", vendorId: "v3", title: "Blue Pottery Table Lamp", category: "Home & Décor", price: 5600, oldPrice: null, rating: 4.5, reviews: 29, stock: 8, badge: "New", 
    desc: "A hand-glazed blue pottery lamp base with cobalt floral motifs, wired for a standard E27 bulb (not included)." },
  { id: "p6", image: "assets/img/products/p6.jpg", vendorId: "v3", title: "Shisha-Work Round Mirror", category: "Home & Décor", price: 3100, oldPrice: null, rating: 4.6, reviews: 41, stock: 12, badge: null,
    desc: "A 14-inch round mirror framed in mirror-work embroidery over wood, made by the Mirror & Clay studio in Hyderabad." },
  { id: "p7", image: "assets/img/products/p7.jpg", vendorId: "v4", title: "Peshawari Leather Juttis", category: "Leather Goods", price: 3800, oldPrice: 4300, rating: 4.7, reviews: 93, stock: 22, badge: "Bestseller",
    desc: "Vegetable-tanned leather juttis with traditional curled toe, hand-stitched sole and gold thread trim. Available in sizes 38–45." },
  { id: "p8", image: "assets/img/products/p8.jpg", vendorId: "v4", title: "Naqsh Tan Leather Satchel", category: "Leather Goods", price: 7200, oldPrice: null, rating: 4.8, reviews: 51, stock: 9, badge: null,
    desc: "A full-grain leather satchel with brass buckles, hand-stitched edges and a canvas-lined interior — built to age well." },
  { id: "p9", image: "assets/img/products/p9.jpg", vendorId: "v5", title: "Thari Oxidised Silver Jhumka", category: "Jewellery", price: 2600, oldPrice: null, rating: 4.9, reviews: 108, stock: 30, badge: "Vendor's Pick",
    desc: "Traditional bell-shaped jhumka earrings in oxidised silver, hand-cast using patterns from the Tharparkar desert region." },
  { id: "p10", image: "assets/img/products/p10.jpg", vendorId: "v5", title: "Silver Kara Bangle Set (Pair)", category: "Jewellery", price: 4100, oldPrice: 4700, rating: 4.8, reviews: 64, stock: 18, badge: null,
    desc: "A pair of engraved silver kara bangles, oxidised for a matte antique finish. Sold as a set of two." },
  { id: "p11", image: "assets/img/products/p11.jpg", vendorId: "v6", title: "Doodh Patti Chai Blend — 200g", category: "Spices & Food", price: 380, oldPrice: null, rating: 4.4, reviews: 46, stock: 80, badge: null,
    desc: "A robust loose-leaf black tea blend made for milky doodh patti chai, packed fresh in resealable kraft pouches." },
  { id: "p12", image: "assets/img/products/p12.jpg", vendorId: "v6", title: "Hand-Beaten Copper Kettle", category: "Home & Décor", price: 3400, oldPrice: null, rating: 4.6, reviews: 22, stock: 11, badge: "New",
    desc: "A 1.2L hand-beaten copper kettle with a brass handle, food-safe tin lining, and the dented texture of true handwork." }
];

function getVendor(id){ return VENDORS.find(v => v.id === id); }
function getProduct(id){ return PRODUCTS.find(p => p.id === id); }
function formatPKR(n){ return "Rs " + n.toLocaleString("en-PK"); }
