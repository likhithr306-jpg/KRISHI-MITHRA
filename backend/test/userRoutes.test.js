const test = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const userRoutes = require("../routes/userRoutes");

test("farm progress updates use token ownership and exclude private user fields", async () => {
  process.env.JWT_SECRET = "user-routes-test-secret";
  let updatedUserId;
  let selectedFields;
  const originalFindById = User.findById;
  const originalFindByIdAndUpdate = User.findByIdAndUpdate;
  User.findById = () => ({
    select: async () => ({ _id: "owner-id", name: "Test Farmer" }),
  });
  User.findByIdAndUpdate = (userId, update) => {
    updatedUserId = userId;
    return {
      select: async (fields) => {
        selectedFields = fields;
        return { _id: userId, ...update };
      },
    };
  };

  const app = express();
  app.use(express.json());
  app.use("/api/user", userRoutes);
  const server = app.listen(0);

  try {
    await new Promise((resolve) => server.once("listening", resolve));
    const token = jwt.sign({ id: "owner-id" }, process.env.JWT_SECRET);
    const emptyResponse = await fetch(`http://127.0.0.1:${server.address().port}/api/user/update-progress`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(emptyResponse.status, 400);

    const invalidResponse = await fetch(`http://127.0.0.1:${server.address().port}/api/user/update-progress`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        activeCrop: "Ragi",
        currentStage: "Unknown",
        completedTasks: { Injected: ["unexpected task"] },
      }),
    });
    assert.equal(invalidResponse.status, 400);
    assert.equal(updatedUserId, undefined);

    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/user/update-progress`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        userId: "attacker-id",
        activeCrop: "Ragi",
        currentStage: "Setup",
        completedTasks: {},
      }),
    });
    const result = await response.json();

    assert.equal(response.status, 200);
    assert.equal(updatedUserId, "owner-id");
    assert.match(selectedFields, /-password/);
    assert.match(selectedFields, /-otp/);
    assert.equal(result.user.password, undefined);
    assert.equal(result.user.otp, undefined);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    User.findById = originalFindById;
    User.findByIdAndUpdate = originalFindByIdAndUpdate;
  }
});
