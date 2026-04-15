function ok(data, message = "ok") {
  return { success: true, message, data };
}

function fail(message, details) {
  return { success: false, message, details };
}

module.exports = { ok, fail };
