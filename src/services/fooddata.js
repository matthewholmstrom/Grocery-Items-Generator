const axios = require('axios');

const FDC_BASE = 'https://api.nal.usda.gov/fdc';

async function searchFoodsFDC(query, pageSize = 10) {
  const { FDC_API_KEY } = process.env;
  if (!FDC_API_KEY) throw new Error('FDC_API_KEY missing');
  const url = `${FDC_BASE}/v1/foods/search?api_key=${FDC_API_KEY}`;
  const { data } = await axios.post(url, {
    query,
    pageSize,
    dataType: ["Branded","Survey (FNDDS)","SR Legacy","Foundation"]
  }, { timeout: 8000 });
  return data; // includes foods[], each with description, brandName, fdcId, nutrients
}

async function getFoodByFdcId(fdcId) {
  const { FDC_API_KEY } = process.env;
  if (!FDC_API_KEY) throw new Error('FDC_API_KEY missing');
  const url = `${FDC_BASE}/v1/food/${fdcId}?api_key=${FDC_API_KEY}`;
  const { data } = await axios.get(url, { timeout: 8000 });
  return data; // detailed nutrients/servings
}

/* Placeholder for UPC-based provider.
   Later: implement Kroger/Edamam/Spoonacular etc.
   For now, return a mock so your UI can integrate.
*/
async function lookupByUPC(upc) {
  // TODO: swap with real provider
  return {
    upc,
    name: "Mock UPC Item",
    brand: "MockBrand",
    unitPrice: 3.49,
    size: "16 oz",
    nutrition: { calories: 110, protein_g: 3, carbs_g: 20, fat_g: 2 }
  };
}

module.exports = { searchFoodsFDC, getFoodByFdcId, lookupByUPC };
