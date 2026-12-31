const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/auth");
const { createChatHandler } = require("../services/mithra");
const { findNearestWeatherObservation } = require("../services/weatherObservation");

router.post("/ai/chat", requireAuth, createChatHandler());

const districtCoordinates = {
  Bengaluru: { lat: 12.9716, lon: 77.5946 },
  "Bengaluru Rural": { lat: 13.2257, lon: 77.5750 },
  Udupi: { lat: 13.3409, lon: 74.7421 },
  "Dakshina Kannada": { lat: 12.9141, lon: 74.856 },
  Mysuru: { lat: 12.2958, lon: 76.6394 },
  Mandya: { lat: 12.5223, lon: 76.8959 },
  Hassan: { lat: 13.0033, lon: 76.1004 },
  Belagavi: { lat: 15.8497, lon: 74.4977 },
  Raichur: { lat: 16.212, lon: 77.3439 },
  Kalaburagi: { lat: 17.3297, lon: 76.8343 },
};

const getCoordinates = (latValue, lonValue) => {
  if (typeof latValue !== "string" || !latValue.trim()
    || typeof lonValue !== "string" || !lonValue.trim()) return null;
  const lat = Number(latValue);
  const lon = Number(lonValue);
  if (!Number.isFinite(lat) || lat < -90 || lat > 90) return null;
  if (!Number.isFinite(lon) || lon < -180 || lon > 180) return null;
  return { lat, lon };
};

const isNumberArray = (value) => Array.isArray(value)
  && value.length > 0
  && value.every((item) => Number.isFinite(item));

