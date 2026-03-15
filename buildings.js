// Toronto Commercial Emissions Scorecard — Sample Building Data
// 80 realistic Toronto commercial buildings with real names, addresses, and coordinates

const BUILDINGS = [
  // === FINANCIAL DISTRICT / DOWNTOWN CORE ===
  { id: 1, name: "First Canadian Place", address: "100 King St W", postalCode: "M5X 1A4", neighbourhood: "Financial District", lat: 43.6490, lng: -79.3815, propertyType: "Office", grossFloorArea: 260000, totalGHG: 3900000, ghgIntensity: 15.0, electricityKWh: 28000000, naturalGasM3: 180000, energyStarScore: 92, year: 2024 },
  { id: 2, name: "TD Centre — Toronto-Dominion Tower", address: "66 Wellington St W", postalCode: "M5K 1A1", neighbourhood: "Financial District", lat: 43.6478, lng: -79.3810, propertyType: "Office", grossFloorArea: 185000, totalGHG: 4625000, ghgIntensity: 25.0, electricityKWh: 22000000, naturalGasM3: 220000, energyStarScore: 78, year: 2024 },
  { id: 3, name: "Brookfield Place — Bay Wellington Tower", address: "181 Bay St", postalCode: "M5J 2T3", neighbourhood: "Financial District", lat: 43.6488, lng: -79.3775, propertyType: "Office", grossFloorArea: 130000, totalGHG: 2340000, ghgIntensity: 18.0, electricityKWh: 16500000, naturalGasM3: 105000, energyStarScore: 88, year: 2024 },
  { id: 4, name: "Commerce Court West", address: "199 Bay St", postalCode: "M5L 1G9", neighbourhood: "Financial District", lat: 43.6495, lng: -79.3790, propertyType: "Office", grossFloorArea: 140000, totalGHG: 6300000, ghgIntensity: 45.0, electricityKWh: 18200000, naturalGasM3: 350000, energyStarScore: 52, year: 2024 },
  { id: 5, name: "Royal Bank Plaza — South Tower", address: "200 Bay St", postalCode: "M5J 2J5", neighbourhood: "Financial District", lat: 43.6475, lng: -79.3800, propertyType: "Office", grossFloorArea: 110000, totalGHG: 3850000, ghgIntensity: 35.0, electricityKWh: 14000000, naturalGasM3: 200000, energyStarScore: 65, year: 2024 },
  { id: 6, name: "Scotia Plaza", address: "40 King St W", postalCode: "M5H 3Y2", neighbourhood: "Financial District", lat: 43.6493, lng: -79.3805, propertyType: "Office", grossFloorArea: 170000, totalGHG: 5100000, ghgIntensity: 30.0, electricityKWh: 20000000, naturalGasM3: 265000, energyStarScore: 71, year: 2024 },
  { id: 7, name: "Trump International Hotel & Tower", address: "325 Bay St", postalCode: "M5H 4G3", neighbourhood: "Financial District", lat: 43.6465, lng: -79.3780, propertyType: "Hotel", grossFloorArea: 52000, totalGHG: 3640000, ghgIntensity: 70.0, electricityKWh: 8500000, naturalGasM3: 250000, energyStarScore: 38, year: 2024 },
  { id: 8, name: "The Fairmont Royal York", address: "100 Front St W", postalCode: "M5J 1E3", neighbourhood: "Financial District", lat: 43.6455, lng: -79.3815, propertyType: "Hotel", grossFloorArea: 62000, totalGHG: 5580000, ghgIntensity: 90.0, electricityKWh: 11000000, naturalGasM3: 400000, energyStarScore: 25, year: 2024 },
  { id: 9, name: "CF Toronto Eaton Centre", address: "220 Yonge St", postalCode: "M5B 2H1", neighbourhood: "Downtown Yonge", lat: 43.6544, lng: -79.3807, propertyType: "Retail", grossFloorArea: 230000, totalGHG: 11500000, ghgIntensity: 50.0, electricityKWh: 35000000, naturalGasM3: 550000, energyStarScore: 55, year: 2024 },
  { id: 10, name: "PATH Network — Union Station Hub", address: "65 Front St W", postalCode: "M5J 1E6", neighbourhood: "Financial District", lat: 43.6452, lng: -79.3806, propertyType: "Retail", grossFloorArea: 45000, totalGHG: 1575000, ghgIntensity: 35.0, electricityKWh: 6200000, naturalGasM3: 72000, energyStarScore: 68, year: 2024 },

  // === MIDTOWN / YONGE & EGLINTON ===
  { id: 11, name: "Yonge Eglinton Centre", address: "2300 Yonge St", postalCode: "M4P 1E4", neighbourhood: "Midtown", lat: 43.7076, lng: -79.3987, propertyType: "Office", grossFloorArea: 72000, totalGHG: 2880000, ghgIntensity: 40.0, electricityKWh: 9500000, naturalGasM3: 155000, energyStarScore: 58, year: 2024 },
  { id: 12, name: "Canada Square", address: "2200 Yonge St", postalCode: "M4S 2C6", neighbourhood: "Midtown", lat: 43.7060, lng: -79.3985, propertyType: "Mixed Use", grossFloorArea: 55000, totalGHG: 2475000, ghgIntensity: 45.0, electricityKWh: 7200000, naturalGasM3: 135000, energyStarScore: 50, year: 2024 },
  { id: 13, name: "RioCan Yonge Eglinton Centre", address: "2294 Yonge St", postalCode: "M4P 2W6", neighbourhood: "Midtown", lat: 43.7072, lng: -79.3980, propertyType: "Retail", grossFloorArea: 28000, totalGHG: 1680000, ghgIntensity: 60.0, electricityKWh: 5600000, naturalGasM3: 90000, energyStarScore: 42, year: 2024 },
  { id: 14, name: "Minto Midtown Condos", address: "2427 Yonge St", postalCode: "M4P 2H4", neighbourhood: "Midtown", lat: 43.7095, lng: -79.3992, propertyType: "Multifamily Housing", grossFloorArea: 48000, totalGHG: 1200000, ghgIntensity: 25.0, electricityKWh: 5800000, naturalGasM3: 48000, energyStarScore: 80, year: 2024 },
  { id: 15, name: "Sunnybrook Health Sciences Centre", address: "2075 Bayview Ave", postalCode: "M4N 3M5", neighbourhood: "Leaside", lat: 43.7230, lng: -79.3730, propertyType: "Hospital", grossFloorArea: 150000, totalGHG: 13500000, ghgIntensity: 90.0, electricityKWh: 42000000, naturalGasM3: 850000, energyStarScore: 30, year: 2024 },

  // === NORTH YORK ===
  { id: 16, name: "North York Civic Centre", address: "5100 Yonge St", postalCode: "M2N 5V7", neighbourhood: "North York Centre", lat: 43.7677, lng: -79.4137, propertyType: "Office", grossFloorArea: 56000, totalGHG: 2800000, ghgIntensity: 50.0, electricityKWh: 8200000, naturalGasM3: 155000, energyStarScore: 48, year: 2024 },
  { id: 17, name: "Empress Walk", address: "5095 Yonge St", postalCode: "M2N 6Z4", neighbourhood: "North York Centre", lat: 43.7680, lng: -79.4130, propertyType: "Mixed Use", grossFloorArea: 42000, totalGHG: 1470000, ghgIntensity: 35.0, electricityKWh: 5500000, naturalGasM3: 75000, energyStarScore: 66, year: 2024 },
  { id: 18, name: "Procter & Gamble Canada HQ", address: "4711 Yonge St", postalCode: "M2N 6K8", neighbourhood: "North York Centre", lat: 43.7620, lng: -79.4110, propertyType: "Office", grossFloorArea: 38000, totalGHG: 760000, ghgIntensity: 20.0, electricityKWh: 4800000, naturalGasM3: 28000, energyStarScore: 85, year: 2024 },
  { id: 19, name: "Nestle Canada HQ", address: "25 Sheppard Ave W", postalCode: "M2N 6S8", neighbourhood: "North York Centre", lat: 43.7620, lng: -79.4100, propertyType: "Office", grossFloorArea: 30000, totalGHG: 1650000, ghgIntensity: 55.0, electricityKWh: 5200000, naturalGasM3: 95000, energyStarScore: 45, year: 2024 },
  { id: 20, name: "Bayview Village Shopping Centre", address: "2901 Bayview Ave", postalCode: "M2K 1E6", neighbourhood: "Bayview Village", lat: 43.7690, lng: -79.3870, propertyType: "Retail", grossFloorArea: 54000, totalGHG: 2430000, ghgIntensity: 45.0, electricityKWh: 8500000, naturalGasM3: 120000, energyStarScore: 53, year: 2024 },

  // === SCARBOROUGH ===
  { id: 21, name: "Scarborough Town Centre", address: "300 Borough Dr", postalCode: "M1P 4P5", neighbourhood: "Scarborough Town Centre", lat: 43.7764, lng: -79.2578, propertyType: "Retail", grossFloorArea: 130000, totalGHG: 9100000, ghgIntensity: 70.0, electricityKWh: 24000000, naturalGasM3: 510000, energyStarScore: 35, year: 2024 },
  { id: 22, name: "Centennial College Progress Campus", address: "941 Progress Ave", postalCode: "M1G 3T8", neighbourhood: "Scarborough", lat: 43.7845, lng: -79.2340, propertyType: "Office", grossFloorArea: 65000, totalGHG: 3575000, ghgIntensity: 55.0, electricityKWh: 9800000, naturalGasM3: 195000, energyStarScore: 46, year: 2024 },
  { id: 23, name: "Scarborough General Hospital", address: "3050 Lawrence Ave E", postalCode: "M1P 2V5", neighbourhood: "Scarborough", lat: 43.7560, lng: -79.2470, propertyType: "Hospital", grossFloorArea: 85000, totalGHG: 7650000, ghgIntensity: 90.0, electricityKWh: 22000000, naturalGasM3: 500000, energyStarScore: 28, year: 2024 },
  { id: 24, name: "Canadian Tire Distribution Centre", address: "2180 Markham Rd", postalCode: "M1B 5M8", neighbourhood: "Scarborough", lat: 43.8020, lng: -79.2160, propertyType: "Warehouse", grossFloorArea: 120000, totalGHG: 1200000, ghgIntensity: 10.0, electricityKWh: 5500000, naturalGasM3: 42000, energyStarScore: 90, year: 2024 },
  { id: 25, name: "Woburn Medical Centre", address: "3636 Ellesmere Rd", postalCode: "M1C 1J2", neighbourhood: "Scarborough", lat: 43.7830, lng: -79.2190, propertyType: "Office", grossFloorArea: 15000, totalGHG: 975000, ghgIntensity: 65.0, electricityKWh: 3200000, naturalGasM3: 55000, energyStarScore: 40, year: 2024 },

  // === ETOBICOKE ===
  { id: 26, name: "Sherway Gardens", address: "25 The West Mall", postalCode: "M9C 1B8", neighbourhood: "Etobicoke", lat: 43.6115, lng: -79.5570, propertyType: "Retail", grossFloorArea: 100000, totalGHG: 5500000, ghgIntensity: 55.0, electricityKWh: 17000000, naturalGasM3: 290000, energyStarScore: 47, year: 2024 },
  { id: 27, name: "Humber College North Campus", address: "205 Humber College Blvd", postalCode: "M9W 5L7", neighbourhood: "Etobicoke", lat: 43.7310, lng: -79.6070, propertyType: "Office", grossFloorArea: 82000, totalGHG: 4920000, ghgIntensity: 60.0, electricityKWh: 14000000, naturalGasM3: 275000, energyStarScore: 42, year: 2024 },
  { id: 28, name: "William Osler Health Centre — Etobicoke", address: "101 Humber College Blvd", postalCode: "M9V 1R8", neighbourhood: "Etobicoke", lat: 43.7290, lng: -79.5920, propertyType: "Hospital", grossFloorArea: 68000, totalGHG: 5440000, ghgIntensity: 80.0, electricityKWh: 16000000, naturalGasM3: 340000, energyStarScore: 32, year: 2024 },
  { id: 29, name: "Toronto Congress Centre", address: "650 Dixon Rd", postalCode: "M9W 1J1", neighbourhood: "Etobicoke", lat: 43.7120, lng: -79.5830, propertyType: "Mixed Use", grossFloorArea: 50000, totalGHG: 3250000, ghgIntensity: 65.0, electricityKWh: 9000000, naturalGasM3: 185000, energyStarScore: 39, year: 2024 },
  { id: 30, name: "Amazon YYZ Fulfillment Centre", address: "6363 Millcreek Dr", postalCode: "M9W 0A8", neighbourhood: "Etobicoke", lat: 43.7080, lng: -79.5960, propertyType: "Warehouse", grossFloorArea: 95000, totalGHG: 1425000, ghgIntensity: 15.0, electricityKWh: 7200000, naturalGasM3: 58000, energyStarScore: 82, year: 2024 },

  // === WATERFRONT / HARBOURFRONT ===
  { id: 31, name: "Harbourfront Centre", address: "235 Queens Quay W", postalCode: "M5J 2G8", neighbourhood: "Waterfront", lat: 43.6385, lng: -79.3825, propertyType: "Mixed Use", grossFloorArea: 25000, totalGHG: 1000000, ghgIntensity: 40.0, electricityKWh: 3800000, naturalGasM3: 52000, energyStarScore: 60, year: 2024 },
  { id: 32, name: "The Westin Harbour Castle", address: "1 Harbour Sq", postalCode: "M5J 1A6", neighbourhood: "Waterfront", lat: 43.6385, lng: -79.3760, propertyType: "Hotel", grossFloorArea: 55000, totalGHG: 3300000, ghgIntensity: 60.0, electricityKWh: 9500000, naturalGasM3: 185000, energyStarScore: 44, year: 2024 },
  { id: 33, name: "Redpath Sugar Refinery", address: "95 Queens Quay E", postalCode: "M5E 1A3", neighbourhood: "Waterfront", lat: 43.6425, lng: -79.3690, propertyType: "Warehouse", grossFloorArea: 42000, totalGHG: 840000, ghgIntensity: 20.0, electricityKWh: 4200000, naturalGasM3: 35000, energyStarScore: 75, year: 2024 },
  { id: 34, name: "George Brown College Waterfront", address: "51 Dockside Dr", postalCode: "M5A 0B6", neighbourhood: "Waterfront", lat: 43.6400, lng: -79.3620, propertyType: "Office", grossFloorArea: 35000, totalGHG: 700000, ghgIntensity: 20.0, electricityKWh: 4500000, naturalGasM3: 25000, energyStarScore: 84, year: 2024 },
  { id: 35, name: "Pier 27 Tower", address: "27 Queens Quay E", postalCode: "M5E 0A4", neighbourhood: "Waterfront", lat: 43.6420, lng: -79.3715, propertyType: "Multifamily Housing", grossFloorArea: 38000, totalGHG: 570000, ghgIntensity: 15.0, electricityKWh: 3200000, naturalGasM3: 22000, energyStarScore: 89, year: 2024 },

  // === EAST YORK / DANFORTH ===
  { id: 36, name: "East York Town Centre", address: "45 Overlea Blvd", postalCode: "M4H 1C3", neighbourhood: "East York", lat: 43.7080, lng: -79.3405, propertyType: "Retail", grossFloorArea: 32000, totalGHG: 2560000, ghgIntensity: 80.0, electricityKWh: 7500000, naturalGasM3: 155000, energyStarScore: 30, year: 2024 },
  { id: 37, name: "Michael Garron Hospital", address: "825 Coxwell Ave", postalCode: "M4C 3E7", neighbourhood: "East York", lat: 43.6920, lng: -79.3275, propertyType: "Hospital", grossFloorArea: 58000, totalGHG: 4060000, ghgIntensity: 70.0, electricityKWh: 12000000, naturalGasM3: 255000, energyStarScore: 36, year: 2024 },
  { id: 38, name: "Danforth Music Hall", address: "147 Danforth Ave", postalCode: "M4K 1N2", neighbourhood: "East York", lat: 43.6795, lng: -79.3520, propertyType: "Mixed Use", grossFloorArea: 4500, totalGHG: 157500, ghgIntensity: 35.0, electricityKWh: 580000, naturalGasM3: 8500, energyStarScore: 62, year: 2024 },
  { id: 39, name: "Leaside Business Park", address: "1601 Bayview Ave", postalCode: "M4G 3B5", neighbourhood: "Leaside", lat: 43.7085, lng: -79.3650, propertyType: "Office", grossFloorArea: 22000, totalGHG: 990000, ghgIntensity: 45.0, electricityKWh: 3200000, naturalGasM3: 55000, energyStarScore: 55, year: 2024 },
  { id: 40, name: "Costco East York", address: "42 Overlea Blvd", postalCode: "M4H 1B6", neighbourhood: "East York", lat: 43.7065, lng: -79.3420, propertyType: "Retail", grossFloorArea: 14000, totalGHG: 980000, ghgIntensity: 70.0, electricityKWh: 3200000, naturalGasM3: 56000, energyStarScore: 33, year: 2024 },

  // === KING WEST / QUEEN WEST / LIBERTY VILLAGE ===
  { id: 41, name: "TIFF Bell Lightbox", address: "350 King St W", postalCode: "M5V 3X5", neighbourhood: "Entertainment District", lat: 43.6465, lng: -79.3920, propertyType: "Mixed Use", grossFloorArea: 17000, totalGHG: 425000, ghgIntensity: 25.0, electricityKWh: 2400000, naturalGasM3: 18000, energyStarScore: 78, year: 2024 },
  { id: 42, name: "Metro Toronto Convention Centre", address: "255 Front St W", postalCode: "M5V 2W6", neighbourhood: "Entertainment District", lat: 43.6440, lng: -79.3880, propertyType: "Mixed Use", grossFloorArea: 64000, totalGHG: 4480000, ghgIntensity: 70.0, electricityKWh: 14000000, naturalGasM3: 260000, energyStarScore: 37, year: 2024 },
  { id: 43, name: "Liberty Village Office Complex", address: "171 East Liberty St", postalCode: "M6K 3P6", neighbourhood: "Liberty Village", lat: 43.6375, lng: -79.4175, propertyType: "Office", grossFloorArea: 28000, totalGHG: 420000, ghgIntensity: 15.0, electricityKWh: 2800000, naturalGasM3: 16000, energyStarScore: 91, year: 2024 },
  { id: 44, name: "Hotel X Toronto", address: "111 Princes' Blvd", postalCode: "M6K 3C3", neighbourhood: "Exhibition Place", lat: 43.6335, lng: -79.4130, propertyType: "Hotel", grossFloorArea: 32000, totalGHG: 1760000, ghgIntensity: 55.0, electricityKWh: 5200000, naturalGasM3: 100000, energyStarScore: 49, year: 2024 },
  { id: 45, name: "The Well", address: "410 Front St W", postalCode: "M5V 0E6", neighbourhood: "King West", lat: 43.6430, lng: -79.3960, propertyType: "Mixed Use", grossFloorArea: 105000, totalGHG: 1575000, ghgIntensity: 15.0, electricityKWh: 9500000, naturalGasM3: 55000, energyStarScore: 93, year: 2024 },

  // === BLOOR-YORKVILLE ===
  { id: 46, name: "Manulife Centre", address: "55 Bloor St W", postalCode: "M4W 1A5", neighbourhood: "Bloor-Yorkville", lat: 43.6690, lng: -79.3880, propertyType: "Mixed Use", grossFloorArea: 60000, totalGHG: 3000000, ghgIntensity: 50.0, electricityKWh: 8500000, naturalGasM3: 168000, energyStarScore: 50, year: 2024 },
  { id: 47, name: "Hudson's Bay Centre", address: "2 Bloor St E", postalCode: "M4W 1A8", neighbourhood: "Bloor-Yorkville", lat: 43.6705, lng: -79.3860, propertyType: "Retail", grossFloorArea: 68000, totalGHG: 4760000, ghgIntensity: 70.0, electricityKWh: 13500000, naturalGasM3: 280000, energyStarScore: 34, year: 2024 },
  { id: 48, name: "Four Seasons Hotel Toronto", address: "60 Yorkville Ave", postalCode: "M4W 0A4", neighbourhood: "Bloor-Yorkville", lat: 43.6710, lng: -79.3920, propertyType: "Hotel", grossFloorArea: 27000, totalGHG: 1215000, ghgIntensity: 45.0, electricityKWh: 4200000, naturalGasM3: 62000, energyStarScore: 55, year: 2024 },
  { id: 49, name: "University of Toronto — Robarts Library", address: "130 St George St", postalCode: "M5S 1A5", neighbourhood: "University", lat: 43.6645, lng: -79.3990, propertyType: "Office", grossFloorArea: 50000, totalGHG: 3500000, ghgIntensity: 70.0, electricityKWh: 10500000, naturalGasM3: 200000, energyStarScore: 35, year: 2024 },
  { id: 50, name: "Mount Sinai Hospital", address: "600 University Ave", postalCode: "M5G 1X5", neighbourhood: "Discovery District", lat: 43.6570, lng: -79.3905, propertyType: "Hospital", grossFloorArea: 72000, totalGHG: 6120000, ghgIntensity: 85.0, electricityKWh: 18000000, naturalGasM3: 395000, energyStarScore: 29, year: 2024 },

  // === ADDITIONAL DOWNTOWN / MIXED ===
  { id: 51, name: "St. Lawrence Market", address: "93 Front St E", postalCode: "M5E 1C3", neighbourhood: "St. Lawrence", lat: 43.6490, lng: -79.3715, propertyType: "Retail", grossFloorArea: 8500, totalGHG: 510000, ghgIntensity: 60.0, electricityKWh: 1800000, naturalGasM3: 28000, energyStarScore: 43, year: 2024 },
  { id: 52, name: "The Distillery District — Building 9", address: "9 Trinity St", postalCode: "M5A 3C4", neighbourhood: "Distillery District", lat: 43.6505, lng: -79.3595, propertyType: "Mixed Use", grossFloorArea: 6000, totalGHG: 180000, ghgIntensity: 30.0, electricityKWh: 820000, naturalGasM3: 9500, energyStarScore: 72, year: 2024 },
  { id: 53, name: "Canary District Condos", address: "575 Front St E", postalCode: "M5A 0K9", neighbourhood: "West Don Lands", lat: 43.6540, lng: -79.3555, propertyType: "Multifamily Housing", grossFloorArea: 42000, totalGHG: 840000, ghgIntensity: 20.0, electricityKWh: 4500000, naturalGasM3: 32000, energyStarScore: 82, year: 2024 },
  { id: 54, name: "Novotel Toronto Centre", address: "45 The Esplanade", postalCode: "M5E 1W2", neighbourhood: "St. Lawrence", lat: 43.6470, lng: -79.3730, propertyType: "Hotel", grossFloorArea: 23000, totalGHG: 1840000, ghgIntensity: 80.0, electricityKWh: 5500000, naturalGasM3: 110000, energyStarScore: 31, year: 2024 },
  { id: 55, name: "King Street Food Hall", address: "120 King St E", postalCode: "M5C 1G6", neighbourhood: "St. Lawrence", lat: 43.6500, lng: -79.3730, propertyType: "Restaurant", grossFloorArea: 3200, totalGHG: 288000, ghgIntensity: 90.0, electricityKWh: 850000, naturalGasM3: 18000, energyStarScore: 22, year: 2024 },

  // === MORE SCATTERED LOCATIONS ===
  { id: 56, name: "Yorkdale Shopping Centre", address: "3401 Dufferin St", postalCode: "M6A 2T9", neighbourhood: "North York", lat: 43.7254, lng: -79.4529, propertyType: "Retail", grossFloorArea: 170000, totalGHG: 6800000, ghgIntensity: 40.0, electricityKWh: 22000000, naturalGasM3: 340000, energyStarScore: 58, year: 2024 },
  { id: 57, name: "Shoppers World Danforth", address: "3003 Danforth Ave", postalCode: "M1L 1A7", neighbourhood: "Scarborough", lat: 43.6910, lng: -79.2785, propertyType: "Retail", grossFloorArea: 45000, totalGHG: 3375000, ghgIntensity: 75.0, electricityKWh: 10000000, naturalGasM3: 200000, energyStarScore: 32, year: 2024 },
  { id: 58, name: "Toronto Western Hospital", address: "399 Bathurst St", postalCode: "M5T 2S8", neighbourhood: "Kensington", lat: 43.6535, lng: -79.4055, propertyType: "Hospital", grossFloorArea: 62000, totalGHG: 3720000, ghgIntensity: 60.0, electricityKWh: 11000000, naturalGasM3: 230000, energyStarScore: 42, year: 2024 },
  { id: 59, name: "Longo's Laird Drive", address: "93 Laird Dr", postalCode: "M4G 3V1", neighbourhood: "Leaside", lat: 43.7100, lng: -79.3610, propertyType: "Supermarket", grossFloorArea: 5500, totalGHG: 440000, ghgIntensity: 80.0, electricityKWh: 1600000, naturalGasM3: 24000, energyStarScore: 30, year: 2024 },
  { id: 60, name: "Loblaws Queen Street", address: "585 Queen St E", postalCode: "M5A 1V3", neighbourhood: "Regent Park", lat: 43.6560, lng: -79.3585, propertyType: "Supermarket", grossFloorArea: 8000, totalGHG: 560000, ghgIntensity: 70.0, electricityKWh: 2100000, naturalGasM3: 32000, energyStarScore: 36, year: 2024 },

  // === MORE OFFICES / MIXED ===
  { id: 61, name: "CIBC Square — Tower 1", address: "81 Bay St", postalCode: "M5J 0E7", neighbourhood: "Financial District", lat: 43.6445, lng: -79.3770, propertyType: "Office", grossFloorArea: 150000, totalGHG: 1500000, ghgIntensity: 10.0, electricityKWh: 10000000, naturalGasM3: 45000, energyStarScore: 96, year: 2024 },
  { id: 62, name: "MaRS Discovery District", address: "101 College St", postalCode: "M5G 1L7", neighbourhood: "Discovery District", lat: 43.6600, lng: -79.3920, propertyType: "Office", grossFloorArea: 65000, totalGHG: 1625000, ghgIntensity: 25.0, electricityKWh: 8500000, naturalGasM3: 70000, energyStarScore: 79, year: 2024 },
  { id: 63, name: "Corus Entertainment HQ", address: "25 Dockside Dr", postalCode: "M5A 0B5", neighbourhood: "Waterfront", lat: 43.6415, lng: -79.3610, propertyType: "Office", grossFloorArea: 32000, totalGHG: 960000, ghgIntensity: 30.0, electricityKWh: 4200000, naturalGasM3: 48000, energyStarScore: 73, year: 2024 },
  { id: 64, name: "Rogers Centre", address: "1 Blue Jays Way", postalCode: "M5V 1J1", neighbourhood: "Entertainment District", lat: 43.6414, lng: -79.3894, propertyType: "Mixed Use", grossFloorArea: 52000, totalGHG: 4680000, ghgIntensity: 90.0, electricityKWh: 15000000, naturalGasM3: 280000, energyStarScore: 20, year: 2024 },
  { id: 65, name: "EY Tower", address: "100 Adelaide St W", postalCode: "M5H 0E2", neighbourhood: "Financial District", lat: 43.6500, lng: -79.3830, propertyType: "Office", grossFloorArea: 90000, totalGHG: 1620000, ghgIntensity: 18.0, electricityKWh: 9800000, naturalGasM3: 62000, energyStarScore: 87, year: 2024 },

  // === RESTAURANTS ===
  { id: 66, name: "Canoe Restaurant", address: "66 Wellington St W, 54th Fl", postalCode: "M5K 1H6", neighbourhood: "Financial District", lat: 43.6480, lng: -79.3815, propertyType: "Restaurant", grossFloorArea: 1200, totalGHG: 96000, ghgIntensity: 80.0, electricityKWh: 320000, naturalGasM3: 5800, energyStarScore: 33, year: 2024 },
  { id: 67, name: "The Keg Mansion", address: "515 Jarvis St", postalCode: "M4Y 2H7", neighbourhood: "Church-Wellesley", lat: 43.6680, lng: -79.3755, propertyType: "Restaurant", grossFloorArea: 2800, totalGHG: 168000, ghgIntensity: 60.0, electricityKWh: 620000, naturalGasM3: 9500, energyStarScore: 42, year: 2024 },
  { id: 68, name: "Terroni Adelaide", address: "57 Adelaide St E", postalCode: "M5C 1K6", neighbourhood: "Financial District", lat: 43.6510, lng: -79.3760, propertyType: "Restaurant", grossFloorArea: 900, totalGHG: 40500, ghgIntensity: 45.0, electricityKWh: 150000, naturalGasM3: 2400, energyStarScore: 55, year: 2024 },

  // === WAREHOUSES / INDUSTRIAL ===
  { id: 69, name: "Purolator National Hub", address: "5995 Avebury Rd", postalCode: "M1B 2T3", neighbourhood: "Scarborough", lat: 43.8130, lng: -79.2140, propertyType: "Warehouse", grossFloorArea: 80000, totalGHG: 400000, ghgIntensity: 5.0, electricityKWh: 1800000, naturalGasM3: 15000, energyStarScore: 95, year: 2024 },
  { id: 70, name: "FedEx Ground Toronto", address: "7050 Bramalea Rd", postalCode: "M1B 1M1", neighbourhood: "Scarborough", lat: 43.8050, lng: -79.2200, propertyType: "Warehouse", grossFloorArea: 55000, totalGHG: 440000, ghgIntensity: 8.0, electricityKWh: 2100000, naturalGasM3: 18000, energyStarScore: 92, year: 2024 },
  { id: 71, name: "Canada Post Gateway Facility", address: "4567 Dixie Rd", postalCode: "M9W 5Z5", neighbourhood: "Etobicoke", lat: 43.7150, lng: -79.5690, propertyType: "Warehouse", grossFloorArea: 72000, totalGHG: 1080000, ghgIntensity: 15.0, electricityKWh: 5200000, naturalGasM3: 42000, energyStarScore: 80, year: 2024 },

  // === MULTIFAMILY HOUSING ===
  { id: 72, name: "CityPlace LPH Tower", address: "33 Bay St", postalCode: "M5J 2Z3", neighbourhood: "Waterfront", lat: 43.6400, lng: -79.3780, propertyType: "Multifamily Housing", grossFloorArea: 52000, totalGHG: 1820000, ghgIntensity: 35.0, electricityKWh: 6500000, naturalGasM3: 95000, energyStarScore: 64, year: 2024 },
  { id: 73, name: "Aura at College Park", address: "382 Yonge St", postalCode: "M5B 1S8", neighbourhood: "Downtown Yonge", lat: 43.6570, lng: -79.3840, propertyType: "Multifamily Housing", grossFloorArea: 75000, totalGHG: 2250000, ghgIntensity: 30.0, electricityKWh: 9500000, naturalGasM3: 105000, energyStarScore: 70, year: 2024 },
  { id: 74, name: "One Bloor East", address: "1 Bloor St E", postalCode: "M4W 1A9", neighbourhood: "Bloor-Yorkville", lat: 43.6700, lng: -79.3860, propertyType: "Multifamily Housing", grossFloorArea: 60000, totalGHG: 1200000, ghgIntensity: 20.0, electricityKWh: 6200000, naturalGasM3: 42000, energyStarScore: 83, year: 2024 },

  // === SUPERMARKETS ===
  { id: 75, name: "Metro Eglinton Town Centre", address: "20 Eglinton Ave W", postalCode: "M4R 1K8", neighbourhood: "Midtown", lat: 43.7065, lng: -79.3985, propertyType: "Supermarket", grossFloorArea: 4500, totalGHG: 315000, ghgIntensity: 70.0, electricityKWh: 1200000, naturalGasM3: 18000, energyStarScore: 38, year: 2024 },
  { id: 76, name: "No Frills Dufferin Mall", address: "900 Dufferin St", postalCode: "M6H 4B1", neighbourhood: "Dufferin Grove", lat: 43.6555, lng: -79.4330, propertyType: "Supermarket", grossFloorArea: 6000, totalGHG: 540000, ghgIntensity: 90.0, electricityKWh: 2000000, naturalGasM3: 32000, energyStarScore: 22, year: 2024 },

  // === REMAINING BUILDINGS ===
  { id: 77, name: "Toronto City Hall", address: "100 Queen St W", postalCode: "M5H 2N1", neighbourhood: "Downtown", lat: 43.6535, lng: -79.3840, propertyType: "Office", grossFloorArea: 85000, totalGHG: 5525000, ghgIntensity: 65.0, electricityKWh: 15000000, naturalGasM3: 320000, energyStarScore: 38, year: 2024 },
  { id: 78, name: "Enercare Centre", address: "100 Princes Blvd", postalCode: "M6K 3C3", neighbourhood: "Exhibition Place", lat: 43.6340, lng: -79.4155, propertyType: "Mixed Use", grossFloorArea: 93000, totalGHG: 7905000, ghgIntensity: 85.0, electricityKWh: 24000000, naturalGasM3: 490000, energyStarScore: 26, year: 2024 },
  { id: 79, name: "Whole Foods Yorkville", address: "87 Avenue Rd", postalCode: "M5R 3R9", neighbourhood: "Bloor-Yorkville", lat: 43.6720, lng: -79.3948, propertyType: "Supermarket", grossFloorArea: 5200, totalGHG: 260000, ghgIntensity: 50.0, electricityKWh: 1000000, naturalGasM3: 14500, energyStarScore: 48, year: 2024 },
  { id: 80, name: "Chelsea Hotel Toronto", address: "33 Gerrard St W", postalCode: "M5G 1Z4", neighbourhood: "Downtown Yonge", lat: 43.6585, lng: -79.3830, propertyType: "Hotel", grossFloorArea: 68000, totalGHG: 5100000, ghgIntensity: 75.0, electricityKWh: 15000000, naturalGasM3: 310000, energyStarScore: 33, year: 2024 }
];

