const BACKEND_URL = "http://localhost:8080/api/apod";

export const fetchTodayApod = async () => {
  const res = await fetch(`${BACKEND_URL}/today`);
  if (!res.ok) throw new Error("Failed to fetch today's APOD");
  return res.json();
};

export const fetchApodByDate = async (date) => {
  const res = await fetch(`${BACKEND_URL}?date=${date}`);
  if (!res.ok) throw new Error("Failed to fetch APOD by date");
  return res.json();
};

export const fetchRecentApods = async () => {
  const res = await fetch(`${BACKEND_URL}/recent`);
  if (!res.ok) throw new Error("Failed to fetch recent APODs");
  return res.json();
};
