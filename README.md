# Nick's Fabricator customer website

The React/Vite website submits contact inquiries and quote requests directly to Nick's Management System API. The website does not connect to a database. The legacy `server/` implementation is not used by the website; do not run it as a submissions destination.

## API configuration

Set the public `VITE_API_BASE_URL` to the management API's base origin, without a trailing slash or `/api` path. For example:

```text
VITE_API_BASE_URL=https://management-api.example.com
```

This value is public and is included in the website bundle. Never put database credentials, passwords, tokens, or other secrets in `VITE_*` variables.

For local development, leave `VITE_API_BASE_URL` unset to use the Vite `/api` proxy. By default, the proxy targets `http://localhost:4000`; set `VITE_API_BASE_URL` in the shell that starts Vite to use a different local or remote API origin. The management API must be running and provide:

- `POST /api/inquiries` with a JSON body containing `name`, `email`, `phone`, `subject`, and `message`.
- `POST /api/quote-requests` with multipart form fields `name`, `email`, `phone`, `category`, `service`, `customService`, `unitNumber`, `streetName`, `barangay`, `municipality`, `province`, `postalCode`, `description`, and optional `photo`.

The optional quote photo must be a JPG, PNG, or WEBP image no larger than 5 MB. Successful submissions must return HTTP 201 and JSON containing an `id`; errors should return a non-2xx response with JSON containing an `error`. If these endpoints are unavailable, submissions fail visibly; the website does not save to a fallback database.

In production, set `VITE_API_BASE_URL` to the deployed management API base origin. Its CORS configuration must allow this website's exact production origin.

## Checks

```sh
npm test
npm run build
```