// Tier calculation utility
function getTier(ghgIntensity) {
  if (ghgIntensity <= 20) return { tier: 1, label: "Excellent", color: "#1B7A3D", stars: 5 };
  if (ghgIntensity <= 40) return { tier: 2, label: "Good", color: "#6AAB2B", stars: 4 };
  if (ghgIntensity <= 60) return { tier: 3, label: "Average", color: "#F5A623", stars: 3 };
  if (ghgIntensity <= 80) return { tier: 4, label: "Below Average", color: "#E85D3A", stars: 2 };
  return { tier: 5, label: "Poor", color: "#C0392B", stars: 1 };
}

// Colorblind-safe palette
const COLORBLIND_COLORS = {
  1: "#0072B2",
  2: "#009E73",
  3: "#E69F00",
  4: "#D55E00",
  5: "#CC79A7"
};

const COLORBLIND_PATTERNS = {
  1: "dots",
  2: "horizontal",
  3: "diagonal",
  4: "crosshatch",
  5: "vertical"
};

function getTierColor(tier, colorblind) {
  if (colorblind) return COLORBLIND_COLORS[tier];
  const colors = { 1: "#1B7A3D", 2: "#6AAB2B", 3: "#F5A623", 4: "#E85D3A", 5: "#C0392B" };
  return colors[tier];
}

const TIER_BOUNDARIES = [20, 40, 60, 80];
const TIER_LABELS = ["Excellent", "Good", "Average", "Below Average", "Poor"];
const TIER_STARS = [5, 4, 3, 2, 1];
const PROPERTY_TYPES = [...new Set(BUILDINGS.map(b => b.propertyType))].sort();
