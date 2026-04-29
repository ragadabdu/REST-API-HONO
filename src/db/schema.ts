import { mysqlTable, int, varchar, text } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
});

export const posts = mysqlTable("posts", {
  id: int("id").primaryKey().autoincrement(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),

  userId: int("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
});

export const comments = mysqlTable("comments", {
  id: int("id").primaryKey().autoincrement(),
  content: text("content").notNull(),

  postId: int("post_id")
    .notNull()
    .references(() => posts.id, { onDelete: "cascade" }),
});