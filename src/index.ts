import { Hono } from "hono";
import users from "./routes/users";
import posts from "./routes/posts";
import comments from "./routes/comments";

const app = new Hono();

app.get("/", (c) => {
  return c.json({
    message: "API is running 🚀",
    routes: ["/users", "/posts", "/comments"],
  });
});

app.route("/users", users);
app.route("/posts", posts);
app.route("/comments", comments);

export default app;