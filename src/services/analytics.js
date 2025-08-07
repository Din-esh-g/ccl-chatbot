import { BASE_URL } from '@/constant';
import axios from 'axios';

export default {
//   async collectAndSendAnalytics() {
//     const data = {
//       timestamp: new Date().toISOString(),
//       url: window.location.href,
//       referrer: document.referrer,
//       userAgent: navigator.userAgent,
//       screen: `${window.screen.width}x${window.screen.height}`,
//       language: navigator.language,
//       // Add more client-side data as needed
//     };

//     try {
//       // Get IP and location via external API
//       const ipResponse = await axios.get('https://ipapi.co/json/');
//       data.ip = ipResponse.data.ip;
//       data.location = ipResponse.data;
      
//       // Send to backend
//       await axios.post(BASE_URL +
//         'api/analytics', data);
//     } catch (error) {
//       console.error('Analytics error:', error);
//     }
//   }
async collectAndSendAnalytics() {
  const data = {
    timestamp: new Date().toISOString(),
    url: window.location.href,
    referrer: document.referrer,
    userAgent: navigator.userAgent,
    screen: `${window.screen.width}x${window.screen.height}`,
    language: navigator.language,
  };

  try {
    const ipResponse = await axios.get('https://ipapi.co/json/');
    const loc = ipResponse.data;
    
    // Flatten location data into main payload
    const payload = {
      ...data,
      ip: loc.ip,
      country: loc.country,
      countryName: loc.country_name,
      region: loc.region,
      regionCode: loc.region_code,
      city: loc.city,
      latitude: loc.latitude,
      longitude: loc.longitude,
      timezone: loc.timezone,
      org: loc.org
    };

    const API_URL = BASE_URL.endsWith('/')
      ? BASE_URL + 'api/analytics'
      : '/api/analytics';
      
    await axios.post(API_URL, payload);
  } catch (error) {
    console.error('Analytics error:', error);
  }
}
};