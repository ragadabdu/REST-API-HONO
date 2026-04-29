import { Hono } from "hono";
import { createUser, getUsers } from "../services/userService";

const users = new Hono();

users.post("/", async (c) => {
  try {
    const body = await c.req.json();

    if (!body.name || !body.email) {
      return c.json({ error: "Name and email required" }, 400);
    }

    const result = await createUser(body);

    return c.json({ message: "User created", result });
  } catch (err) {
    return c.json({ error: "Failed to create user" }, 500);
  }
});

users.get("/", async (c) => {
  const result = await getUsers();
  return c.json(result);
});

export default users;