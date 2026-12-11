
// HerHive sample product collection
// Each product has a unique photograph

const products = [

  // BAGS - 10 PRODUCTS
  {
    id: 1,
    name: "Aurora Handbag",
    price: 1299,
    category: "Bags",
    image: "https://images.unsplash.com/photo-1640901555383-7335ec5a6476?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Classic Beige Tote",
    price: 1599,
    category: "Bags",
    image: "https://www.thebagsmith.in/admin/images/products/beige-4260324164406.png"
  },
  {
    id: 3,
    name: "Noir Quilted Bag",
    price: 1899,
    category: "Bags",
    image: "https://media.centrepointstores.com/i/centrepoint/164855082-164855080-LS18230822_01-2100.jpg"
  },
  {
    id: 4,
    name: "Minimal Black Crossbody",
    price: 1199,
    category: "Bags",
    image: "https://www.pejayz.com/cdn/shop/files/MinimalistLeatherCrossbodyShoulderBagforWomen_2_4d9f6963-3702-4cab-b110-d8176250dc91.jpg?v=1745182165"
  },
  {
    id: 5,
    name: "Brown Leather Tote",
    price: 1699,
    category: "Bags",
    image: "https://leatherise.co/cdn/shop/collections/Leatherise_Images_5.png?v=1761818860"
  },
  {
    id: 6,
    name: "Taupe Quilted Handbag",
    price: 1999,
    category: "Bags",
    image: "https://viaverdifirenze.com/cdn/shop/files/DSC04394.jpg?v=1732957468&width=2048"
  },
  {
    id: 7,
    name: "Sky Blue Mini Bag",
    price: 999,
    category: "Bags",
    image: "https://static.alfemminile.com/images/2025/11/25/135435850-b46e329e-4d5e-4795-af77-33196602cfd3.jpg"
  },
  {
    id: 8,
    name: "Alpine Stone Crossbody",
    price: 1399,
    category: "Bags",
    image: "https://crossnation.co/cdn/shop/files/20260211_Product_CrossNation_0023.jpg?v=1773973870&width=4836"
  },
  {
    id: 9,
    name: "Positano Woven Bag",
    price: 1499,
    category: "Bags",
    image: "https://linenbymiko.com/cdn/shop/files/ChatGPT_Image_May_13_2026_09_27_14_AM.png?v=1778678916&width=1445"
  },
  {
    id: 10,
    name: "Mercer Leather Tote",
    price: 1799,
    category: "Bags",
    image: "https://images.squarespace-cdn.com/content/v1/5d07a4816460ff000144d4b5/1605052887151-KXNVRJJNA6KEZTH42727/Handmag-Product-Photography-by-Jinnifer-Douglass-001.jpg"
  },

  // SHOES - 10 PRODUCTS
  {
    id: 11,
    name: "Classic Nude Heels",
    price: 1499,
    category: "Shoes",
    image: "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    name: "Elegant Black Pumps",
    price: 1699,
    category: "Shoes",
    image: "https://totalpantofi.ro/cdn/shop/files/pantofi-eleganti-dama-tamaris-22434-41-003-negru.png?v=1777656603&width=533"
  },
  {
    id: 13,
    name: "Classic Black Loafers",
    price: 1299,
    category: "Shoes",
    image: "https://i5.walmartimages.com/seo/Women-s-Fashion-Comfortable-Loafers-Leather-Penny-Loafers-Flats-Shoes_6312faa0-c772-43d3-a101-01704b29f158.397e660b24e6dbf650b3916954a49a63.jpeg"
  },
  {
    id: 14,
    name: "Midnight Ankle Boots",
    price: 1899,
    category: "Shoes",
    image: "https://www.naturalizer.ca/blob/product-images/70000/ec/01/01053/ec0101053_pair_feed1000.jpg"
  },
  {
    id: 15,
    name: "White Everyday Sneakers",
    price: 1199,
    category: "Shoes",
    image: "https://i5.walmartimages.com/seo/Woman-Fashion-Pure-White-Sneakers-Casual-Lace-up-Flat-Shoes-Low-Top-for-Female-8_1d882318-0113-48b2-9ae8-e1fcb42a41da.ca7e5cd027270dd4b281860c74b6624f.jpeg"
  },
  {
    id: 16,
    name: "Black Block Heel Boots",
    price: 1799,
    category: "Shoes",
    image: "https://www.marcjosephnewyork.com/cdn/shop/files/140_50e83a17-99a6-4d5f-b14c-7a3584c056fc.jpg?v=1694644002&width=2200"
  },
  {
    id: 17,
    name: "Classic Ballet Flats",
    price: 999,
    category: "Shoes",
    image: "https://www.tchibo.hu/img/gwg1zCax/900/image.jpeg"
  },
  {
    id: 18,
    name: "Beige Comfort Sandals",
    price: 1099,
    category: "Shoes",
    image: "https://www.freshka.com.co/cdn/shop/collections/princesa_negra.webp?v=1679015675"
  },
  {
    id: 19,
    name: "Ashley Wedge Sandals",
    price: 1599,
    category: "Shoes",
    image: "https://www.aetrex.com/cdn/shop/files/93088-EW793W_catalog.jpg?v=1771097774"
  },
  {
    id: 20,
    name: "Beige Strap Heels",
    price: 1499,
    category: "Shoes",
    image: "https://i5.walmartimages.com/seo/Women-s-Pointed-Toe-Ankle-Strap-Heels-Elegant-Stiletto-Dress-Pumps-for-Work-Party-Evening-Outfits_1eba2cb8-4c73-4237-9b19-3934a667c283.8cfbe56e65b7bc529dd2e1a03141f03e.jpeg"
  },

  // ACCESSORIES - 10 PRODUCTS
  {
    id: 21,
    name: "Golden Necklace Set",
    price: 899,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1704637397849-a2bc7d985958?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 22,
    name: "Golden Mesh Watch",
    price: 1299,
    category: "Accessories",
    image: "https://pitani.de/cdn/shop/articles/1_0e9c3e63-ffb3-4898-a54c-d6d9b04592d0.png?v=1765246505"
  },
  {
    id: 23,
    name: "Classic Gold Bangle",
    price: 599,
    category: "Accessories",
    image: "https://palmonas.com/cdn/shop/files/asset_SSWBR0315_15.jpg?v=1770105894&width=1000"
  },
  {
    id: 24,
    name: "Silver Charm Ring",
    price: 499,
    category: "Accessories",
    image: "https://img-s1.onedio.com/id-5b30fe677ec108c81c3289aa/rev-0/w-600/h-600/f-jpg/s-47e5b7a474b9587b027c15a4f3656f35e348db18.jpg"
  },
  {
    id: 25,
    name: "Luxury Hair Clips",
    price: 399,
    category: "Accessories",
    image: "https://www.silvrbear.com/cdn/shop/files/4_9d17049a-b15e-4c62-9fb0-ce8e7652bfbc_1080x.png?v=1717666161"
  },
  {
    id: 26,
    name: "Golden Anklet",
    price: 549,
    category: "Accessories",
    image: "https://www.navalli.com/cdn/shop/files/download_3_1f26a6f6-fab1-46f0-99d4-ea0613151aff_2048x.png?v=1776623662"
  },
  {
    id: 27,
    name: "Golden Pendant",
    price: 699,
    category: "Accessories",
    image: "https://s.alicdn.com/@sc04/kf/Af00d0036bd9e404bb92e8ad37b9fbfdc4/14K-White-Gold-Heart-Shape-Classic-Pendant-Necklaces-Wholesale-OEM-Manufacturer-Thailand.jpg"
  },
  {
    id: 28,
    name: "Silk Beige Scarf",
    price: 799,
    category: "Accessories",
    image: "https://cloudfront-eu-central-1.images.arcpublishing.com/leparisien/HC7WXH5B75DB5NC42S6FZNYPVQ.jpg"
  },
  {
    id: 29,
    name: "Golden Hoop Earrings",
    price: 599,
    category: "Accessories",
    image: "https://bijouterielaperlerare.ca/mod/file/ProductTemplateFichier/e9aeafd42c712944942cca8c64e83ad5.jpg"
  },
  {
    id: 30,
    name: "Pearl Bracelet",
    price: 899,
    category: "Accessories",
    image: "https://david-andersen.b-cdn.net/products/5-22450-35/media-catalog-product-5-_-5_22464_33_25_perler__1.jpg?auto=format%2Ccompress&width=720"
  },

  // BEAUTY - 10 PRODUCTS
  {
    id: 31,
    name: "Glow Skincare Set",
    price: 999,
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1721403396830-d290f04c08a4?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 32,
    name: "Golden Mist Perfume",
    price: 1199,
    category: "Beauty",
    image: "https://pmstudios.de/space/2026/06/perfume-product-photography-luxury-bottle-munich-pm-studios.webp"
  },
  {
    id: 33,
    name: "Professional Makeup Brushes",
    price: 699,
    category: "Beauty",
    image: "https://aurabeautyc.com/cdn/shop/files/MC6.jpg?v=1760975916"
  },
  {
    id: 34,
    name: "Hydrating Face Cream",
    price: 599,
    category: "Beauty",
    image: "https://d2pmt8vq48nrwa.cloudfront.net/static/img/seoTools/productBackgroundChanger/demo2/1.webp"
  },
  {
    id: 35,
    name: "Gentle Face Cleanser",
    price: 499,
    category: "Beauty",
    image: "https://www.eskincarestore.com/productcart/pc/catalog/Gentle_Cleanser_2441_5871_detail.jpg"
  },
  {
    id: 36,
    name: "Daily Sun Protection",
    price: 399,
    category: "Beauty",
    image: "https://image.made-in-china.com/2f0j00jVYcLdEGEBom/40ml-Custom-Logo-Cosmetic-Oval-Tube-Bb-Cream-Flat-Plastic-Cosmetic-Tube-Sunscreen-Cosmetic-Packaging-Tube.jpg"
  },
  {
    id: 37,
    name: "Hydrating Face Serum",
    price: 799,
    category: "Beauty",
    image: "https://fleurandbee.com/cdn/shop/files/ultra-hydrating-serum-Fby-Fleur-and-Bee_600x.jpg?v=1715804025"
  },
  {
    id: 38,
    name: "Fantasy Eyeshadow Palette",
    price: 699,
    category: "Beauty",
    image: "https://cdn.shopify.com/s/files/1/0450/5069/1744/products/1.2_1500x1000.jpg?v=1638452775"
  },
  {
    id: 39,
    name: "Red Nail Polish",
    price: 299,
    category: "Beauty",
    image: "https://i.pinimg.com/originals/9e/e0/ed/9ee0ed3fd1380ccd7ded429b56c1d8b3.jpg"
  },
  {
    id: 40,
    name: "Luxury Face Moisturizer",
    price: 649,
    category: "Beauty",
    image: "https://shop.equinox.com/cdn/shop/files/DSTFACECREAMCAPOFF.jpg?v=1696608439&width=1920"
  },


  // CLOTHES CATEGORY PRODUCTS
  {
    id: 41,
    name: "Elegant Floral Dress",
    price: 1899,
    category: "Clothes",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
  },
  {
    id: 42,
    name: "Classic White Shirt",
    price: 999,
    category: "Clothes",
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600"
  },
  {
    id: 43,
    name: "Pink Summer Dress",
    price: 1599,
    category: "Clothes",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600"
  },
  {
    id: 44,
    name: "Premium Beige Blazer",
    price: 2499,
    category: "Clothes",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600"
  },
  {
    id: 45,
    name: "Casual Denim Jacket",
    price: 1999,
    category: "Clothes",
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600"
  },
  {
    id: 46,
    name: "Elegant Black Dress",
    price: 2199,
    category: "Clothes",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600"
  },
  {
    id: 47,
    name: "Floral Summer Top",
    price: 899,
    category: "Clothes",
    image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=600"
  },
  {
    id: 48,
    name: "Stylish Wide Leg Pants",
    price: 1499,
    category: "Clothes",
    image: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=600"
  },
  {
    id: 49,
    name: "Luxury Satin Top",
    price: 1299,
    category: "Clothes",
    image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600"
  },
  {
    id: 50,
    name: "Chic Co-ord Set",
    price: 2299,
    category: "Clothes",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
  },

];

export default products;
