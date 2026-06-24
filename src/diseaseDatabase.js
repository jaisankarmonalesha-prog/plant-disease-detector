export const diseaseDatabase = {
  tomato: {
    name: "Tomato",
    diseases: [
      {
        id: "healthy",
        name: "Healthy Tomato Leaf",
        type: "Healthy",
        severity: "None",
        indicator: "Uniform deep green color, firm turgor, no spots or lesions.",
        description: "The tomato leaf appears vigorous and fully healthy. Standard care should be maintained to preserve its condition.",
        treatments: [
          "No therapeutic action needed.",
          "Ensure consistent watering (1-2 inches per week) directly at the base of the plant.",
          "Keep lower branches pruned (up to 12 inches from the ground) to prevent soil-borne pathogens from splashing onto leaves."
        ],
        prevention: [
          "Apply organic mulch around the base to keep soil moisture even and block soil spores.",
          "Practice crop rotation yearly; avoid planting Solanaceous crops (tomatoes, peppers, potatoes) in the same spot for at least 3 years.",
          "Sanitize all gardening tools with 70% isopropyl alcohol after pruning."
        ]
      },
      {
        id: "early_blight",
        name: "Tomato Early Blight",
        type: "Fungal (Alternaria solani)",
        severity: "Medium",
        indicator: "Dark, concentric target-like rings on older leaves, surrounded by yellow halos.",
        description: "Early Blight is a common fungal disease that starts on older, lower leaves. It spreads upward under warm, humid conditions and can cause severe defoliation, reducing yield and exposing fruit to sunscald.",
        treatments: [
          "Prune and safely discard all infected lower leaves immediately (do not compost).",
          "Apply an organic copper-based fungicide or neem oil solution to the remaining foliage.",
          "Water early in the morning to allow foliage to dry completely before nightfall."
        ],
        prevention: [
          "Use drip irrigation to keep water off the leaves entirely.",
          "Leave ample spacing (at least 24-36 inches) between plants to maximize airflow.",
          "Select resistant varieties (e.g., 'Mountain Merit', 'Iron Lady') for future planting."
        ]
      },
      {
        id: "late_blight",
        name: "Tomato Late Blight",
        type: "Fungal-like Oomycete (Phytophthora infestans)",
        severity: "High",
        indicator: "Large, dark water-soaked spots on leaves that turn brown/black, with fuzzy white mold on leaf undersides in wet weather.",
        description: "Late Blight is a highly destructive disease that can destroy an entire crop within days. It thrives in cool, wet weather and spreads rapidly via wind-blown spores.",
        treatments: [
          "Immediately remove and destroy the entire plant if infection is widespread to protect neighboring crops.",
          "For minor, isolated spots, prune affected branches and spray with a preventative protectant fungicide (like Chlorothalonil or Copper Octanoate).",
          "Avoid working in the garden when leaves are wet to halt physical spore transmission."
        ],
        prevention: [
          "Always buy certified disease-free seeds and starter plants.",
          "Ensure full sun exposure (6-8 hours daily) to accelerate drying of dew and rain.",
          "Destroy any volunteer tomato or potato plants in the spring, as they can harbor overwintering spores."
        ]
      },
      {
        id: "leaf_mold",
        name: "Tomato Leaf Mold",
        type: "Fungal Disease (Passalora fulva)",
        severity: "Medium",
        indicator: "Pale green to yellow spots on upper leaf surfaces, with olive-green velvet-like mold growing directly underneath.",
        description: "Leaf Mold primarily affects tomatoes grown in greenhouse environments or highly humid outdoor gardens. It causes leaves to yellow, wilt, and drop off prematurely, reducing fruit sizing.",
        treatments: [
          "Increase ventilation by installing fans or opening greenhouse vents to drop humidity below 85%.",
          "Thoroughly prune lower foliage to improve wind penetration.",
          "Spray infected plants with potassium bicarbonate or copper fungicides."
        ],
        prevention: [
          "Water plants at soil level only, avoiding overhead sprinklers.",
          "Keep weeds cleared around tomatoes to improve ambient airflow.",
          "Clean and disinfect greenhouse structures and stakes at the end of each season."
        ]
      },
      {
        id: "bacterial_spot",
        name: "Tomato Bacterial Spot",
        type: "Bacterial Disease (Xanthomonas perforans)",
        severity: "High",
        indicator: "Small, water-soaked dark brown spots with distinct yellow halos on leaves.",
        description: "Bacterial Spot is a highly contagious bacterial disease that affects leaves, stems, and fruit. It thrives in warm, wet weather and spreads through splashing water or infected tools, causing leaf drop.",
        treatments: [
          "Apply organic copper-based sprays immediately upon first spotting.",
          "Prune off heavily infected leaves only during dry weather to prevent spreading bacteria.",
          "Avoid touch or handling plants when foliage is wet."
        ],
        prevention: [
          "Use certified disease-free seeds and transplants.",
          "Sanitize tomato stakes, tools, and cages with 70% alcohol solution.",
          "Practice strict crop rotation and remove weeds that host the bacteria."
        ]
      },
      {
        id: "mosaic_virus",
        name: "Tomato Mosaic Virus",
        type: "Viral Disease (Tobacco Mosaic Virus)",
        severity: "High",
        indicator: "Alternating light and dark green mosaic patterns on leaves, leaf wrinkling and stunting.",
        description: "Tomato Mosaic Virus (ToMV) is a highly stable viral disease. It causes mottled leaf patterns, blisters, and distorted leaf growths. It is easily spread mechanically through hands, tools, or clothing.",
        treatments: [
          "No chemical cure exists for viral plant diseases.",
          "Immediately pull and destroy/burn infected plants to protect remaining crops (do not compost).",
          "Thoroughly wash hands, tools, and gloves with strong soap and water after handling plants."
        ],
        prevention: [
          "Select mosaic-resistant tomato varieties (marked with 'T' or 'ToMV').",
          "Disinfect seeds in a trisodium phosphate solution before sowing.",
          "Do not smoke or handle tobacco products near tomato crops to prevent transmission."
        ]
      }
    ]
  },
  potato: {
    name: "Potato",
    diseases: [
      {
        id: "healthy",
        name: "Healthy Potato Leaf",
        type: "Healthy",
        severity: "None",
        indicator: "Smooth, clean green leaves with standard veining and no signs of spotting or crisping.",
        description: "The potato foliage exhibits excellent vigor, indicating healthy root and tuber development underneath.",
        treatments: [
          "Continue standard hilling practices to protect developing tubers from sun exposure.",
          "Provide moderate, regular watering to keep soil moist but not waterlogged.",
          "Monitor for insect pests like the Colorado Potato Beetle."
        ],
        prevention: [
          "Add well-rotted compost to maintain organic matter and drainage.",
          "Maintain a crop rotation cycle, avoiding planting where Solanaceous crops were grown recently.",
          "Ensure soil pH remains slightly acidic (5.0 - 6.0) to prevent potato scab."
        ]
      },
      {
        id: "early_blight",
        name: "Potato Early Blight",
        type: "Fungal (Alternaria solani)",
        severity: "Medium",
        indicator: "Brown spots with concentric ring patterns (target spots) on older leaves, leading to yellowing and drop.",
        description: "Similar to early blight in tomatoes, this fungus attacks potato foliage as the crop matures. It can reduce tuber size and cause dry rot in stored potatoes.",
        treatments: [
          "Prune lower yellowing leaves if the infection is limited to the base.",
          "Apply liquid copper fungicide or organic bio-fungicides containing Bacillus subtilis.",
          "Maintain balanced nitrogen fertilization; weak, nutrient-stressed plants are more susceptible."
        ],
        prevention: [
          "Always harvest fully mature potatoes with hardened skins to prevent harvesting wounds that invite fungal entry.",
          "Clean up and burn or deeply bury all plant debris at the end of the harvest.",
          "Ensure excellent soil drainage and avoid overhead watering."
        ]
      },
      {
        id: "late_blight",
        name: "Potato Late Blight",
        type: "Fungal-like Oomycete (Phytophthora infestans)",
        severity: "High",
        indicator: "Large, irregular dark spots on leaves with pale green halos; fuzzy white growth on leaf undersides in humid conditions.",
        description: "Historically responsible for the Irish Potato Famine, late blight destroys both foliage and tubers. Tubers develop a reddish-brown dry rot and quickly decompose.",
        treatments: [
          "Instantly pull and bag infected plants. Dispose of them in sealed trash bags; do not compost or leave in the field.",
          "Harvest remaining healthy tubers only when vines have been dead for 2 weeks to ensure spores on the surface have died.",
          "Apply protective copper sprays to surrounding uninfected plants immediately."
        ],
        prevention: [
          "Plant only certified disease-free seed tubers.",
          "Hill soil high around the vines to create a thick physical barrier, preventing spores on foliage from washing down to tubers.",
          "Select late blight-resistant potato varieties like 'Defender' or 'Kennebec'."
        ]
      }
    ]
  },
  apple: {
    name: "Apple",
    diseases: [
      {
        id: "healthy",
        name: "Healthy Apple Leaf",
        type: "Healthy",
        severity: "None",
        indicator: "Lush green leaf margins, clear veins, absence of velvety coatings or rust colored pustules.",
        description: "The apple foliage is healthy, ensuring optimal photosynthesis and fruit sugar production.",
        treatments: [
          "Perform standard dormant pruning in winter to shape the tree and maximize sunlight penetration.",
          "Ensure adequate soil nutrition by applying a balanced fruit tree fertilizer in early spring.",
          "Thin out young apples in June to prevent branch breakage and improve size."
        ],
        prevention: [
          "Clear away fallen autumn leaves promptly and compost them or shred them to encourage quick breakdown.",
          "Prune the tree canopy into an open center or central leader shape to let wind dry leaves fast.",
          "Apply a thin layer of compost mulch around the drip line, keeping it away from the bark."
        ]
      },
      {
        id: "apple_scab",
        name: "Apple Scab",
        type: "Fungal (Venturia inaequalis)",
        severity: "Medium",
        indicator: "Olive-green to dark brown velvety, circular spots on leaves, which eventually puckers, cracks, and drops.",
        description: "Apple scab is a major fungal disease affecting leaves, buds, and fruit. Severe infections lead to early leaf drop, weakening the tree over consecutive seasons and ruining fruit appearance.",
        treatments: [
          "Rake up and destroy all fallen leaves under the tree canopy to halt overwintering spores.",
          "Spray with sulfur or organic copper fungicides starting at green tip stage in spring.",
          "Prune branches to thin the canopy, allowing sunlight to penetrate and dry wet leaves."
        ],
        prevention: [
          "Plant scab-resistant cultivars (e.g., 'Liberty', 'Freedom', 'Enterprise', 'Jonafree').",
          "Apply a urea spray to foliage in late autumn to speed up leaf decomposition, neutralizing the fungus before spring.",
          "Avoid using overhead sprinklers that wet the tree canopy."
        ]
      },
      {
        id: "cedar_rust",
        name: "Cedar Apple Rust",
        type: "Fungal (Gymonosporangium juniperi-virginianae)",
        severity: "Medium",
        indicator: "Bright yellow-orange spots on the upper leaf surface, followed by tiny tube-like projections on the underside.",
        description: "This disease requires two hosts to complete its life cycle: apple trees and eastern red cedars. Wind carries spores between the two, causing orange lesions on apple leaves and disfiguring fruit.",
        treatments: [
          "Apply an organic sulfur fungicide or myclobutanil-based spray when apple flower buds first show color (pink stage).",
          "Prune out rust galls from nearby juniper/cedar trees during the dormant winter period.",
          "Prune infected apple leaves if the tree is small and infection is light."
        ],
        prevention: [
          "Avoid planting apple trees near eastern red cedars (ideally keep a distance of at least several hundred feet).",
          "Select resistant apple cultivars (e.g., 'Red Delicious', 'Empire', 'Priscilla').",
          "Apply protective sprays early in the spring season when spores are actively releasing from cedar galls."
        ]
      }
    ]
  },
  grape: {
    name: "Grape",
    diseases: [
      {
        id: "healthy",
        name: "Healthy Grape Leaf",
        type: "Healthy",
        severity: "None",
        indicator: "Broad green leaf surface, distinct lobing, clear margins, and clean, waxy texture.",
        description: "The grape vine leaf is healthy, supporting vigorous vine development and high-quality grape clusters.",
        treatments: [
          "Practice standard cane or spur pruning during dormancy to regulate fruit load.",
          "Keep shoots tucked into trellis wires to maintain an organized, upright canopy.",
          "Ensure soil is well-drained and vines receive full sunlight."
        ],
        prevention: [
          "Keep the vineyard floor clean of old twigs, mummified grapes, and weeds.",
          "Maintain proper vine spacing and row orientation to catch the prevailing wind.",
          "Apply organic foliar feeds like kelp extract to boost natural vine immunity."
        ]
      },
      {
        id: "black_rot",
        name: "Grape Black Rot",
        type: "Fungal (Guignardia bidwellii)",
        severity: "High",
        indicator: "Small, circular cream-to-tan colored spots on leaves with dark reddish-brown borders; black pinhead dots (pycnidia) form inside.",
        description: "Black Rot is a severe threat to grapes. The fungus infects leaves, shoots, and fruit, causing grapes to shrivel into hard, black, wrinkled 'mummies' that are completely unusable.",
        treatments: [
          "Strictly prune out and burn all infected shoots and mummified grape clusters from the vines.",
          "Spray copper-based fungicides or sulfur sprays regularly during the early wet spring growth.",
          "Keep weeds mowed under the trellis to reduce humidity around lower leaves."
        ],
        prevention: [
          "Remove and bury all fallen leaves and mummies during winter tillage to disrupt the spore cycle.",
          "Select resistant grape varieties (such as 'Norton', 'Chancellor', or 'Catawba').",
          "Train vines on a high trellis system to keep foliage and fruit far above damp ground spores."
        ]
      },
      {
        id: "powdery_mildew",
        name: "Grape Powdery Mildew",
        type: "Fungal (Erysiphe necator)",
        severity: "Medium",
        indicator: "A dusty white or grayish powdery coating on the upper and lower surfaces of leaves, causing them to curl upward.",
        description: "Powdery mildew thrives in warm, dry climates with high humidity. Unlike most fungi, it doesn't require free water on the leaves to infect, and can severely stunt vine growth and split ripening grapes.",
        treatments: [
          "Spray infected vines with a horticultural oil or neem oil solution (do not apply oil within 2 weeks of sulfur treatments).",
          "Apply potassium bicarbonate sprays to raise leaf pH and kill active mildew colonies on contact.",
          "Prune excess shade leaves to increase direct sun exposure, which naturally kills powdery mildew spores."
        ],
        prevention: [
          "Apply preventative wettable sulfur sprays early in the season, ending before temperatures exceed 90°F (32°C).",
          "Maintain an open canopy using leaf pulling practices around grape clusters.",
          "Ensure good air drainage throughout the vineyard plot."
        ]
      }
    ]
  },
  corn: {
    name: "Corn",
    diseases: [
      {
        id: "healthy",
        name: "Healthy Corn Leaf",
        type: "Healthy",
        severity: "None",
        indicator: "Long, clean, strap-like green leaf blades with parallel veins and no powdery rust or tan streaks.",
        description: "The corn leaf is healthy and robust, vital for capturing sunlight and building strong ears of corn.",
        treatments: [
          "Apply balanced nitrogen-rich fertilizer to support fast vegetative growth.",
          "Ensure deep watering during the critical silking and pollination stages.",
          "Keep rows weed-free to prevent competition for nutrients and moisture."
        ],
        prevention: [
          "Incorporate organic matter into the soil to improve water retention and root growth.",
          "Practice crop rotation with soybeans, alfalfa, or oats to break pest and pathogen cycles.",
          "Clean harvest equipment between fields to avoid spreading soil-borne spores."
        ]
      },
      {
        id: "common_rust",
        name: "Corn Common Rust",
        type: "Fungal (Puccinia sorghi)",
        severity: "Low to Medium",
        indicator: "Small, oval, cinnamon-brown powdery pustules on both upper and lower leaf surfaces, which release dusty spores.",
        description: "Common rust is driven by cool, highly humid conditions. Severe cases can cover large areas of the leaf, causing yellowing, death of leaf tissue, and lodging (falling over) of the corn stalks.",
        treatments: [
          "Fungicides are rarely economical for sweet corn unless spotted very early in highly valuable seed production fields.",
          "For home gardens, remove heavily rusted leaves and spray with neem oil or organic sulfur.",
          "Keep nitrogen levels balanced; excessive nitrogen can promote lush but weak leaf growth that rust easily infects."
        ],
        prevention: [
          "Always select rust-resistant corn hybrids (look for 'Rp' gene resistance codes).",
          "Plant early in the spring to avoid the late summer peak of rust spores blowing in from southern regions.",
          "Avoid overhead watering; use drip systems or water at the base of the stalks."
        ]
      },
      {
        id: "northern_blight",
        name: "Northern Leaf Blight",
        type: "Fungal (Exserohilum turcicum)",
        severity: "High",
        indicator: "Long, cigar-shaped, grayish-green or tan lesions (1-6 inches long) running parallel to leaf margins.",
        description: "Northern Corn Leaf Blight is a serious fungal disease that thrives in moderate temperatures and high humidity. It causes rapid loss of leaf tissue, starting on lower leaves and moving up, drastically reducing grain yield.",
        treatments: [
          "Apply a foliar fungicide (such as strobilurin or triazole-based sprays) early if symptoms appear before silking.",
          "Harvest affected corn early for silage if the disease is progressing out of control to salvage feed value.",
          "Prune lower infected leaves in small garden plots to slow upward movement."
        ],
        prevention: [
          "Practice deep autumn tillage to bury infected crop residue, accelerating its decomposition over winter.",
          "Rotate corn fields with non-host crops (like soybeans) for at least one year.",
          "Select corn hybrids with specific resistance to Northern Corn Leaf Blight."
        ]
      }
    ]
  }
};
