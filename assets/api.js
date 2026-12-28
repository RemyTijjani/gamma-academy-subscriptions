(() => {
  "use strict";
  const request = async (path, options = {}) => {
    const response = await fetch("/api" + path, {
      method: options.method || "GET",
      credentials: "include",
      headers: {
        ...(options.body ? { "content-type": "application/json" } : {}),
        ...(options.headers || {})
      },
      body: options.body ? JSON.stringify(options.body) : undefined
    });
    const payload = await response.json().catch(() => ({ ok: false, error: "The server returned an invalid response." }));
    if (!response.ok || payload.ok === false) {
      const error = new Error(payload.stage ? (payload.error || "Request failed.") + " (Stage: " + payload.stage + ")" : (payload.error || "Request failed."));
      error.status = response.status;
      throw error;
    }
    return payload;
  };
  window.GammaAPI = Object.freeze({
    catalog: () => request("/catalog"),
    register: (data) => request("/auth/register", { method: "POST", body: data }),
    login: (data) => request("/auth/login", { method: "POST", body: data }),
    me: () => request("/auth/me"),
    overview: () => request("/student/overview"),
    createEnrollment: (data) => request("/enrollments", { method: "POST", body: data }),
    initializePaystackPayment: (data) => request("/payments/paystack/initialize", { method: "POST", body: data }),
    deleteEnrollment: (enrollmentId) => request("/student/enrollments/" + encodeURIComponent(enrollmentId), { method: "DELETE" }),
    cancelPaystackPayment: (enrollmentId) => request("/payments/paystack/cancel", { method: "POST", body: { enrollmentId } }),
    logout: () => request("/auth/logout", { method: "POST", body: {} })
  });
})();