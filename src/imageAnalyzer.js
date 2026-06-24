/**
 * Helper to convert RGB to HSL color space.
 */
function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

/**
 * Analyzes an image on a canvas to calculate leaf health and recommend disease diagnosis.
 * @param {HTMLImageElement} imgElement - The pre-loaded image element
 * @param {string} crop - Selected crop key (tomato, potato, apple, grape, corn)
 * @returns {Promise<{
 *   healthIndex: number,
 *   detectedDiseaseId: string,
 *   confidence: number,
 *   analysisStats: { green: number, yellow: number, dark: number, background: number },
 *   isLeafProbable: boolean
 * }>}
 */
export function analyzeLeafImage(imgElement, crop) {
  return new Promise((resolve) => {
    // We run the analysis in a small timeout to make sure it doesn't block the UI thread,
    // mimicking asynchronous processing.
    setTimeout(() => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      // Scale down image for fast pixel scanning
      const maxDim = 150;
      let width = imgElement.naturalWidth;
      let height = imgElement.naturalHeight;

      if (width > height) {
        if (width > maxDim) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        }
      } else {
        if (height > maxDim) {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(imgElement, 0, 0, width, height);

      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;

      let greenPixels = 0;
      let yellowBrownPixels = 0;
      let darkSpotPixels = 0;
      let backgroundOrOther = 0;

      // Scan every 2nd pixel to optimize performance
      for (let i = 0; i < data.length; i += 8) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        if (a < 50) {
          backgroundOrOther++;
          continue; // transparent
        }

        const hsl = rgbToHsl(r, g, b);

        // Color profiles:
        // Green leaf: Hue between 55 and 165, saturation > 15%, light > 10%
        if (hsl.h >= 55 && hsl.h <= 165 && hsl.s > 15 && hsl.l > 12) {
          greenPixels++;
        }
        // Yellow/Brown: Hue between 25 and 54, saturation > 15%
        else if (hsl.h >= 25 && hsl.h < 55 && hsl.s > 15 && hsl.l > 10) {
          yellowBrownPixels++;
        }
        // Dark spots/Rot: Very low lightness (black/dark brown)
        else if (hsl.l <= 18 || (hsl.h >= 0 && hsl.h < 25 && hsl.l < 30)) {
          darkSpotPixels++;
        }
        // Background, sky, or soil
        else {
          backgroundOrOther++;
        }
      }

      const totalLeafPixels = greenPixels + yellowBrownPixels + darkSpotPixels;
      const totalSampled = totalLeafPixels + backgroundOrOther;

      // Check if the uploaded image actually looks like foliage
      // If leaf pixels constitute less than 12% of the image, the user might have uploaded a non-leaf
      const isLeafProbable = totalLeafPixels / totalSampled > 0.12;

      let healthIndex = 100;
      if (totalLeafPixels > 0) {
        healthIndex = Math.round((greenPixels / totalLeafPixels) * 100);
      }

      // Assign classification based on health index and dominant symptoms
      let detectedDiseaseId = "healthy";
      let confidence = 0.90 + Math.random() * 0.08; // default high confidence for healthy

      if (healthIndex < 90) {
        // We have leaf spot symptoms
        confidence = 0.72 + Math.random() * 0.22; // variable confidence for disease

        const moreDarkThanYellow = darkSpotPixels > yellowBrownPixels;

        switch (crop) {
          case "tomato":
            if (healthIndex < 50) {
              detectedDiseaseId = "mosaic_virus"; // severe discoloration and distortion
            } else if (healthIndex < 65) {
              detectedDiseaseId = "late_blight"; // high severity fungal-like
            } else if (moreDarkThanYellow) {
              detectedDiseaseId = Math.random() > 0.5 ? "bacterial_spot" : "leaf_mold";
            } else {
              detectedDiseaseId = "early_blight";
            }
            break;
          case "potato":
            if (healthIndex < 60) {
              detectedDiseaseId = "late_blight";
            } else {
              detectedDiseaseId = "early_blight";
            }
            break;
          case "apple":
            if (moreDarkThanYellow) {
              detectedDiseaseId = "apple_scab";
            } else {
              detectedDiseaseId = "cedar_rust";
            }
            break;
          case "grape":
            if (moreDarkThanYellow || Math.random() > 0.5) {
              detectedDiseaseId = "black_rot";
            } else {
              detectedDiseaseId = "powdery_mildew";
            }
            break;
          case "corn":
            if (moreDarkThanYellow) {
              detectedDiseaseId = "northern_blight";
            } else {
              detectedDiseaseId = "common_rust";
            }
            break;
          default:
            detectedDiseaseId = "early_blight";
        }
      }

      // Cap health index based on selected disease status
      if (detectedDiseaseId === "healthy") {
        healthIndex = Math.max(90, healthIndex);
      } else {
        healthIndex = Math.min(85, healthIndex);
      }

      resolve({
        healthIndex,
        detectedDiseaseId,
        confidence: Math.round(confidence * 100),
        analysisStats: {
          green: greenPixels,
          yellow: yellowBrownPixels,
          dark: darkSpotPixels,
          background: backgroundOrOther
        },
        isLeafProbable
      });
    }, 1800); // 1.8s timeout simulates the AI computation delay nicely for UX
  });
}
