import { IncomingMessage, ServerResponse } from "http";
import { parse } from "url";
import * as pageController from "../controllers/pageController.controller";
import * as postController from "../controllers/postController.controller";

export const router = async (req: IncomingMessage, res: ServerResponse) => {
  const { pathname, query } = parse(req.url || "", true);

  switch (pathname) {
    case "/":
      if (req.method === "GET") return pageController.home(req, res);
      break;
    case "/post":
      if (req.method === "GET") return pageController.detail(req, res, query.id as string);
      break;
    case "/create":
      if (req.method === "GET") return pageController.create(req, res);
      break;
    case "/edit":
      if (req.method === "GET") return pageController.edit(req, res, query.id as string);
      break;
    case "/reload":
      if (req.method === "GET") return postController.reload(req, res);
      break;
    case "/api/posts":
      return postController.api(req, res, query.id as string);
    case "/styles.css":
      if (req.method === "GET") return pageController.styles(req, res);
      break;
    case "/script.js":
      if (req.method === "GET") return pageController.scripts(req, res);
      break;
    default:
      return pageController.notFound(req, res);
  }
};
