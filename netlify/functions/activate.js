exports.handler = async (event) => {
  const { email, magicCode } = JSON.parse(event.body || '{}');
  if (!email || !magicCode) {
    return { statusCode: 400, body: JSON.stringify({ ok: false, why: 'Data kurang' }) };
  }
  return {
    statusCode: 200,
    body: JSON.stringify({ ok: true, order: 'ORD-' + Date.now() })
  };
};
