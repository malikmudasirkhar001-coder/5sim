export default async function handler(req, res) {
  const path = req.url.replace(/^\/api/, '');
  const targetUrl = 'https://5sim.net' + path;

  const headers = { 'Accept': 'application/json' };
  if (req.headers.authorization) {
    headers['Authorization'] = req.headers.authorization;
  }

  const response = await fetch(targetUrl, {
    method: req.method,
    headers,
  });
  const data = await response.text();
  res.status(response.status).send(data);
}
