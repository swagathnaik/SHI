const BASE_URL = "http://127.0.0.1:8000/api";
export async function apiSearchEvidence(query) {
  // Replace with real API endpoint
  const response = await fetch('/api/search/', {
    method: 'POST',
    headers: { 'Content-Type':'application/json' },
    body: JSON.stringify({ query }),
  });
  return response.json();
}

export async function apiChatAnalysis() {
  const response = await fetch('/api/chat_analysis/');
  return response.json();
}

export async function apiCallAnalysis() {
  const response = await fetch('/api/call_analysis/');
  return response.json();
}

export async function apiMediaGallery() {
  const response = await fetch('/api/media_gallery/');
  return response.json();
}

export async function apiGeoData() {
  const response = await fetch('/api/geo_data/');
  return response.json();
}

export async function apiEntityGraph() {
  const response = await fetch('/api/entity_graph/');
  return response.json();
}

export async function apiNotifications() {
  const response = await fetch('/api/notifications/');
  return response.json();
}

export async function apiReports() {
  const response = await fetch('/api/reports/');
  return response.json();
}
