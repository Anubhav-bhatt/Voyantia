const API_BASE_URL = 'http://localhost:3000/api';

export const fetchTrips = async (options = {}) => {
  try {
    const params = new URLSearchParams();
    if (options.category) params.append('category', options.category);
    if (options.region) params.append('region', options.region);
    if (options.state) params.append('state', options.state);
    if (options.country) params.append('country', options.country);
    if (options.is_carousel) params.append('is_carousel', 'true');
    if (options.is_best_seller) params.append('is_best_seller', 'true');

    const url = `${API_BASE_URL}/trips?${params.toString()}`;
    const response = await fetch(url);
    const result = await response.json();
    return result.success ? result.data : [];
  } catch (error) {
    console.error('Error fetching trips:', error);
    return [];
  }
};

export const fetchTripById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/trips/${id}`);
    const result = await response.json();
    return result.success ? result.data : null;
  } catch (error) {
    console.error('Error fetching trip by ID:', error);
    return null;
  }
};

export const fetchCategories = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/trips/categories`);
    const result = await response.json();
    return result.success ? result.data : [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
};

export const searchTrips = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/trips/search?q=${encodeURIComponent(query)}`);
    const result = await response.json();
    return result.success ? result.data : [];
  } catch (error) {
    console.error('Error searching trips:', error);
    return [];
  }
};

export const fetchDomesticDestinations = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/trips/domestic`);
    const result = await response.json();
    return result.success ? result.data : [];
  } catch (error) {
    console.error('Error fetching domestic destinations:', error);
    return [];
  }
};

export const fetchInternationalDestinations = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/trips/international`);
    const result = await response.json();
    return result.success ? result.data : [];
  } catch (error) {
    console.error('Error fetching international destinations:', error);
    return [];
  }
};
