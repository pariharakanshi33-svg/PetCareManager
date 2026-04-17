import { BreedData } from './api';

export interface Suggestion {
  id: string;
  category: 'activity' | 'grooming' | 'health' | 'diet' | 'environment';
  title: string;
  description: string;
  icon: string;
  type: string; // for reminder mapping
}

export function generateSuggestions(pet: any, breedInfo: BreedData | null, weather: any = null): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const age = parseInt(pet.age) || 0;
  const isPuppyKitten = age > 0 && age < 1 || pet.age?.toLowerCase().includes('month');
  const isSenior = age > 8;
  const weight = parseFloat(pet.weight) || 0;
  const gender = pet.gender?.toLowerCase() || '';

  // 1. Activity Suggestions (Based on Breed OR Age)
  if (breedInfo?.energy_level && breedInfo.energy_level >= 4) {
    suggestions.push({
      id: 'exercise-high',
      category: 'activity',
      title: 'High Energy Exercise',
      description: `${pet.name} is a high-energy breed. Aim for at least 1-2 hours of vigorous activity today.`,
      icon: 'Zap',
      type: 'walk'
    });
  } else if (isPuppyKitten) {
     suggestions.push({
      id: 'activity-puppy',
      category: 'activity',
      title: 'Frequent Play Sessions',
      description: `Young pets have bursts of energy. Schedule multiple short play sessions for ${pet.name}.`,
      icon: 'Zap',
      type: 'activity'
    });
  } else if (isSenior) {
     suggestions.push({
      id: 'activity-senior',
      category: 'activity',
      title: 'Gentle Activity',
      description: `Keep ${pet.name}'s joints moving with short, gentle walks to avoid strain.`,
      icon: 'Moon',
      type: 'walk'
    });
  } else if (breedInfo?.energy_level && breedInfo.energy_level <= 2) {
    suggestions.push({
      id: 'exercise-low',
      category: 'activity',
      title: 'Relaxed Activity',
      description: `Moderate play or a gentle walk is enough for ${pet.name}'s energy levels.`,
      icon: 'Moon',
      type: 'walk'
    });
  } else {
      suggestions.push({
      id: 'activity-general',
      category: 'activity',
      title: 'Daily Exercise',
      description: `Ensure ${pet.name} gets at least 30-45 minutes of daily activity to stay healthy.`,
      icon: 'Zap',
      type: 'walk'
    });
  }

  // 2. Health & Gender Specific Suggestions
  if (breedInfo?.health_risks) {
    suggestions.push({
      id: 'health-risk',
      category: 'health',
      title: 'Health Awareness',
      description: `Be aware of potential breed risks: ${breedInfo.health_risks}.`,
      icon: 'ShieldAlert',
      type: 'health'
    });
  }

  if (isSenior) {
    suggestions.push({
      id: 'health-senior',
      category: 'health',
      title: 'Senior Care Check',
      description: `As ${pet.name} gets older, consider joint supplements and bi-annual vet checks.`,
      icon: 'Heart',
      type: 'health'
    });
  } 

  if (gender === 'female') {
    suggestions.push({
      id: 'health-female',
      category: 'health',
      title: 'Female Pet Health',
      description: `Monitor ${pet.name} for any signs of heat cycle changes. Ask your vet about spaying benefits.`,
      icon: 'Heart',
      type: 'health'
    });
  } else if (gender === 'male') {
      suggestions.push({
      id: 'health-male',
      category: 'health',
      title: 'Male Pet Health',
      description: `Consult your vet about the right time for neutering to prevent health risks for ${pet.name}.`,
      icon: 'Heart',
      type: 'health'
    });
  }

  // 3. Grooming
  if (breedInfo?.grooming_needs && breedInfo.grooming_needs >= 4) {
    suggestions.push({
      id: 'grooming-high',
      category: 'grooming',
      title: 'Intensive Grooming',
      description: `Regular brushing is recommended to prevent matting for ${pet.name}'s coat type.`,
      icon: 'Wind',
      type: 'grooming'
    });
  } else {
      suggestions.push({
          id: 'grooming-standard',
          category: 'grooming',
          title: 'Routine Care',
          description: `Trim ${pet.name}'s nails and brush their coat. Dental hygiene is also important!`,
          icon: 'Scissors',
          type: 'grooming'
      });
  }

  // 4. Weight / Diet Suggestions
  if (weight > 0) {
      if (weight > 30) {
        suggestions.push({
          id: 'diet-large',
          category: 'diet',
          title: 'Weight Management',
          description: `At ${weight}kg, ${pet.name} is a large pet. Monitor diet portions to avoid joint strain.`,
          icon: 'Scale',
          type: 'food'
        });
      } else if (weight < 5 && pet.species !== 'bird') {
          suggestions.push({
          id: 'diet-small',
          category: 'diet',
          title: 'Small Pet Nutrition',
          description: `At ${weight}kg, ensure ${pet.name} gets calorie-dense meals formulated for small sizes.`,
          icon: 'Scale',
          type: 'food'
        });
      } else {
          suggestions.push({
          id: 'diet-standard',
          category: 'diet',
          title: 'Healthy Weight Tracker',
          description: `${pet.name} is tracking at ${weight}kg. Keep up the balanced, consistent diet!`,
          icon: 'Utensils',
          type: 'food'
        });
      }
  } else {
        suggestions.push({
        id: 'diet-general',
        category: 'diet',
        title: 'Nutritious Meal',
        description: `Ensure ${pet.name} is getting a balanced diet appropriate for their life stage.`,
        icon: 'Utensils',
        type: 'food'
    });
  }

  // 5. Weather Logic
  if (weather && weather.temperature > 28) {
    const isHeatSensitive = breedInfo?.temperament?.toLowerCase().includes('short snout') || 
                           breedInfo?.name?.toLowerCase().includes('bulldog') ||
                           breedInfo?.name?.toLowerCase().includes('pug') ||
                           pet.breed?.toLowerCase().includes('bulldog') ||
                           pet.breed?.toLowerCase().includes('pug');
    
    if (isHeatSensitive) {
      suggestions.push({
        id: 'weather-heat-warning',
        category: 'environment',
        title: 'Heat Sensitivity',
        description: `${pet.name} is sensitive to heat (${weather.temperature}°C). Keep them cool indoors!`,
        icon: 'ThermometerSun',
        type: 'safety'
      });
    } else {
      suggestions.push({
        id: 'weather-heat-general',
        category: 'environment',
        title: 'Stay Hydrated',
        description: `It's warm today (${weather.temperature}°C). Ensure ${pet.name} has constant access to fresh water.`,
        icon: 'Droplets',
        type: 'food'
      });
    }
  } else if (weather && weather.temperature < 5) {
      suggestions.push({
        id: 'weather-cold',
        category: 'environment',
        title: 'Cold Weather Care',
        description: `It's chilly (${weather.temperature}°C). Keep ${pet.name} warm and limit outdoor time.`,
        icon: 'Wind',
        type: 'safety'
      });
  }

  return suggestions.slice(0, 6);
}
