exports.handler = async (event) => {
  const { email } = JSON.parse(event.body || '{}');
  if (!email) {
    return { statusCode: 400, body: JSON.stringify({ ok: false, why: 'Email kosong' }) };
  }
  return {
    statusCode: 200,
    body: JSON.stringify({ ok: true })
  };
};
