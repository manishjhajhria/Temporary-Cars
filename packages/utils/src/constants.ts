export interface CityInfo {
  city: string;
  state: string;
  slug: string;
}

export const SUPPORTED_CITIES: CityInfo[] = [
  // Delhi NCR
  { city: 'Delhi', state: 'Delhi', slug: 'delhi' },
  { city: 'Noida', state: 'Uttar Pradesh', slug: 'noida' },
  { city: 'Gurgaon', state: 'Haryana', slug: 'gurgaon' },
  { city: 'Faridabad', state: 'Haryana', slug: 'faridabad' },
  { city: 'Ghaziabad', state: 'Uttar Pradesh', slug: 'ghaziabad' },
  // Maharashtra
  { city: 'Mumbai', state: 'Maharashtra', slug: 'mumbai' },
  { city: 'Navi Mumbai', state: 'Maharashtra', slug: 'navi-mumbai' },
  { city: 'Thane', state: 'Maharashtra', slug: 'thane' },
  { city: 'Pune', state: 'Maharashtra', slug: 'pune' },
  // South India
  { city: 'Bangalore', state: 'Karnataka', slug: 'bangalore' },
  { city: 'Hyderabad', state: 'Telangana', slug: 'hyderabad' },
  { city: 'Chennai', state: 'Tamil Nadu', slug: 'chennai' },
  // East India
  { city: 'Kolkata', state: 'West Bengal', slug: 'kolkata' },
  // West India
  { city: 'Ahmedabad', state: 'Gujarat', slug: 'ahmedabad' },
  // North India
  { city: 'Jaipur', state: 'Rajasthan', slug: 'jaipur' },
  { city: 'Chandigarh', state: 'Chandigarh', slug: 'chandigarh' },
];

export function getCitiesByState(state: string): CityInfo[] {
  return SUPPORTED_CITIES.filter((c) => c.state === state);
}
