/**
 * Loom Rugs — categories (single source of truth).
 *
 * Migrated 1:1 from `assets/js/data.js` (`window.LOOM_DATA.categories`).
 * IDs, names, taglines, blurbs and image URLs are unchanged.
 *
 * Structure mirrors a Firestore document so the future admin panel can
 * replace this module with a `getDocs(collection(db, "categories"))`
 * query without touching any UI component.
 */

export const categories = [
  {
    id: "handloom",
    name: "Handloom",
    tagline: "Featured Technique",
    blurb:
      "Rhythmic, hand-operated looms — structural integrity machine-made rugs cannot replicate.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBuflMpmB0UiJMez_oCepfngoHqiEXjkbN8CcPYBCXybPgKUUDgBjHLRGA1dtY0YH1FRX-1SIQsWwsB9Oc_hw885y_D5CtGt8233XFItuWUgOz8LZD8brMgZ2QINRUyvp_LxwPfhojP5o_c9WsTCbZB3U-tm0m4niN3VrZrraLqArE3zOheXq-tBvV5-AWabqXZylXZftnF3SkyLH4QcCXS8zWhfVnbnn0PXbvN0tAPUeAQS1TwutI_uSMlyWrlgQ5RxJONRqxNI7T6",
    featured: true,
  },
  {
    id: "hand-knotted",
    name: "Hand Knotted",
    tagline: "The Pinnacle of Craft",
    blurb:
      "Centuries-old knotting techniques, tied by hand — the benchmark of heirloom quality.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCfHopAewbqMcsK03vh9PZwnqredAUvTKqLG1ROlvOkGocJKkv9mO6IbSc0QQvMiTb1O9vg65nxAoLZ7_bDVAIjB_UVF9d4d6TkM2U3KwT5wVigr-xW3WuerNSM8XDRjpekxY7rxgB16pROirRdHGEaOQ5Hw0qLpHl_95yaT5GPtj0uzgrw8DGfp4DCawYVPRu_22hF1IoZjSSW-oYR-OnCgKYXltYUoNavz2NElzF69e8on0JTBarrMUwnVTPuRc5kkavNfIDavkL_",
    featured: false,
  },
  {
    id: "hand-tufted",
    name: "Hand Tufted",
    tagline: "Plush & Sculpted",
    blurb:
      "High-low pile textures sculpted with a hand gun — modern comfort with a crafted soul.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA8qI_OYJx3H1QnRA4RQojJURo7HrdPdLdc6UYLi-PhZc0OYSaispAIFel-l1l4J_RezfANhah4vfsE7OKpImjrnxPyE9GGXN_Z7wjrrFkzE4fgr9UvsgJTNArDle4P3z-D_ocfMI3e3WCbtvDYylRwfrrR8nB70XZZXOgQtaF75mxZsB8wNbiGvbREO8xVdSNnaloHg_f9OFYCPoWFr2pKHqQEzE-Z7g0U2RyAEj1VNyW1kAWGVQQ143e_Wih42xqow0G4TXJoe23R",
    featured: false,
  },
  {
    id: "silk",
    name: "Silk Rugs",
    tagline: "Luminous by Nature",
    blurb:
      "Mulberry silk woven for an ethereal sheen that shifts with the light of day.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuARuuL38CZF37rfYqgtI4TTvg9YTI66x4mVxulWbxL3VkmHU6IIwfri9-jLAk5XMozVaZDvewbcXoMG8VgVvjcP1kp3nBaBC8bXAUYLD-DKz2J83-vZxJ_VYLAkiHkWB75tLZ4xalYyKmQn8QU3queUwZi4gJPpC4Q6NB83wESKkLIWgM4Uvo7JTfXqbnN2zkwm4-iHvZYsmVWMj-vp3HF0_eDpntIH8bZ3OX1uFIL-V3y6GkZ86R2JiLA-NhztVz7jZ-dh8Iq4b8vy",
    featured: false,
  },
  {
    id: "jute",
    name: "Jute Rugs",
    tagline: "Grounded & Organic",
    blurb:
      "Natural jute fibres, sturdy and sustainable — earthy beauty for considered spaces.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCya9pJX1u3kGXIYNXTWVgZlKaEd4L1dKM2eJqZ9yqnYdR87HRdYmru-Zr1wDN2PZqVNqKJjH-u9OW8MFy_9IF1zejiLUVnrfTTFoM8DsVwNq1gSfj3kj4KILpkBvLcNfu-8Cgyiflpv9QowhIy8efWYipKdtGLJypJcZUvp36ofwozgJztnrJwzi9W6Vo324iiVPBEWEVXQlhknJOnTMFMWyhXDMS1st3BxK5F03W7rHyHROROK72TKphRjY-DtS6Xh0Frj4ra_nf9",
    featured: false,
  },
  {
    id: "flatweave",
    name: "Flatweave",
    tagline: "Contemporary Geometry",
    blurb:
      "Reversible, lightweight and graphic — flatwoven on traditional pit looms.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCoaeoDe9PfoNXoF0PTcJoqJT-F4_xq-ofOdnd7DFDAa61jgGmcaHORCA3lQXBPO5gmEET2q-nfali1GzyxzuttZ_FQsRQb9BJVQr1GMSNxOxfuKGWEX1lO2dsD-50iQrmUQhvSV3atDFhGL7VdKVkg6gpREM7o6XZho1ijJ2mtHC4e1EtWSyzpHyjeRdp94lkStPsR3QTOITyMNWIEzLLggd_AB7jdLvMIBBEHhC5tdAaEquF21WJF1miBOQYEyCT7voQbVt5bll09",
    featured: false,
  },
];

export default categories;
