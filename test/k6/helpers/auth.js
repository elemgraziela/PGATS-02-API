import http from 'k6/http';

export function registerUser(baseUrl, username, password) {
  const url = `${baseUrl}/users/register`;
  const payload = JSON.stringify({ username, password });
  const params = { headers: { 'Content-Type': 'application/json' } };
  return http.post(url, payload, params);
}

export function loginUser(baseUrl, username, password) {
  const url = `${baseUrl}/users/login`;
  const payload = JSON.stringify({ username, password });
  const params = { headers: { 'Content-Type': 'application/json' } };
  return http.post(url, payload, params);
}
