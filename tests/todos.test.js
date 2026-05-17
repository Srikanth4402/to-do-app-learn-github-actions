const request = require("supertest");
const app = require("../src/app");

describe("GET /health", () => {
  it("returns status ok", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});

describe("GET /todos", () => {
  it("returns list of todos", async () => {
    const res = await request(app).get("/todos");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

describe("POST /todos", () => {
  it("creates a new todo", async () => {
    const res = await request(app)
      .post("/todos")
      .send({ title: "Test todo" });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Test todo");
    expect(res.body.done).toBe(false);
  });

  it("rejects missing title", async () => {
    const res = await request(app).post("/todos").send({});
    expect(res.statusCode).toBe(400);
  });
});

describe("PATCH /todos/:id", () => {
  it("marks a todo as done", async () => {
    const res = await request(app).patch("/todos/1").send({ done: true });
    expect(res.statusCode).toBe(200);
    expect(res.body.done).toBe(true);
  });
});

describe("DELETE /todos/:id", () => {
  it("deletes a todo", async () => {
    const res = await request(app).delete("/todos/1");
    expect(res.statusCode).toBe(204);
  });
});
