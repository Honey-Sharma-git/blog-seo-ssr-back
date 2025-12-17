function sendErrMsg(res, code, message) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json");
  res.end(
    JSON.stringify({
      message,
    })
  );
}

module.exports = sendErrMsg;
