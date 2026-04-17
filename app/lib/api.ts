const DOG_API_URL = 'https://api.thedogapi.com/v1';
const CAT_API_URL = 'https://api.thecatapi.com/v1';
import birdsData from './birds.json';

export interface BreedData {
  id: string;
  name: string;
  temperament?: string;
  energy_level?: number;
  grooming_needs?: number;
  health_risks?: string;
  life_span?: string;
  weight_metric?: string;
  origin?: string;
  description?: string;
}

export async function fetchDogBreeds(): Promise<BreedData[]> {
  try {
    const response = await fetch(`${DOG_API_URL}/breeds`);
    const data = await response.json();
    
    if (!Array.isArray(data)) {
      console.warn('Dog API did not return an array (likely requires API key limit). Using fallback data.');
      return [
        { id: '1', name: 'Golden Retriever', temperament: 'Friendly', energy_level: 4, grooming_needs: 3, health_risks: 'Joint issues', life_span: '10-12 years', weight_metric: '25-34' },
        { id: '2', name: 'Bulldog', temperament: 'Docile', energy_level: 2, grooming_needs: 1, health_risks: 'Breathing issues, Heat sensitivity', life_span: '8-10 years', weight_metric: '18-23' },
        { id: '3', name: 'Poodle', temperament: 'Intelligent', energy_level: 4, grooming_needs: 5, health_risks: 'Eye disorders', life_span: '12-15 years', weight_metric: '20-32' }
      ];
    }
    
    return data.map((b: any) => ({
      id: b.id?.toString() || Math.random().toString(),
      name: b.name,
      temperament: b.temperament,
      energy_level: b.energy_level || 3, // Fallback
      grooming_needs: b.grooming_needs || 3,
      health_risks: b.health_issues || 'General canine health risks',
      life_span: b.life_span,
      weight_metric: b.weight?.metric
    }));
  } catch (error) {
    console.error('Error fetching dog breeds:', error);
    return [];
  }
}

export async function fetchCatBreeds(): Promise<BreedData[]> {
  try {
    const response = await fetch(`${CAT_API_URL}/breeds`);
    const data = await response.json();
    
    if (!Array.isArray(data)) {
      console.warn('Cat API did not return an array. Using fallback data.');
      return [
        { id: 'c1', name: 'Persian', temperament: 'Quiet', energy_level: 2, grooming_needs: 5, health_risks: 'Breathing issues', life_span: '14-15 years', weight_metric: '3-5' },
        { id: 'c2', name: 'Siamese', temperament: 'Vocal', energy_level: 4, grooming_needs: 2, health_risks: 'Dental disease', life_span: '12-15 years', weight_metric: '4-6' },
        { id: 'c3', name: 'Maine Coon', temperament: 'Gentle', energy_level: 3, grooming_needs: 4, health_risks: 'Heart disease', life_span: '12-15 years', weight_metric: '5-9' }
      ];
    }
    
    return data.map((b: any) => ({
      id: b.id,
      name: b.name,
      temperament: b.temperament,
      energy_level: b.energy_level || 3,
      grooming_needs: b.grooming || 3,
      health_risks: b.health_issues || b.health_risks || 'General feline health risks',
      life_span: b.life_span,
      weight_metric: b.weight?.metric,
      description: b.description
    }));
  } catch (error) {
    console.error('Error fetching cat breeds:', error);
    return [];
  }
}



export async function fetchBirdBreeds(): Promise<BreedData[]> {
    return birdsData as BreedData[];
}

export async function getBreedInfo(species: string, breedName: string): Promise<BreedData | null> {
    if (!species || !breedName) return null;
    const cacheKey = `breed_info_${species}_${breedName.toLowerCase().replace(/\s+/g, '_')}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);

    let breeds: BreedData[] = [];
    const s = species.toLowerCase();
    
    if (s.includes('dog')) breeds = await fetchDogBreeds();
    else if (s.includes('cat')) breeds = await fetchCatBreeds();
    else if (s.includes('bird')) breeds = await fetchBirdBreeds();

    const info = breeds.find(b => b.name.toLowerCase().includes(breedName.toLowerCase())) || null;
    
    if (info) {
        localStorage.setItem(cacheKey, JSON.stringify(info));
    }
    
    return info;
}

export async function getCurrentWeather(lat?: number, lon?: number) {
    // Using a public free API that doesn't require keys for basic info if possible
    // Alternatively, just mock it or use a default if no key.
    // Let's use Open-Meteo as it's free and no key required.
    try {
        const url = lat && lon 
            ? `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
            : `https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060&current_weather=true`; // Default NYC
            
        const response = await fetch(url);
        const data = await response.json();
        return data.current_weather;
    } catch (error) {
        console.error('Error fetching weather:', error);
        return null;
    }
}
