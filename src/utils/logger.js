export const logEvent = (type, message, data = {}) => {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");
  const logEntry = {
    timestamp: new Date().toISOString(),
    type,
    message,
    data,
  };
  logs.push(logEntry);
  localStorage.setItem("logs", JSON.stringify(logs));
};
