// Teaching model for one fine soda-lime powder and a calcium carbonate additive.
// The rates are illustrative. See README for experimental anchors and limitations.
const Glass = (() => {
  const power = 200, radio = 80, clamp = 0.8;
  const limit = power - radio;
  const settings = {
    carbonate: { min: 0, max: 2, step: 0.1, label: 'Limestone', unit: 'wt%' },
    temperature: { min: 740, max: 880, step: 10, label: 'Peak temperature', unit: '°C' },
    hold: { min: 2, max: 20, step: 1, label: 'Hold time', unit: 'min' }
  };

  function valid(recipe) {
    return Object.entries(settings).every(([key, { min, max, step }]) => {
      const v = recipe?.[key];
      return Number.isFinite(v) && v >= min && v <= max
        && Math.abs(v / step - Math.round(v / step)) < 1e-6;
    });
  }

  function material(porosity, damage, diameter) {
    const solid = 1 - porosity;
    const density = Math.round(2500 * solid);
    // Approximate conduction through the glass network, gas and coarsened cells.
    const conductivity = Math.round(1000 * (0.020 + 0.98 * solid ** 1.3 + 0.025 * damage)) / 1000;
    const strength = 55 * solid ** 1.5 * (1 - 0.88 * damage);
    // Steady conduction across 2 m² of replacement panel, 40 K apart, 40 mm thick.
    const loss = Math.round(conductivity * 2 * 40 / 0.04);
    return { porosity, damage, diameter, density, conductivity, loss,
      holds: strength >= clamp, fits: loss <= limit && strength >= clamp };
  }

  // Equivalent minutes around the foaming window for this powder.
  function exposureAt800({ temperature, hold }) {
    return hold * 2 ** ((temperature - 800) / 25);
  }

  function fire(recipe) {
    const { carbonate, temperature } = recipe;
    if (!carbonate) return material(0, 0, 0);
    // 1 kg charge. Each mole of reacted CaCO3 can supply one mole of CO2.
    const moles = carbonate * 10 / 100.09;
    const gasLitres = moles * 0.08314 * (temperature + 273.15); // ideal reference at 1 bar
    const glassLitres = (1000 - 44.01 * moles) / 2500;
    // Too little exposure and the powder barely sinters. Too much and
    // cells merge, vent and collapse.
    const exposure = exposureAt800(recipe);
    const trapped = 0.85 * (1 - Math.exp(-exposure / 3));
    const excess = Math.max(0, exposure - 9) / 15 + Math.max(0, carbonate - 1) * 1.6;
    const damage = 1 - Math.exp(-excess);
    const voids = gasLitres * trapped * (1 - 0.93 * damage);
    const porosity = voids / (voids + glassLitres);
    const diameter = 0.28 + 0.21 * Math.sqrt(exposure) + 1.4 * damage;
    return material(porosity, damage, diameter);
  }

  function explain(recipe, sample) {
    if (!recipe.carbonate) return 'No gas source. Add some limestone so CO₂ can expand the softened glass.';
    if (sample.fits) return 'Your foam glass holds under pressure and saves enough power for the radio.';
    if (sample.damage > 0.12) {
      return exposureAt800(recipe) > 11
        ? 'The bubbles merged and gas escaped. Try a shorter hold or a cooler kiln.'
        : 'Too much gas opened channels between bubbles. Reduce the limestone dose.';
    }
    if (!sample.holds) return 'The walls between bubbles buckled. Try a little less limestone to leave thicker walls.';
    if (recipe.carbonate < 0.6) return 'Too little gas. Try more limestone with the same temperature and hold time.';
    return 'Thick glass walls still carry heat. Try a hotter kiln or a longer hold so the foam can expand.';
  }

  return { settings, valid, fire, explain, clamp, power, limit, radio,
    solid: material(0, 0, 0), found: material(0.936, 0, 0.82) };
})();

if (typeof module !== 'undefined') module.exports = Glass;
