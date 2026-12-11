import assert from "node:assert/strict";
import { createApiServer } from "./server.mjs";

const server = createApiServer();

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
const baseUrl = `http://127.0.0.1:${address.port}`;

try {
  // 1. Health check
  const healthRes = await fetch(`${baseUrl}/api/health`);
  assert.equal(healthRes.status, 200);
  const health = await healthRes.json();
  assert.equal(health.status, "ok");
  assert.equal(health.database, "sqlite-connected");
  assert.ok(health.counts.services >= 6);

  // 2. Public content check
  const contentRes = await fetch(`${baseUrl}/api/content`);
  assert.equal(contentRes.status, 200);
  const content = await contentRes.json();
  assert.equal(content.siteSettings.email, "capitalsoftbd@gmail.com");
  assert.equal(content.siteSettings.salesEmail, "sales@capitalsoftbd.tech");
  assert.equal(content.siteSettings.phone, "01634923784");

  // 3. Unauthorized admin access blocked
  const unauthRes = await fetch(`${baseUrl}/api/admin/overview`);
  assert.equal(unauthRes.status, 401);

  // 4. Login with Admin / @71green
  const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "Admin", password: "@71green" }),
  });
  assert.equal(loginRes.status, 200);
  const loginData = await loginRes.json();
  assert.equal(loginData.ok, true);
  assert.ok(loginData.token);

  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${loginData.token}`,
  };

  // 5. Contact submission -> Admin read -> Update status -> Delete
  const contactRes = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Test Client",
      email: "client@example.com",
      message: "Need an enterprise portal.",
    }),
  });
  assert.equal(contactRes.status, 201);
  const contactData = await contactRes.json();
  assert.ok(contactData.referenceId.startsWith("CSBD-"));

  const inqListRes = await fetch(`${baseUrl}/api/admin/inquiries`, { headers: authHeaders });
  const inqList = await inqListRes.json();
  const createdInq = inqList.items.find((i) => i.referenceId === contactData.referenceId);
  assert.ok(createdInq);

  const patchRes = await fetch(`${baseUrl}/api/admin/inquiries/${createdInq.id}`, {
    method: "PATCH",
    headers: authHeaders,
    body: JSON.stringify({ status: "contacted", adminNotes: "Verified via test" }),
  });
  assert.equal(patchRes.status, 200);

  const delInqRes = await fetch(`${baseUrl}/api/admin/inquiries/${createdInq.id}`, {
    method: "DELETE",
    headers: authHeaders,
  });
  assert.equal(delInqRes.status, 200);

  // 6. Insight Post Create -> Update -> Delete
  const postRes = await fetch(`${baseUrl}/api/admin/insights`, {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify({
      title: "Automated Test Post",
      excerpt: "Testing full CRUD cycle.",
      content: ["Paragraph 1", "Paragraph 2"],
    }),
  });
  assert.equal(postRes.status, 201);
  const postData = await postRes.json();

  const putPostRes = await fetch(`${baseUrl}/api/admin/insights/${postData.id}`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({
      title: "Automated Test Post Updated",
      excerpt: "Updated excerpt.",
      content: ["Paragraph 1 updated"],
      status: "published",
    }),
  });
  assert.equal(putPostRes.status, 200);

  const delPostRes = await fetch(`${baseUrl}/api/admin/insights/${postData.id}`, {
    method: "DELETE",
    headers: authHeaders,
  });
  assert.equal(delPostRes.status, 200);

  console.log("ALL BACKEND API & SQLITE TESTS PASSED!");
} finally {
  server.close();
}
