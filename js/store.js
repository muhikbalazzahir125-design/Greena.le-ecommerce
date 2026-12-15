/* Greena.le demo data store. localStorage is browser-local and not a production database. */
(function () {
  "use strict";
  const KEYS = { products: "greenale_products_v1", posts: "greenale_posts_v1" };
  const defaults = {
    products: [
      {id:"p1",name:"Botanical Natural Soap",price:35000,description:"A comforting botanical-inspired bar for your everyday cleansing ritual.",category:"BOTANICAL CARE",tone:"sage"},
      {id:"p2",name:"Herbal Green Soap",price:40000,description:"A fresh, herbal-inspired essential for a simple daily reset.",category:"HERBAL BLEND",tone:"olive"},
      {id:"p3",name:"Organic Body Soap",price:45000,description:"A considered body-care staple with a soft, nature-led feel.",category:"DAILY ESSENTIAL",tone:"clay"},
      {id:"p4",name:"Greena.le Gift Set",price:85000,description:"A thoughtful little collection for sharing everyday moments of care.",category:"GIFTING",tone:"cream"}
    ],
    posts: [
      {id:"a1",title:"A slower kind of self-care",category:"SLOW LIVING",excerpt:"Small routines can become meaningful pauses. Discover a few simple ways to bring intention into your everyday care."},
      {id:"a2",title:"Getting to know botanical ingredients",category:"BOTANICAL NOTES",excerpt:"Nature offers plenty of inspiration. Here is how to approach plant-inspired ingredients with curiosity and care."},
      {id:"a3",title:"Little steps toward a lighter routine",category:"MINDFUL LIVING",excerpt:"Sustainability is a journey, not a finish line. Start with thoughtful swaps that work for your everyday life."}
    ]
  };
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return clone(fallback);
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : clone(fallback);
    } catch (error) {
      console.warn("Greena.le storage read failed; using demo defaults.", error);
      return clone(fallback);
    }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (error) { console.error("Greena.le storage write failed.", error); return false; }
  }
  const api = {
    getProducts() { return read(KEYS.products, defaults.products); },
    getPosts() { return read(KEYS.posts, defaults.posts); },
    saveProducts(items) { return write(KEYS.products, items); },
    savePosts(items) { return write(KEYS.posts, items); },
    reset() { write(KEYS.products, defaults.products); write(KEYS.posts, defaults.posts); }
  };
  window.GreenaStore = api;
})();