module.exports = (req, res) => {
  const { code } = req.query || {};

  res.setHeader("Content-Type", "text/html; charset=utf-8");

  if (!code) {
    return res.status(200).send(`
      <html>
        <body>
          <p>No se recibió ningún <code>code</code>.</p>
        </body>
      </html>
    `);
  }

  return res.status(200).send(`
    <html>
      <body>
        <p>Code recibido:</p>
        <pre>${code}</pre>
      </body>
    </html>
  `);
};
