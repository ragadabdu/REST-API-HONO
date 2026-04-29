import { Hono } from "hono";
import {
  createPost,
  getPosts,
  getPostsByUser,
} from "../services/postService";

const posts = new Hono();

posts.post("/", async (c) => {
  try {
    const body = await c.req.json();

    if (!body.title || !body.content || !body.userId) {
      return c.json({ error: "Missing fields" }, 400);
    }

    const result = await createPost(body);
    return c.json({ message: "Post created", result });
  } catch {
    return c.json({ error: "Failed to create post" }, 500);
  }
});

posts.get("/", async () => {
  return Response.json(await getPosts());
});

posts.get("/user/:id", async (c) => {
  const userId = Number(c.req.param("id"));
  const result = await getPostsByUser(userId);

  return c.json(result);
});

export default posts;