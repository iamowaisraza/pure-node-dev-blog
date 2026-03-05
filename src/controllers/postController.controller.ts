import { IncomingMessage, ServerResponse } from "http";
import { parseBody } from "../utils/helper";
import { getAllPosts, createPost, updatePost, deletePost, reloadPosts } from "../services/postService.service";
import iPost from "../types/iPosts";

export const api = async (req: IncomingMessage, res: ServerResponse, id?: string) => {
  if (req.method === "GET") {
    const posts = getAllPosts();

    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(posts));
  } else if (req.method === "POST") {
    try {
      const body = await parseBody(req, true);
      await createPost(body as iPost);

      res.writeHead(302, { Location: "/?success=1" }).end();
    } catch (err) {
      console.error("Create post failed:", err);

      return res.writeHead(302, { Location: "/?failure=1" }).end();
    }
  } else if (req.method === "PUT") {
    try {
      const body = await parseBody(req);

      const updated = await updatePost(Number(id), body as iPost);

      if (!updated) {
        throw new Error("Update failed!");
      }

      return res.writeHead(200).end("ok");
    } catch (err) {
      console.error("Update post failed:", err);

      return res.writeHead(500).end("server error");
    }
  } else if (req.method === "DELETE") {
    try {
      const deleted = await deletePost(Number(id));

      if (!deleted) {
        throw new Error("Delete failed!");
      }

      return res.writeHead(204).end();
    } catch (err) {
      console.error("Delete post failed:", err);

      return res.writeHead(500).end("server error");
    }
  } else {
    res.writeHead(404).end("API not found☹️");
    return;
  }
};

export const reload = async (req: IncomingMessage, res: ServerResponse) => {
  try {
    await reloadPosts();

    return res.writeHead(302, { Location: "/?success=1" }).end();
  } catch (err) {
    return res.writeHead(302, { Location: "/?failure=1" }).end();
  }
};
