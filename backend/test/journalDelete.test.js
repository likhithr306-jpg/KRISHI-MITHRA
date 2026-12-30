const test = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const jwt = require("jsonwebtoken");
const Journal = require("../models/Journal");
const User = require("../models/User");
const userRoutes = require("../routes/userRoutes");

test("journal deletion validates IDs and scopes removal to the authenticated farmer", async () => {
  process.env.JWT_SECRET = "journal-delete-test-secret";
  const originalFindById = User.findById;
  const originalFindOneAndDelete = Journal.findOneAndDelete;
  let deletionFilter;
  User.findById = () => ({
    select: async () => ({ _id: "owner-id", name: "Test Farmer" }),
  });
  Journal.findOneAndDelete = async (filter) => {
    deletionFilter = filter;
    return { _id: filter._id };
  };

  const app = express();
  app.use("/api/user", userRoutes);
  const server = app.listen(0);

  try {
    await new Promise((resolve) => server.once("listening", resolve));
    const token = jwt.sign({ id: "owner-id" }, process.env.JWT_SECRET);
    const baseUrl = `http://127.0.0.1:${server.address().port}/api/user/journal`;
    const invalidResponse = await fetch(`${baseUrl}/invalid`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(invalidResponse.status, 400);
    assert.equal(deletionFilter, undefined);

    const id = "64b000000000000000000001";
    const response = await fetch(`${baseUrl}/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(response.status, 200);
    assert.deepEqual(deletionFilter, { _id: id, userId: "owner-id" });
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    User.findById = originalFindById;
    Journal.findOneAndDelete = originalFindOneAndDelete;
  }
});
