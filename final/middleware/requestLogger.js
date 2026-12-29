/**
 * Custom requestLogger middleware (no morgan).
 * Logs HTTP method, URL, response status code, and duration in milliseconds
 * once the response finishes.
 */
function requestLogger(req, res, next) {
  const start = process.hrtime.bigint();

  res.on('finish', () => {
    const durationMs = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} - ${durationMs.toFixed(2)} ms`
    );
  });

  next();
}

module.exports = requestLogger;