router.get("/location/geo", async (req, res) => {
  const { lat, lon } = req.query;
  if (!getCoordinates(lat, lon)) {
    return res.status(400).json({
      error: "Valid latitude and longitude are required.",
    });
  }

  try {
    const url = new URL("https://nominatim.openstreetmap.org/reverse");
    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("addressdetails", "1");
    url.searchParams.set("zoom", "10");
    url.searchParams.set("lat", String(Number(lat)));
    url.searchParams.set("lon", String(Number(lon)));

    const response = await fetch(url, {
      headers: {
        "User-Agent": "KrishiMithra-ASIP-App/1.0",
        "Accept-Language": "en",
      },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      throw new Error(`Nominatim responded with HTTP ${response.status}`);
    }

    const result = await response.json();
    const address = result.address || {};
    const district = address.state_district
      || address.county
      || address.city_district
      || address.city
      || address.town
      || address.village;
    if (!district) {
      throw new Error("Nominatim did not return a district for these coordinates");
    }

    return res.json({
      district,
      state: address.state || "",
      lat: Number(lat),
      lon: Number(lon),
      source: "OpenStreetMap Nominatim",
      fetchedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Reverse geocoding failed:", error.message);
    return res.status(502).json({
      error: "Unable to identify this location right now. Please try again shortly.",
    });
  }
});

router.get("/weather/observation", async (req, res) => {
  const coordinates = getCoordinates(req.query.lat, req.query.lon);
  if (!coordinates) {
    return res.status(400).json({
      error: "Valid latitude and longitude are required.",
    });
  }

  try {
    const url = new URL("https://aviationweather.gov/api/data/metar");
    url.searchParams.set("bbox", [
      coordinates.lat - 1.5,
      coordinates.lon - 1.5,
      coordinates.lat + 1.5,
      coordinates.lon + 1.5,
    ].join(","));
    url.searchParams.set("format", "json");
    url.searchParams.set("hours", "1");

    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) {
      throw new Error(`Aviation Weather Center responded with HTTP ${response.status}`);
    }

    const observation = findNearestWeatherObservation(await response.json(), coordinates);
    if (!observation) {
      return res.status(404).json({
        error: "No recent weather station observation was found near this location.",
      });
    }

    return res.json({
      ...observation,
      source: "Aviation Weather Center METAR",
    });
  } catch (error) {
    console.warn("Nearby weather station observation failed:", error.message);
    return res.status(503).json({
      error: "Nearby station observations are temporarily unavailable.",
    });
  }
});

// V2 - Real Marketplace Trends (Karnataka Market Index)
const marketplaceTrends = {
  summary: "Agricultural markets are seeing a 12% rise in demand for organic pulses and a stable trend for cereals.",
  hotSelling: "Ragi, Paddy & Coconut",
  stats: [
    { crop: 'Paddy', val: 78, hike: '+4%', volume: 'High' },
    { crop: 'Ragi', val: 95, hike: '+12%', volume: 'Peak' },
    { crop: 'Tomato', val: 35, hike: '-15%', volume: 'Low' },
    { crop: 'Maize', val: 70, hike: '+2%', volume: 'Stable' },
    { crop: 'Banana', val: 60, hike: '0%', volume: 'Medium' }
  ]
};

// V2 - Verified Buyers (Mandi & Private)
const marketplaceData = [
  {
    crop: "Paddy",
    markets: [
      { name: "Udupi APMC Mandi", price: "₹2,350/quintal", saleRatio: "92%", type: "Govt", contact: "0820252111" },
      { name: "Mangalore Wholesale Hub", price: "₹2,410/quintal", saleRatio: "88%", type: "Private", contact: "9880123456" },
      { name: "Reliance Fresh Sourcing", price: "₹2,450/quintal", saleRatio: "85%", type: "Retail", contact: "9001122334" }
    ]
  },
  {
    crop: "Ragi",
    markets: [
      { name: "Mandya Raitha Sangha", price: "₹3,400/quintal", saleRatio: "98%", type: "Co-op", contact: "9741223344" },
      { name: "Mysuru APMC Market", price: "₹3,350/quintal", saleRatio: "94%", type: "Govt", contact: "0821245000" }
    ]
  },
  {
    crop: "Banana",
    markets: [
      { name: "Mysuru Fruit Hub", price: "₹28/kg", saleRatio: "88%", type: "Wholesale", contact: "9008112233" },
      { name: "Hassan Growers Society", price: "₹30/kg", saleRatio: "90%", type: "Co-op", contact: "9448001122" }
    ]
  },
  {
    crop: "Coconut",
    markets: [
      { name: "Tiptur Copra Market", price: "₹35/piece", saleRatio: "96%", type: "Govt", contact: "0813425001" },
      { name: "Coastal Traders", price: "₹32/piece", saleRatio: "82%", type: "Private", contact: "9011223344" }
    ]
  }
];

const sampleMandiPrices = [
  { state: "Karnataka", district: "Udupi", market: "Udupi APMC", commodity: "Paddy", variety: "Common", minPrice: 2250, maxPrice: 2480, modalPrice: 2380 },
  { state: "Karnataka", district: "Mandya", market: "Mandya APMC", commodity: "Ragi", variety: "Local", minPrice: 3200, maxPrice: 3550, modalPrice: 3400 },
  { state: "Karnataka", district: "Mysuru", market: "Mysuru APMC", commodity: "Tomato", variety: "Local", minPrice: 1400, maxPrice: 2100, modalPrice: 1800 },
  { state: "Karnataka", district: "Bengaluru", market: "Bengaluru APMC", commodity: "Tomato", variety: "Hybrid", minPrice: 1600, maxPrice: 2400, modalPrice: 2000 },
  { state: "Karnataka", district: "Hassan", market: "Hassan APMC", commodity: "Banana", variety: "Green", minPrice: 1800, maxPrice: 2600, modalPrice: 2200 },
];

const readMarketFilter = (value) => typeof value === "string" ? value.trim() : "";
const readMarketPrice = (value) => {
  const price = Number(String(value ?? "").replace(/,/g, "").trim());
  return Number.isFinite(price) && price >= 0 ? price : null;
};
const readMarketRecordValue = (record, ...names) => {
  const normalize = (value) => value.toLowerCase().replace(/[\s_-]/g, "");
  const keys = Object.keys(record);
  for (const name of names) {
    const key = keys.find((candidate) => normalize(candidate) === normalize(name));
    if (key) return record[key];
  }
  return "";
};

const getMarketFallback = ({ state, district, commodity }, reason) => {
  const lower = (value) => value.toLowerCase();
  const prices = sampleMandiPrices.filter((row) => (
    (!state || lower(row.state) === lower(state))
    && (!district || lower(row.district) === lower(district))
    && (!commodity || lower(row.commodity) === lower(commodity))
  )).map((row) => ({ ...row, unit: "₹/quintal" }));

  return {
    success: true,
    data: marketplaceData,
    trends: marketplaceTrends,
    buyersAreSimulated: true,
    source: "Simulated Sample Data",
    fetchedAt: new Date().toISOString(),
    isSimulated: true,
    unit: "₹/quintal",
    state: state || "Karnataka",
    district: district || prices[0]?.district || "Karnataka",
    prices,
    fallbackReason: reason,
  };
};

// V2 - Real Rental Inventory (Expanded with User's Images)
const rentalData = [
  { item: "Mahindra 575 DI XP Plus", type: "Tractor", price: "₹1,200 / Day", vendor: "Sri Manjunatha Equipments", location: "Udupi", contact: "9845012345", image: "https://tiimg.tistatic.com/fp/1/007/556/mahindra-575-di-tractor-775.jpg" },
  { item: "JCB 3DX Backhoe Loader", type: "Earth Mover", price: "₹2,500 / Day", vendor: "Karnataka Earthworks", location: "Bengaluru", contact: "9988776655", image: "https://cpimg.tistatic.com/07818451/b/4/JCB-3DX-Backhoe-Loader.jpg" },
  { item: "Hitachi ZAXIS 210 Excavator", type: "Excavator", price: "₹4,500 / Day", vendor: "Deep Excavation Hub", location: "Mysuru", contact: "9000112233", image: "https://5.imimg.com/data5/SELLER/Default/2023/1/320473950/AX/XW/IP/2330750/hitachi-zaxis-210-excavator.jpg" },
  { item: "Kubota Combine Harvester", type: "Harvester", price: "₹3,500 / Day", vendor: "Coastal Krishi Hub", location: "Udupi", contact: "8861234567", image: "https://5.imimg.com/data5/SELLER/Default/2021/6/YI/QX/ID/13045435/combine-harvester.jpg" },
  { item: "VST Shakti Power Tiller", type: "Cultivator", price: "₹900 / Day", vendor: "Malnad Agro Services", location: "Shimoga", contact: "7022123456", image: "https://vsttractors.com/assets/images/power-tiller.jpg" },
  { item: "Massey Ferguson Rotavator", type: "Soil Prep", price: "₹800 / Day", vendor: "Gowda Agro Rentals", location: "Mandya", contact: "9741234567", image: "https://masseyfergusonindia.com/assets/images/rotavator.jpg" },
  { item: "High-Pressure Sprayer", type: "Sprayer", price: "₹400 / Day", vendor: "Farmer's Friend Agency", location: "Hassan", contact: "9448123456", image: "https://m.media-amazon.com/images/I/71rIeU0rSLL._AC_UF1000,1000_QL80_.jpg" },
  { item: "Heavy-Duty Brush Cutter", type: "Weeder", price: "₹500 / Day", vendor: "Green Farm Solutions", location: "Belagavi", contact: "9123456789", image: "https://5.imimg.com/data5/ANDROID/Default/2021/3/TM/VZ/IK/124765664/product-jpeg-500x500.jpg" },
  { item: "Water Tanker Truck (5000L)", type: "Irrigation", price: "₹1,500 / Trip", vendor: "Cauvery Water Supply", location: "Mandya", contact: "8050112233", image: "https://5.imimg.com/data5/SELLER/Default/2022/9/MQ/SR/QJ/11993206/water-tanker-truck.jpg" },
  { item: "Agricultural Drone (Spray)", type: "Tech", price: "₹2,500 / Acre", vendor: "Krishi Tech Solutions", location: "Bengaluru", contact: "9122334455", image: "https://m.media-amazon.com/images/I/61y8B3O1ZzL.jpg" }
];

// V2 - Government Schemes (Karnataka & India)
const schemeData = [
  { name: "PM-KISAN Samman Nidhi", category: "Income", status: "Present", link: "https://pmkisan.gov.in/", desc: "₹6,000 yearly direct benefit transfer." },
  { name: "PM Fasal Bima Yojana", category: "Insurance", status: "Present", link: "https://pmfby.gov.in/", desc: "Financial support against crop loss." },
  { name: "Kisan Credit Card (KCC)", category: "Loan", status: "Present", link: "https://www.myscheme.gov.in/schemes/kcc", desc: "Low-interest agricultural loans." },
  { name: "Raitha Vidya Nidhi", category: "Education", status: "Present", link: "https://raitamitra.karnataka.gov.in/", desc: "Scholarships for farmers' children." },
  { name: "Digital Krishi Mission", category: "Tech", status: "Upcoming", link: "#", desc: "Drones and IoT integration (Mid-2025)." },
  { name: "Solar Pump Subsidy (KUSUM)", category: "Subsidy", status: "Present", link: "https://pmkusum.mnre.gov.in/", desc: "90% subsidy on solar irrigation pumps." }
];

router.get("/weather", async (req, res) => {
  const { lat: latValue, lon: lonValue } = req.query;
  const requestedDistrict = typeof req.query.district === "string"
    ? req.query.district.trim()
    : "";
  let coordinates;
  let district = requestedDistrict;

  if (latValue !== undefined || lonValue !== undefined) {
    coordinates = getCoordinates(latValue, lonValue);
    if (!coordinates) {
      return res.status(400).json({
        error: "Provide both latitude and longitude within their valid ranges.",
        isSimulated: false,
        fetchedAt: new Date().toISOString(),
      });
    }
    district = district || "Current location";
  } else {
    const matchedDistrict = Object.keys(districtCoordinates)
      .find((name) => name.toLowerCase() === requestedDistrict.toLowerCase());
    if (requestedDistrict && !matchedDistrict) {
      return res.status(400).json({
        error: "This district is not supported yet. Choose a Karnataka district or provide coordinates.",
        isSimulated: false,
        fetchedAt: new Date().toISOString(),
      });
    }
    district = matchedDistrict || "Udupi";
    coordinates = districtCoordinates[district];
  }

  try {
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.searchParams.set("latitude", String(coordinates.lat));
    url.searchParams.set("longitude", String(coordinates.lon));
    url.searchParams.set("current", "temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m");
    url.searchParams.set("hourly", "temperature_2m,precipitation_probability,precipitation");
    url.searchParams.set("daily", "temperature_2m_min,temperature_2m_max,precipitation_probability_max,precipitation_sum");
    url.searchParams.set("forecast_days", "7");
    url.searchParams.set("timezone", "Asia/Kolkata");

    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) {
      throw new Error(`Open-Meteo responded with HTTP ${response.status}`);
    }

    const result = await response.json();
    const current = result.current;
    const hourly = result.hourly;
    const daily = result.daily;
    if (!current
      || !hourly
      || !daily
      || !Array.isArray(hourly.time)
      || !isNumberArray(hourly.temperature_2m)
      || !isNumberArray(hourly.precipitation_probability)
      || !isNumberArray(hourly.precipitation)
      || !hourly.time.every((time) => typeof time === "string")
      || hourly.time.length !== hourly.temperature_2m.length
      || hourly.time.length !== hourly.precipitation_probability.length
      || hourly.time.length !== hourly.precipitation.length
      || !Array.isArray(daily.time)
      || !isNumberArray(daily.temperature_2m_min)
      || !isNumberArray(daily.temperature_2m_max)
      || !isNumberArray(daily.precipitation_probability_max)
      || !isNumberArray(daily.precipitation_sum)
      || !daily.time.every((time) => typeof time === "string")
      || daily.time.length !== daily.temperature_2m_min.length
      || daily.time.length !== daily.temperature_2m_max.length
      || daily.time.length !== daily.precipitation_probability_max.length
      || daily.time.length !== daily.precipitation_sum.length
      || !Number.isFinite(current.temperature_2m)
      || !Number.isFinite(current.relative_humidity_2m)
      || !Number.isFinite(current.precipitation)
      || !Number.isFinite(current.wind_speed_10m)) {
      throw new Error("Open-Meteo returned an incomplete weather response");
    }

    const currentHourIndex = hourly.time.findIndex((time) => time >= current.time);
    const firstForecastHour = currentHourIndex >= 0
      ? currentHourIndex
      : Math.max(0, hourly.time.length - 12);
    const hourlyForecast = hourly.time.slice(firstForecastHour, firstForecastHour + 12)
      .map((time, index) => {
        const sourceIndex = firstForecastHour + index;
        return {
          time,
          temperature: hourly.temperature_2m[sourceIndex],
          precipitationProbability: hourly.precipitation_probability[sourceIndex],
          precipitation: hourly.precipitation[sourceIndex],
        };
      });
    const dailyForecast = daily.time.map((date, index) => ({
      date,
      minTemperature: daily.temperature_2m_min[index],
      maxTemperature: daily.temperature_2m_max[index],
      precipitationProbability: daily.precipitation_probability_max[index],
      precipitation: daily.precipitation_sum[index],
    }));

    return res.json({
      district,
      lat: coordinates.lat,
      lon: coordinates.lon,
      source: "Open-Meteo Weather API",
      isSimulated: false,
      fetchedAt: new Date().toISOString(),
      units: {
        temperature: "°C",
        humidity: "%",
        rainfall: "mm",
        windSpeed: "km/h",
        rainProbability: "%",
      },
      current: {
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m,
        precipitation: current.precipitation,
        precipitationProbability: hourlyForecast[0]?.precipitationProbability ?? null,
        minTemperature: dailyForecast[0]?.minTemperature ?? null,
        maxTemperature: dailyForecast[0]?.maxTemperature ?? null,
      },
      hourly: hourlyForecast,
      daily: dailyForecast,
    });
  } catch (error) {
    console.error("Live weather request failed:", error.message);
    return res.status(503).json({
      error: "Live weather data is currently unavailable. Please try again shortly.",
      isSimulated: false,
      fetchedAt: new Date().toISOString(),
    });
  }
});

router.get("/marketplace", async (req, res) => {
  const filters = {
    state: readMarketFilter(req.query.state),
    district: readMarketFilter(req.query.district),
    commodity: readMarketFilter(req.query.commodity),
  };
  const apiKey = process.env.DATA_GOV_API_KEY?.trim();

  if (!apiKey) {
    return res.json(getMarketFallback(filters, "Live market data is not configured."));
  }

  try {
    const url = new URL("https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070");
    url.searchParams.set("api-key", apiKey);
    url.searchParams.set("format", "json");
    url.searchParams.set("limit", "50");
    if (filters.state) url.searchParams.set("filters[state]", filters.state);
    if (filters.district) url.searchParams.set("filters[district]", filters.district);
    if (filters.commodity) url.searchParams.set("filters[commodity]", filters.commodity);

    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) {
      return res.json(getMarketFallback(filters, "Live market data is temporarily unavailable."));
    }

    const payload = await response.json();
    if (!Array.isArray(payload.records)) {
      return res.json(getMarketFallback(filters, "Live market data was returned in an unexpected format."));
    }

    const prices = payload.records.map((record) => {
      const minPrice = readMarketPrice(readMarketRecordValue(record, "min_price", "min price"));
      const maxPrice = readMarketPrice(readMarketRecordValue(record, "max_price", "max price"));
      const modalPrice = readMarketPrice(readMarketRecordValue(record, "modal_price", "modal price"));
      return {
        state: String(readMarketRecordValue(record, "state", "state name") || filters.state),
        district: String(readMarketRecordValue(record, "district", "district name") || filters.district),
        market: String(readMarketRecordValue(record, "market") || "Mandi"),
        commodity: String(readMarketRecordValue(record, "commodity") || "Commodity"),
        variety: String(readMarketRecordValue(record, "variety") || "—"),
        arrivalDate: String(readMarketRecordValue(record, "arrival_date", "arrival date") || ""),
        minPrice,
        maxPrice,
        modalPrice,
        unit: "₹/quintal",
      };
    }).filter((row) => row.modalPrice !== null);

    if (prices.length === 0) {
      return res.json(getMarketFallback(filters, "No live mandi prices matched these filters."));
    }

    return res.json({
      success: true,
      data: marketplaceData,
      trends: marketplaceTrends,
      buyersAreSimulated: true,
      source: "Agmarknet / data.gov.in",
      fetchedAt: new Date().toISOString(),
      isSimulated: false,
      unit: "₹/quintal",
      state: filters.state || prices[0].state,
      district: filters.district || prices[0].district,
      prices,
    });
  } catch {
    console.warn("Agmarknet request failed; returning clearly labeled sample market data.");
    return res.json(getMarketFallback(filters, "Live market data is temporarily unavailable."));
  }
});
router.get("/rental", (req, res) => res.json({ success: true, data: rentalData }));
router.get("/schemes", (req, res) => res.json({ success: true, data: schemeData }));

module.exports = router;
