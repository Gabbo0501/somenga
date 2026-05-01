import { ApiError } from '../classes/error.mjs';

export function errorHandler(err, req, res, next) {
  if (err instanceof ApiError) {
    const { error, status, details, required } = err;
    const response = { error, status };
    if (details !== undefined) response.details = details;
    if (required !== undefined) response.required = required;
    res.status(status).json(response);
  } else {
    console.error(err && err.stack ? err.stack : err);
    res.status(500).json({ error: 'Internal server error', status: 500, details: typeof err === 'string' ? err : err.message });
  }
}
