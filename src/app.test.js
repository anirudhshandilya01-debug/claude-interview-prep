const request = require("supertest");
const app = require("./app");

describe("GET /users/:id", () => {
  test("returns a user when given a valid ID", async () => {
    const res = await request(app).get("/users/1");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: 1, name: "Anirudh", role: "Developer" });
  });

  test("returns 404 when user does not exist", async () => {
    const res = await request(app).get("/users/999");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "User not found" });
  });

  test("returns 404 for non-numeric ID", async () => {
    const res = await request(app).get("/users/abc");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "User not found" });
  });
});

describe("POST /users", () => {
  test("creates a new user and returns 201 with the created user", async () => {
    const res = await request(app)
      .post("/users")
      .send({ name: "Jordan", role: "Manager" });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name: "Jordan", role: "Manager" });
    expect(typeof res.body.id).toBe("number");
  });

  test("newly created user is retrievable by ID", async () => {
    const created = await request(app)
      .post("/users")
      .send({ name: "Taylor", role: "QA" });
    const res = await request(app).get(`/users/${created.body.id}`);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ name: "Taylor", role: "QA" });
  });
});
