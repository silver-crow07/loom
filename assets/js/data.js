/**
 * LOOM RUGS — Site data layer
 * --------------------------------
 * Categories aur products ka single source of truth.
 * Admin section isko replace karega (localStorage / API) — page isi se render honge.
 */
window.LOOM_DATA = {
  categories: [
    {
      id: "handloom",
      name: "Handloom",
      tagline: "Featured Technique",
      blurb: "Rhythmic, hand-operated looms — structural integrity machine-made rugs cannot replicate.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuflMpmB0UiJMez_oCepfngoHqiEXjkbN8CcPYBCXybPgKUUDgBjHLRGA1dtY0YH1FRX-1SIQsWwsB9Oc_hw885y_D5CtGt8233XFItuWUgOz8LZD8brMgZ2QINRUyvp_LxwPfhojP5o_c9WsTCbZB3U-tm0m4niN3VrZrraLqArE3zOheXq-tBvV5-AWabqXZylXZftnF3SkyLH4QcCXS8zWhfVnbnn0PXbvN0tAPUeAQS1TwutI_uSMlyWrlgQ5RxJONRqxNI7T6",
      featured: true
    },
    {
      id: "hand-knotted",
      name: "Hand Knotted",
      tagline: "The Pinnacle of Craft",
      blurb: "Centuries-old knotting techniques, tied by hand — the benchmark of heirloom quality.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfHopAewbqMcsK03vh9PZwnqredAUvTKqLG1ROlvOkGocJKkv9mO6IbSc0QQvMiTb1O9vg65nxAoLZ7_bDVAIjB_UVF9d4d6TkM2U3KwT5wVigr-xW3WuerNSM8XDRjpekxY7rxgB16pROirRdHGEaOQ5Hw0qLpHl_95yaT5GPtj0uzgrw8DGfp4DCawYVPRu_22hF1IoZjSSW-oYR-OnCgKYXltYUoNavz2NElzF69e8on0JTBarrMUwnVTPuRc5kkavNfIDavkL_",
      featured: false
    },
    {
      id: "hand-tufted",
      name: "Hand Tufted",
      tagline: "Plush & Sculpted",
      blurb: "High-low pile textures sculpted with a hand gun — modern comfort with a crafted soul.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8qI_OYJx3H1QnRA4RQojJURo7HrdPdLdc6UYLi-PhZc0OYSaispAIFel-l1l4J_RezfANhah4vfsE7OKpImjrnxPyE9GGXN_Z7wjrrFkzE4fgr9UvsgJTNArDle4P3z-D_ocfMI3e3WCbtvDYylRwfrrR8nB70XZZXOgQtaF75mxZsB8wNbiGvbREO8xVdSNnaloHg_f9OFYCPoWFr2pKHqQEzE-Z7g0U2RyAEj1VNyW1kAWGVQQ143e_Wih42xqow0G4TXJoe23R",
      featured: false
    },
    {
      id: "silk",
      name: "Silk Rugs",
      tagline: "Luminous by Nature",
      blurb: "Mulberry silk woven for an ethereal sheen that shifts with the light of day.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuARuuL38CZF37rfYqgtI4TTvg9YTI66x4mVxulWbxL3VkmHU6IIwfri9-jLAk5XMozVaZDvewbcXoMG8VgVvjcP1kp3nBaBC8bXAUYLD-DKz2J83-vZxJ_VYLAkiHkWB75tLZ4xalYyKmQn8QU3queUwZi4gJPpC4Q6NB83wESKkLIWgM4Uvo7JTfXqbnN2zkwm4-iHvZYsmVWMj-vp3HF0_eDpntIH8bZ3OX1uFIL-V3y6GkZ86R2JiLA-NhztVz7jZ-dh8Iq4b8vy",
      featured: false
    },
    {
      id: "jute",
      name: "Jute Rugs",
      tagline: "Grounded & Organic",
      blurb: "Natural jute fibres, sturdy and sustainable — earthy beauty for considered spaces.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCya9pJX1u3kGXIYNXTWVgZlKaEd4L1dKM2eJqZ9yqnYdR87HRdYmru-Zr1wDN2PZqVNqKJjH-u9OW8MFy_9IF1zejiLUVnrfTTFoM8DsVwNq1gSfj3kj4KILpkBvLcNfu-8Cgyiflpv9QowhIy8efWYipKdtGLJypJcZUvp36ofwozgJztnrJwzi9W6Vo324iiVPBEWEVXQlhknJOnTMFMWyhXDMS1st3BxK5F03W7rHyHROROK72TKphRjY-DtS6Xh0Frj4ra_nf9",
      featured: false
    },
    {
      id: "flatweave",
      name: "Flatweave",
      tagline: "Contemporary Geometry",
      blurb: "Reversible, lightweight and graphic — flatwoven on traditional pit looms.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoaeoDe9PfoNXoF0PTcJoqJT-F4_xq-ofOdnd7DFDAa61jgGmcaHORCA3lQXBPO5gmEET2q-nfali1GzyxzuttZ_FQsRQb9BJVQr1GMSNxOxfuKGWEX1lO2dsD-50iQrmUQhvSV3atDFhGL7VdKVkg6gpREM7o6XZho1ijJ2mtHC4e1EtWSyzpHyjeRdp94lkStPsR3QTOITyMNWIEzLLggd_AB7jdLvMIBBEHhC5tdAaEquF21WJF1miBOQYEyCT7voQbVt5bll09",
      featured: false
    }
  ],

  products: [
    {
      id: "azure-handloom",
      name: "The Azure Handloom",
      category: "handloom",
      price: 2600,
      badge: "Masterpiece No. 742",
      tagline: '"A study in the rhythmic stillness of coastal horizons, captured in a dense weave of Himalayan wool and raw mulberry silk."',
      story: "Inspired by the transition of light over the Aegean sea, The Azure Handloom represents over 600 hours of meticulous craftsmanship. Each piece is hand-knotted by our master weavers in Nepal, using traditional techniques passed down through generations. The subtle variations in tone are achieved through small-batch hand-dyeing, ensuring no two rugs are identical.",
      specs: [
        { label: "Composition", value: "70% Pure Wool<br>30% Raw Silk" },
        { label: "Density", value: "150 Knots/Inch²<br>High Definition" },
        { label: "Craft Type", value: "Traditional Handloom" },
        { label: "Origin", value: "Bhaktapur Atelier" }
      ],
      dimensions: ["180 x 270 CM", "240 x 300 CM", "BESPOKE SIZE"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBF42GC5G3UJgA-Rp5lo6iy7XA5ziab_QiKxW3jnMu4oeu9KFAqzojAkbld0qzGKXeiAz9NTiAgbxWImPC_jZ4wVvb2keb7RoCwEHAK7EMVN6SIbdJdj0dUk-E4d5fcEtoq82jq87YNj25zgU2Mq0rYtPW1O-KgsUndUVjyvTdygz1iKeQ5z_b40EJKJelLvJTcitrlNDBf_cDEyZTuP5uSWHABIsmzcqZ_tnAjugzZIItruFeXa02s_M8wKBHHO8QnpTVC8-6Ud4x4",
      gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBF42GC5G3UJgA-Rp5lo6iy7XA5ziab_QiKxW3jnMu4oeu9KFAqzojAkbld0qzGKXeiAz9NTiAgbxWImPC_jZ4wVvb2keb7RoCwEHAK7EMVN6SIbdJdj0dUk-E4d5fcEtoq82jq87YNj25zgU2Mq0rYtPW1O-KgsUndUVjyvTdygz1iKeQ5z_b40EJKJelLvJTcitrlNDBf_cDEyZTuP5uSWHABIsmzcqZ_tnAjugzZIItruFeXa02s_M8wKBHHO8QnpTVC8-6Ud4x4",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC0QYpo7Yo65nFmjSNeosrhbQBxOqDMI2qC5mfgy6KhaaisUu1af5v4RQahq_PBbJEJ_NyLhXfvp-JSA2rAWaXKkx2AMi_CPSM5Sv3ozL8ZUNCkDlz0CN57AE_QMyZSnmNSqqjvpEuTRBNRjbr7sb7wK0jvhN8nFS7K6417zlMfBt0ZWEaACxBV0AlRsfSaawx1BKKn6cBCP1yVrJbq9IeMXSyQ33Xs7LwTzPw0PufhWs0aQF5zoMh__4e8PFV67r8sMR2z8oXruwh1",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD9oUjxxgzyO_YhVzGIzibeYTxHOcEMJE5A21cR9DG2GRVDsqPYgh1MPdbjD_6hjNOTt_KSBp1rHO_p8Qd0tgXAObkedmW21yHkdcL1E_DA0h606T9xIAXiqkvx5uXSkEGa0TCXJFPLdHubhJeAUKHEhP47F3j7_b3pLh-63L1wie05RgS3cSEooWa4GdxKPpYRWOkt-5Ah1TBZO1i635t8yguhBEe4vzxlqnc2P4pE79rpnwTyfUxA_AxAniVh65wfYE1Uv4rQ-TR0"
      ],
      craft: {
        title: "The Slow Craft of Handloom",
        text: [
          "At Loom Rugs, we reject the haste of industrial production. Our handloom rugs are birthed through a rhythmic dialogue between the weaver and the loom — a process that has remained largely unchanged for centuries.",
          "The wool and silk blend is meticulously carded and spun by hand to ensure the fibers retain their natural luster and strength. The result is a surface that reacts to light, changing mood from morning to twilight."
        ]
      },
      features: [
        { icon: "factory", title: "Artisanal Technique", text: "The handloom technique provides a structural integrity that machine-made rugs cannot replicate. Our looms are manually operated, allowing for slight organic tension shifts that give the rug its unique soul and durability." },
        { icon: "location_on", title: "Provenance", text: "Ethically sourced from our in-house atelier in Bhaktapur. We maintain a closed-loop production cycle, ensuring every artisan is fairly compensated and the environment is respected during the dyeing process." },
        { icon: "sanitizer", title: "Enduring Care", text: "Professional cleaning recommended every 3-5 years. Vacuum without a beater bar. For minor spills, blot with a clean damp cloth using only lukewarm water and pH-neutral soap." }
      ]
    },
    {
      id: "aether-silk",
      name: "Aether Silk Rug",
      category: "handloom",
      price: 3200,
      badge: "Atelier Edition",
      tagline: '"A masterwork of tactile restraint — the high-gloss sheen of Mulberry silk with the structural integrity of hand-spun wool."',
      story: "Woven slowly on traditional vertical looms, the Aether Silk rug is the culmination of eleven months of work. The 80/20 silk-wool blend is carded and spun by hand so the fibres keep their natural luster. Its subtle geometric pattern reveals itself differently at every hour of the day.",
      specs: [
        { label: "Composition", value: "80% Pure Silk<br>20% Hand-Spun Wool" },
        { label: "Density", value: "High-Density Weave<br>Fine Detail" },
        { label: "Craft Type", value: "Traditional Handloom" },
        { label: "Origin", value: "Varanasi Atelier" }
      ],
      dimensions: ["180 x 270 CM", "240 x 300 CM", "BESPOKE SIZE"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3KC0HQQDjKFe01WQwRIN2ifX3D4CrZaKHACqvDThBH7nwmKha-_cxftVvq_d8obbejrL13EHKcn9UkUqqnc_BrrhG3OksZvgcdW-1zZlW6W_t0j6KQD73zabYOLoaKmxkvq_maEzqfKaE9sMoN0nt5uJtx_AM09939u61krpzoSea7EW-6pOATwaD19gEytWi2WA6PoRxACOSSSWwu__DUSZYDo3rzJGtFP2aBfnrKjs61_aSDrlfLv14ckeGQFBPU_fxNHQ_onlj",
      gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB3KC0HQQDjKFe01WQwRIN2ifX3D4CrZaKHACqvDThBH7nwmKha-_cxftVvq_d8obbejrL13EHKcn9UkUqqnc_BrrhG3OksZvgcdW-1zZlW6W_t0j6KQD73zabYOLoaKmxkvq_maEzqfKaE9sMoN0nt5uJtx_AM09939u61krpzoSea7EW-6pOATwaD19gEytWi2WA6PoRxACOSSSWwu__DUSZYDo3rzJGtFP2aBfnrKjs61_aSDrlfLv14ckeGQFBPU_fxNHQ_onlj",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBhRbh6aBwTbfnFBu823vcnS6ltgWTqQLPp2spzHirWuYpFip5tJ_Omt6l8xqX2I_vRwcdf82ZaAM6xLUxMhJ_FGSHdFimQPf_XNzdS5H8NJg-utbzCJjgbMDC239mBxo8nA7hS5HxHekOJ3aMwkXV4A5DmJw31WuaTKeF9LImXIzm66maSxm7j4MfwaTnff2CEdmUyQOBmjj1_ijzHTVxXeIGCr3y9wqV7g5sOlJd5Mbvja5l1KZFqS7Fdn7nF-mFuM0a_DSAOQUnL",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAHppCnnrZ_P5ZZNWeaJ1gJdrcBo3NjAyzvZFNQ4Ma3HuFAeceIvEbgNfeaYmXn8YYis1f0JvxYSTK5y371Zdad-8XaA_WjXcC_GoD1iZMk3GGxAITj4tcWCuzHkI9j8X8EDAdQ-HjKiD22AjfQveLtiL1DMsTAKAE_Y2p-_7YjA2hITdRFqhJC2samsxXXesAoDCqjgqnUiE8RMDA7xr-f2cRRztk-CjR4m-bIkD44p_mpbr81mq8el9-nFAuWnDAjWVd_PeKgqKdH"
      ],
      craft: {
        title: "The Slow Craft of Handloom",
        text: [
          "At Loom Rugs, we reject the haste of industrial production. Our handloom silk rugs are birthed through a rhythmic dialogue between the weaver and the loom — a process that has remained largely unchanged for centuries.",
          "The 80/20 silk-wool blend is meticulously carded and spun by hand to ensure the fibers retain their natural luster and strength. The result is a surface that reacts to light, changing mood from morning to twilight."
        ]
      },
      features: [
        { icon: "factory", title: "Artisanal Technique", text: "Hand-operated vertical looms allow organic tension shifts that machine-made rugs cannot replicate — the reason each Aether piece carries its own quiet character." },
        { icon: "location_on", title: "Provenance", text: "Woven in our Varanasi atelier under fair-trade conditions, with organic pigments and a closed-loop dyeing cycle that respects both artisan and environment." },
        { icon: "sanitizer", title: "Enduring Care", text: "Professional cleaning every 3-5 years. Vacuum without a beater bar. Blot spills immediately with a clean damp cloth and pH-neutral soap." }
      ]
    },
    {
      id: "mist-loom",
      name: "The Mist Loom",
      category: "handloom",
      price: 1450,
      badge: "Masterpiece No. 518",
      tagline: '"Soft grey and silver, woven like morning fog over still water."',
      story: "The Mist Loom is a study in restraint. A wool and linen blend in the palest greys, it is woven for rooms where light — not pattern — is the protagonist. Subtle tonal shifts appear as the sun moves across the weave.",
      specs: [
        { label: "Composition", value: "60% Pure Wool<br>40% Natural Linen" },
        { label: "Density", value: "120 Knots/Inch²<br>Medium Fine" },
        { label: "Craft Type", value: "Handloom Weave" },
        { label: "Origin", value: "Bhaktapur Atelier" }
      ],
      dimensions: ["160 x 230 CM", "200 x 300 CM", "BESPOKE SIZE"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0QYpo7Yo65nFmjSNeosrhbQBxOqDMI2qC5mfgy6KhaaisUu1af5v4RQahq_PBbJEJ_NyLhXfvp-JSA2rAWaXKkx2AMi_CPSM5Sv3ozL8ZUNCkDlz0CN57AE_QMyZSnmNSqqjvpEuTRBNRjbr7sb7wK0jvhN8nFS7K6417zlMfBt0ZWEaACxBV0AlRsfSaawx1BKKn6cBCP1yVrJbq9IeMXSyQ33Xs7LwTzPw0PufhWs0aQF5zoMh__4e8PFV67r8sMR2z8oXruwh1",
      gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC0QYpo7Yo65nFmjSNeosrhbQBxOqDMI2qC5mfgy6KhaaisUu1af5v4RQahq_PBbJEJ_NyLhXfvp-JSA2rAWaXKkx2AMi_CPSM5Sv3ozL8ZUNCkDlz0CN57AE_QMyZSnmNSqqjvpEuTRBNRjbr7sb7wK0jvhN8nFS7K6417zlMfBt0ZWEaACxBV0AlRsfSaawx1BKKn6cBCP1yVrJbq9IeMXSyQ33Xs7LwTzPw0PufhWs0aQF5zoMh__4e8PFV67r8sMR2z8oXruwh1",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAHppCnnrZ_P5ZZNWeaJ1gJdrcBo3NjAyzvZFNQ4Ma3HuFAeceIvEbgNfeaYmXn8YYis1f0JvxYSTK5y371Zdad-8XaA_WjXcC_GoD1iZMk3GGxAITj4tcWCuzHkI9j8X8EDAdQ-HjKiD22AjfQveLtiL1DMsTAKAE_Y2p-_7YjA2hITdRFqhJC2samsxXXesAoDCqjgqnUiE8RMDA7xr-f2cRRztk-CjR4m-bIkD44p_mpbr81mq8el9-nFAuWnDAjWVd_PeKgqKdH"
      ],
      craft: {
        title: "Wool & Linen, Hand-Spun",
        text: [
          "Linen gives the Mist Loom its dry, matte clarity; wool gives it warmth underfoot. Both fibres are hand-spun in small batches so no two runs are identical.",
          "The weave is deliberately kept low and even, letting the natural irregularities of the yarn read as texture rather than pattern."
        ]
      },
      features: [
        { icon: "factory", title: "Artisanal Technique", text: "Handloom weaving on manually operated frames produces a flat, reversible textile with a flexibility machine looms cannot achieve." },
        { icon: "location_on", title: "Provenance", text: "Spun and woven in our Bhaktapur atelier using undyed and small-batch dyed natural fibres." },
        { icon: "sanitizer", title: "Enduring Care", text: "Vacuum regularly without a beater bar. Professional wash every 3-5 years. Blot spills with lukewarm water only." }
      ]
    },
    {
      id: "indigo-drift",
      name: "Indigo Drift",
      category: "silk",
      price: 2900,
      badge: "Masterpiece No. 611",
      tagline: '"Deep indigo in slow gradient — matte wool dissolving into shimmering silk."',
      story: "Indigo Drift captures moving water in a still textile. Hand-knotted in Nepal, it uses natural indigo vat-dyeing in successive dips to achieve its layered depth — the reason the blue seems to breathe.",
      specs: [
        { label: "Composition", value: "70% Pure Wool<br>30% Mulberry Silk" },
        { label: "Density", value: "150 Knots/Inch²<br>High Definition" },
        { label: "Craft Type", value: "Hand Knotted" },
        { label: "Origin", value: "Kathmandu Atelier" }
      ],
      dimensions: ["180 x 270 CM", "240 x 300 CM", "BESPOKE SIZE"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9oUjxxgzyO_YhVzGIzibeYTxHOcEMJE5A21cR9DG2GRVDsqPYgh1MPdbjD_6hjNOTt_KSBp1rHO_p8Qd0tgXAObkedmW21yHkdcL1E_DA0h606T9xIAXiqkvx5uXSkEGa0TCXJFPLdHubhJeAUKHEhP47F3j7_b3pLh-63L1wie05RgS3cSEooWa4GdxKPpYRWOkt-5Ah1TBZO1i635t8yguhBEe4vzxlqnc2P4pE79rpnwTyfUxA_AxAniVh65wfYE1Uv4rQ-TR0",
      gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD9oUjxxgzyO_YhVzGIzibeYTxHOcEMJE5A21cR9DG2GRVDsqPYgh1MPdbjD_6hjNOTt_KSBp1rHO_p8Qd0tgXAObkedmW21yHkdcL1E_DA0h606T9xIAXiqkvx5uXSkEGa0TCXJFPLdHubhJeAUKHEhP47F3j7_b3pLh-63L1wie05RgS3cSEooWa4GdxKPpYRWOkt-5Ah1TBZO1i635t8yguhBEe4vzxlqnc2P4pE79rpnwTyfUxA_AxAniVh65wfYE1Uv4rQ-TR0",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBF42GC5G3UJgA-Rp5lo6iy7XA5ziab_QiKxW3jnMu4oeu9KFAqzojAkbld0qzGKXeiAz9NTiAgbxWImPC_jZ4wVvb2keb7RoCwEHAK7EMVN6SIbdJdj0dUk-E4d5fcEtoq82jq87YNj25zgU2Mq0rYtPW1O-KgsUndUVjyvTdygz1iKeQ5z_b40EJKJelLvJTcitrlNDBf_cDEyZTuP5uSWHABIsmzcqZ_tnAjugzZIItruFeXa02s_M8wKBHHO8QnpTVC8-6Ud4x4"
      ],
      craft: {
        title: "Natural Indigo, Layer by Layer",
        text: [
          "The gradient is not printed — it is earned. The yarn is dipped repeatedly into natural indigo vats, each dip deepening the tone.",
          "Silk accents catch light along the drift lines, so the rug appears to move as you walk around it."
        ]
      },
      features: [
        { icon: "factory", title: "Artisanal Technique", text: "Hand-knotted at 150 knots per square inch — roughly six months of work for a single weaver." },
        { icon: "location_on", title: "Provenance", text: "Natural indigo, organic mordants and fair-trade weaving in our Kathmandu partner atelier." },
        { icon: "sanitizer", title: "Enduring Care", text: "Professional cleaning only. Rotate every 6 months to even out light exposure. Blot spills immediately." }
      ]
    },
    {
      id: "slate-monolith",
      name: "Slate Monolith",
      category: "hand-knotted",
      price: 2100,
      badge: "Masterpiece No. 405",
      tagline: '"Architectural slate, linear weave — structure made soft."',
      story: "Slate Monolith is built around a quiet grid. High-twist wool is knotted in linear bands that catch light at different angles, giving the dark surface an ever-changing architecture.",
      specs: [
        { label: "Composition", value: "100% High-Twist Wool" },
        { label: "Density", value: "130 Knots/Inch²<br>Fine" },
        { label: "Craft Type", value: "Hand Knotted" },
        { label: "Origin", value: "Bhaktapur Atelier" }
      ],
      dimensions: ["180 x 270 CM", "240 x 300 CM", "BESPOKE SIZE"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuANRl9Wg8IX8MM_mtaY0QIgu336UF5EmFvsxP490K3phoX53fyAcCo2NIePCZgC_YfKIcwaQF9-WYXOAAAIpCy86o6a4is-wOD4sNPNsLhxF_91cfci1ybss-N5_Whqp6qqeLoYDDgzMoYBfuOp-Frwc9cn2GwrwE5_qFXKQng6kG_xYL1-UYVGuY5UUPctCuJZbQuYLlIoDV-Mpk8_GMrsPMaE1lWc6Cgp_QaxfBOGwCbndt5Dv7Nee_scKgRnXl3ewM9iIEwdawxp",
      gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuANRl9Wg8IX8MM_mtaY0QIgu336UF5EmFvsxP490K3phoX53fyAcCo2NIePCZgC_YfKIcwaQF9-WYXOAAAIpCy86o6a4is-wOD4sNPNsLhxF_91cfci1ybss-N5_Whqp6qqeLoYDDgzMoYBfuOp-Frwc9cn2GwrwE5_qFXKQng6kG_xYL1-UYVGuY5UUPctCuJZbQuYLlIoDV-Mpk8_GMrsPMaE1lWc6Cgp_QaxfBOGwCbndt5Dv7Nee_scKgRnXl3ewM9iIEwdawxp",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCfHopAewbqMcsK03vh9PZwnqredAUvTKqLG1ROlvOkGocJKkv9mO6IbSc0QQvMiTb1O9vg65nxAoLZ7_bDVAIjB_UVF9d4d6TkM2U3KwT5wVigr-xW3WuerNSM8XDRjpekxY7rxgB16pROirRdHGEaOQ5Hw0qLpHl_95yaT5GPtj0uzgrw8DGfp4DCawYVPRu_22hF1IoZjSSW-oYR-OnCgKYXltYUoNavz2NElzF69e8on0JTBarrMUwnVTPuRc5kkavNfIDavkL_"
      ],
      craft: {
        title: "Structure in Wool",
        text: [
          "High-twist wool yarn has a springy memory: it recovers after compression and keeps the linear relief crisp for decades.",
          "The grid is charted by hand before weaving begins — one chart error would repeat across the whole field."
        ]
      },
      features: [
        { icon: "factory", title: "Artisanal Technique", text: "Hand-knotted with a carved linear relief that gives a monochrome rug visible depth and shadow." },
        { icon: "location_on", title: "Provenance", text: "Highland wool sourced from certified herds, spun and knotted in Bhaktapur." },
        { icon: "sanitizer", title: "Enduring Care", text: "Vacuum without a beater bar. Professional wash every 3-5 years. Avoid prolonged direct sunlight." }
      ]
    },
    {
      id: "ethereal-blue",
      name: "Ethereal Blue",
      category: "handloom",
      price: 1950,
      badge: "Masterpiece No. 690",
      tagline: '"Airy blue and ivory silk — a coastal morning woven flat."',
      story: "Ethereal Blue is deliberately understated: a soft organic pattern in translucent blues with ivory silk detail, made for sun-drenched, serene rooms.",
      specs: [
        { label: "Composition", value: "75% Pure Wool<br>25% Raw Silk" },
        { label: "Density", value: "140 Knots/Inch²<br>Fine" },
        { label: "Craft Type", value: "Handloom Weave" },
        { label: "Origin", value: "Kathmandu Atelier" }
      ],
      dimensions: ["160 x 230 CM", "240 x 300 CM", "BESPOKE SIZE"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDV5_1GqYQHzmpBwIoL4yamzwyFbmYXnMNjgqjcclT2ycDXsLmst8w54LqOJmg4Pwh4CJv2Zmavigz7qliZwCURks8Szxew8AO9jMk-rmUPJFGhNGPDw0ZEOmV22USKyPilb6VPn0hpyyJl61pKYjBuwvQ_6_zMvCJmFaixNufBxKas4B0gyOTPquQZp39aV-6n-NkBQZI9ArNb5RihvQPE225D-UvQs-Y0VlW7QEoLJyhTx8n9en6vM-Rxz9ifzSLMkOOkhO9-tCER",
      gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDV5_1GqYQHzmpBwIoL4yamzwyFbmYXnMNjgqjcclT2ycDXsLmst8w54LqOJmg4Pwh4CJv2Zmavigz7qliZwCURks8Szxew8AO9jMk-rmUPJFGhNGPDw0ZEOmV22USKyPilb6VPn0hpyyJl61pKYjBuwvQ_6_zMvCJmFaixNufBxKas4B0gyOTPquQZp39aV-6n-NkBQZI9ArNb5RihvQPE225D-UvQs-Y0VlW7QEoLJyhTx8n9en6vM-Rxz9ifzSLMkOOkhO9-tCER",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAHppCnnrZ_P5ZZNWeaJ1gJdrcBo3NjAyzvZFNQ4Ma3HuFAeceIvEbgNfeaYmXn8YYis1f0JvxYSTK5y371Zdad-8XaA_WjXcC_GoD1iZMk3GGxAITj4tcWCuzHkI9j8X8EDAdQ-HjKiD22AjfQveLtiL1DMsTAKAE_Y2p-_7YjA2hITdRFqhJC2samsxXXesAoDCqjgqnUiE8RMDA7xr-f2cRRztk-CjR4m-bIkD44p_mpbr81mq8el9-nFAuWnDAjWVd_PeKgqKdH"
      ],
      craft: {
        title: "Light as Material",
        text: [
          "Silk highlights are floated above the wool ground so they catch daylight — the pattern never looks the same twice.",
          "The palette is achieved with low-temperature botanical dye baths to keep the blues transparent rather than flat."
        ]
      },
      features: [
        { icon: "factory", title: "Artisanal Technique", text: "Handloom weaving keeps the pile low and the surface luminous, ideal for silk highlight work." },
        { icon: "location_on", title: "Provenance", text: "Woven in Kathmandu with Himalayan wool and mulberry silk from certified cooperatives." },
        { icon: "sanitizer", title: "Enduring Care", text: "Professional cleaning every 3-5 years. Blot spills instantly — never rub silk." }
      ]
    },
    {
      id: "obsidian-plains",
      name: "Obsidian Plains",
      category: "jute",
      price: 1200,
      badge: "Archive No. 233",
      tagline: '"Charcoal and slate in a grounded, gallery-quiet gradient."',
      story: "Obsidian Plains pairs high-twist wool with natural jute for a rug that is at once earthy and architectural. The gradient is subtle — a horizon line you feel more than see.",
      specs: [
        { label: "Composition", value: "60% Pure Wool<br>40% Natural Jute" },
        { label: "Density", value: "Flatweave<br>Reversible" },
        { label: "Craft Type", value: "Flatweave" },
        { label: "Origin", value: "Panipat Atelier" }
      ],
      dimensions: ["160 x 230 CM", "200 x 300 CM", "BESPOKE SIZE"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMacDE1ZVeHaodZoZMZUkCUKqJcUjaovyJO9rUHTYUpnjW_K_qRrsFTJMHPKVPjCSvzlu2rQvLhUC1W7aTmZsZrXB4vM6i6g2W6Dgl0U0ghg7XnZ48UFz1bxi-iAvhQOdMKGM75CZ_2fzjN6RVhNb1_uY06tPeZto1cNPKB2_PoQa5VPrTEnhvLTCpPkQRdDzYojC7iuEp8l5fDditXVjKKwAnPtkEaTA3wOZDT5SGTho7KSnkCuYVi5Etbp_-z19-6TLfVeo9FVXc",
      gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAMacDE1ZVeHaodZoZMZUkCUKqJcUjaovyJO9rUHTYUpnjW_K_qRrsFTJMHPKVPjCSvzlu2rQvLhUC1W7aTmZsZrXB4vM6i6g2W6Dgl0U0ghg7XnZ48UFz1bxi-iAvhQOdMKGM75CZ_2fzjN6RVhNb1_uY06tPeZto1cNPKB2_PoQa5VPrTEnhvLTCpPkQRdDzYojC7iuEp8l5fDditXVjKKwAnPtkEaTA3wOZDT5SGTho7KSnkCuYVi5Etbp_-z19-6TLfVeo9FVXc",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCya9pJX1u3kGXIYNXTWVgZlKaEd4L1dKM2eJqZ9yqnYdR87HRdYmru-Zr1wDN2PZqVNqKJjH-u9OW8MFy_9IF1zejiLUVnrfTTFoM8DsVwNq1gSfj3kj4KILpkBvLcNfu-8Cgyiflpv9QowhIy8efWYipKdtGLJypJcZUvp36ofwozgJztnrJwzi9W6Vo324iiVPBEWEVXQlhknJOnTMFMWyhXDMS1st3BxK5F03W7rHyHROROK72TKphRjY-DtS6Xh0Frj4ra_nf9"
      ],
      craft: {
        title: "Wool Meets Jute",
        text: [
          "Jute supplies structure and sustainability; wool supplies softness. The two are co-loomed so the transition between fibres is seamless.",
          "Being reversible, the rug can be flipped to even out wear — a practical heirloom detail."
        ]
      },
      features: [
        { icon: "factory", title: "Artisanal Technique", text: "Flatwoven on traditional pit looms — reversible, lightweight and remarkably durable." },
        { icon: "location_on", title: "Provenance", text: "Natural jute from certified farms, hand-finished in our Panipat atelier." },
        { icon: "sanitizer", title: "Enduring Care", text: "Shake out or vacuum without a beater bar. Keep dry — jute dislikes standing moisture." }
      ]
    },
    {
      id: "terracotta-moss",
      name: "Terracotta Moss",
      category: "hand-tufted",
      price: 950,
      badge: "Archive No. 178",
      tagline: '"Warm terracotta with a high-pile embrace."',
      story: "Terracotta Moss is comfort made visible — a high-pile hand-tufted rug in earthen reds, carved by hand to give the surface its soft topography.",
      specs: [
        { label: "Composition", value: "100% New Zealand Wool" },
        { label: "Density", value: "High-Pile<br>Hand-Trimmed" },
        { label: "Craft Type", value: "Hand Tufted" },
        { label: "Origin", value: "Panipat Atelier" }
      ],
      dimensions: ["160 x 230 CM", "200 x 300 CM", "BESPOKE SIZE"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD72hl4bP5mw84s1ycAKLGhNppCFtcrnj76r_A2ypL4DvRdW9Wg87ROxdfFNfUY-RNnBO3nh4Iu4oEYoQivjZBxkUQKZ277mxN5D2AnYjDipJoKw74HUGZugQINrpLH9VoGqT_KZpyqioiOGbjC_uSesdzzlwPcuVpTb6IQb2BDDFa4kc77C35mPJQmQ5D1zc43Rh9uuz_HBx14Ci7Nj1N2qEH88liw3Ghb8_LOUGDBl3RsDEz9XZmcEwrgEy1qQwxnVow2AVbM9iub",
      gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD72hl4bP5mw84s1ycAKLGhNppCFtcrnj76r_A2ypL4DvRdW9Wg87ROxdfFNfUY-RNnBO3nh4Iu4oEYoQivjZBxkUQKZ277mxN5D2AnYjDipJoKw74HUGZugQINrpLH9VoGqT_KZpyqioiOGbjC_uSesdzzlwPcuVpTb6IQb2BDDFa4kc77C35mPJQmQ5D1zc43Rh9uuz_HBx14Ci7Nj1N2qEH88liw3Ghb8_LOUGDBl3RsDEz9XZmcEwrgEy1qQwxnVow2AVbM9iub",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA8qI_OYJx3H1QnRA4RQojJURo7HrdPdLdc6UYLi-PhZc0OYSaispAIFel-l1l4J_RezfANhah4vfsE7OKpImjrnxPyE9GGXN_Z7wjrrFkzE4fgr9UvsgJTNArDle4P3z-D_ocfMI3e3WCbtvDYylRwfrrR8nB70XZZXOgQtaF75mxZsB8wNbiGvbREO8xVdSNnaloHg_f9OFYCPoWFr2pKHqQEzE-Z7g0U2RyAEj1VNyW1kAWGVQQ143e_Wih42xqow0G4TXJoe23R"
      ],
      craft: {
        title: "Sculpted by Hand",
        text: [
          "A hand-tufting gun pushes wool yarn through a primary backing; the pile is then sheared and carved by a finisher's blade.",
          "The carving step is where the pattern gains its depth — every contour is cut freehand."
        ]
      },
      features: [
        { icon: "factory", title: "Artisanal Technique", text: "Hand-tufted and hand-trimmed, with sculpted pile heights that machine shearing cannot match." },
        { icon: "location_on", title: "Provenance", text: "New Zealand wool on a natural latex backing, finished in our Panipat atelier." },
        { icon: "sanitizer", title: "Enduring Care", text: "Vacuum gently without a beater bar. Professional cleaning every 3-5 years." }
      ]
    },
    {
      id: "lunar-drift",
      name: "Lunar Drift",
      category: "silk",
      price: 2400,
      badge: "Masterpiece No. 701",
      tagline: '"Pure silk in ivory — a quiet shimmer that moves with the light."',
      story: "Lunar Drift is our purest silk statement: delicate abstract patterns woven in white and beige, designed to read as light itself. A piece for the collector who prefers whisper to statement.",
      specs: [
        { label: "Composition", value: "100% Mulberry Silk" },
        { label: "Density", value: "200 Knots/Inch²<br>Very High Definition" },
        { label: "Craft Type", value: "Hand Knotted" },
        { label: "Origin", value: "Varanasi Atelier" }
      ],
      dimensions: ["180 x 270 CM", "240 x 300 CM", "BESPOKE SIZE"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCreovVWS4LgxS2BEEn0NYvN6hHCVVPPcb3E2nMtkC-Avkfz7no3Ix06VQLNnaBcicIzz1eQIkdVkMz4WOgy1uPpG-pyJTOddjkv7FAeFC9d9O19JQB9BRoXSmkDY4wT0NNODdrvTea6xBPw3qCPoKTeWSmOsnqt4U0778dFR6FTnLrL1bbqJ7Yz3Ab9drhPR3PcX8CoVwUwRuY3RXEm37fnev1dGS8epgaImlyUUYTQQAFQ8h-mze94uuK958zT6f3rZinnu2IeRrK",
      gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCreovVWS4LgxS2BEEn0NYvN6hHCVVPPcb3E2nMtkC-Avkfz7no3Ix06VQLNnaBcicIzz1eQIkdVkMz4WOgy1uPpG-pyJTOddjkv7FAeFC9d9O19JQB9BRoXSmkDY4wT0NNODdrvTea6xBPw3qCPoKTeWSmOsnqt4U0778dFR6FTnLrL1bbqJ7Yz3Ab9drhPR3PcX8CoVwUwRuY3RXEm37fnev1dGS8epgaImlyUUYTQQAFQ8h-mze94uuK958zT6f3rZinnu2IeRrK",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB3KC0HQQDjKFe01WQwRIN2ifX3D4CrZaKHACqvDThBH7nwmKha-_cxftVvq_d8obbejrL13EHKcn9UkUqqnc_BrrhG3OksZvgcdW-1zZlW6W_t0j6KQD73zabYOLoaKmxkvq_maEzqfKaE9sMoN0nt5uJtx_AM09939u61krpzoSea7EW-6pOATwaD19gEytWi2WA6PoRxACOSSSWwu__DUSZYDo3rzJGtFP2aBfnrKjs61_aSDrlfLv14ckeGQFBPU_fxNHQ_onlj"
      ],
      craft: {
        title: "The Finest Weave We Make",
        text: [
          "At 200 knots per inch, Lunar Drift demands exceptional eyesight and patience — roughly nine months of weaving.",
          "Undyed mulberry silk keeps its natural ivory tone, so the rug's colour is the fibre's own."
        ]
      },
      features: [
        { icon: "factory", title: "Artisanal Technique", text: "Our highest knot density — detail so fine the pattern appears drawn rather than woven." },
        { icon: "location_on", title: "Provenance", text: "Sourced mulberry silk, fair-trade weaving in our Varanasi atelier." },
        { icon: "sanitizer", title: "Enduring Care", text: "Professional silk cleaning only. Avoid vacuum beater bars. Keep out of direct sunlight." }
      ]
    }
  ]
};
