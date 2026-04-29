import { Hono } from "hono";
import {
  createComment,
  getComments,
  getCommentsByPost,
} from "../services/commentService";

const comments = new Hono();

comments.post("/", async (c) => {
  try {
    const body = await c.req.json();

    if (!body.content || !body.postId) {
      return c.json({ error: "Missing fields" }, 400);
    }

    const result = await createComment(body);

    return c.json({ message: "Comment created", result });
  } catch {
    return c.json({ error: "Failed to create comment" }, 500);
  }
});

comments.get("/", async () => {
  return Response.json(await getComments());
});

comments.get("/post/:id", async (c) => {
  const postId = Number(c.req.param("id"));
  const result = await getCommentsByPost(postId);

  return c.json(result);
});

export default comments;