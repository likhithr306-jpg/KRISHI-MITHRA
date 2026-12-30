const test = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const User = require("../models/User");
const { register } = require("../controllers/authController");

test("registration preserves the selected active crop without returning the password", async () => {
  const originalFindOne = User.findOne;
  const originalCreate = User.create;
  let createdUser;
  User.findOne = async () => null;
  User.create = async (user) => {
    createdUser = { _id: "new-farmer-id", ...user };
    return createdUser;
  };

  const app = express();
  app.use(express.json());
  app.post("/register", register);
  const server = app.listen(0);

  try {
    await new Promise((resolve) => server.once("listening", resolve));
    const response = await fetch(`http://127.0.0.1:${server.address().port}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Farmer",
        phone: "9876543210",
        password: "secure-pass-123",
        activeCrop: "  Paddy (Sona Masoori)  ",
      }),
    });
    const result = await response.json();

    assert.equal(response.status, 201);
    assert.equal(createdUser.activeCrop, "Paddy (Sona Masoori)");
    assert.equal(result.user.activeCrop, "Paddy (Sona Masoori)");
    assert.equal(result.user.password, undefined);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    User.findOne = originalFindOne;
    User.create = originalCreate;
  }
});

test("registration without a crop starts with no active crop or completed tasks", async () => {
  const originalFindOne = User.findOne;
  const originalCreate = User.create;
  let createdUser;
  User.findOne = async () => null;
  User.create = async (user) => {
    createdUser = { _id: "new-farmer-id", ...user };
    return createdUser;
  };

  const app = express();
  app.use(express.json());
  app.post("/register", register);
  const server = app.listen(0);

  try {
    await new Promise((resolve) => server.once("listening", resolve));
    const response = await fetch(`http://127.0.0.1:${server.address().port}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "New Farmer",
        phone: "9876543210",
        password: "secure-pass-123",
      }),
    });
    const result = await response.json();

    assert.equal(response.status, 201);
    assert.equal(createdUser.activeCrop, "");
    assert.equal(createdUser.currentStage, "Setup");
    assert.deepEqual(createdUser.completedTasks, {});
    assert.equal(result.user.activeCrop, "");
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    User.findOne = originalFindOne;
    User.create = originalCreate;
  }
});
