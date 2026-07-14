// City to coordinates mapping for Indonesia
export const CITY_COORDINATES: Record<string, [number, number]> = {
  // Sumatra
  'Aceh': [95.3238, 5.5483],
  'Medan': [98.6722, 3.5952],
  'Pekanbaru': [101.4500, 0.5071],
  
  // Riau Islands
  'Batam': [104.0305, 1.0456],
  'Natuna': [108.3870, 3.8155],
  
  // Java
  'Jakarta': [106.8456, -6.2088],
  'Bekasi': [107.0008, -6.2349],
  'Bogor': [106.8020, -6.5971],
  'Depok': [106.8316, -6.3850],
  'Tangerang': [106.6297, -6.1781],
  'Banten': [106.1640, -6.1149],
  'Bintaro': [106.7310, -6.2700],
  'Subang': [107.7526, -6.5714],
  'Karawang': [107.2959, -6.3106],
  'Bandung': [107.6191, -6.9175],
  'Semarang': [110.4203, -6.9666],
  'Solo': [110.8223, -7.5755],
  'Yogya': [110.3647, -7.7956],
  'Kediri': [112.0174, -7.8480],
  'Malang': [112.6326, -7.9797],
  'Surabaya': [112.7508, -7.2575],
  
  // Kalimantan
  'Balikpapan': [116.8529, -1.2654],
  'Bontang': [117.5000, 0.1333],
  
  // Sulawesi
  'Makassar': [119.4327, -5.1477],
  'Parepare': [119.6255, -4.0135],
  
  // Nusa Tenggara
  'Lombok': [116.3249, -8.5830],
  'Sumba': [119.9500, -9.6500],
  
  // Bali
  'Bali': [115.1889, -8.4095],
  'Canggu': [115.1304, -8.6478],
  'Ubud': [115.2625, -8.5069],
  'Denpasar': [115.2193, -8.6500],
  'Sanur': [115.2638, -8.7086],
};

export function getCityCoordinates(city: string): [number, number] | null {
  // Try exact match first
  if (CITY_COORDINATES[city]) {
    return CITY_COORDINATES[city];
  }
  
  // Try case-insensitive match
  const normalizedCity = city.toLowerCase().trim();
  for (const [key, coords] of Object.entries(CITY_COORDINATES)) {
    if (key.toLowerCase() === normalizedCity) {
      return coords;
    }
  }
  
  return null;
}
