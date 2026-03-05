import { IncomingMessage, ServerResponse } from "http";
import iPost from "../types/iPosts";
import {
  blogCard,
  createPage,
  cssFile,
  detailPage,
  editPage,
  layout,
  listingPage,
  notFoundPage,
  posts,
  scriptFile,
} from "../utils/filesReader";
import { templateProcessor } from "../utils/helper";

export const home = (req: IncomingMessage, res: ServerResponse) => {
  const cards = posts.map((post: iPost) => templateProcessor(blogCard, post, true));
  const page = layout.replace("{{content}}", listingPage.replace("{{content}}", cards.join("")));
  res.writeHead(200, { "content-type": "text/html" }).end(page);
};

export const detail = (req: IncomingMessage, res: ServerResponse, id?: string) => {
  const post = posts.find((p: iPost) => p.id === Number(id));
  if (!post) return notFound(req, res);
  const page = layout.replace("{{content}}", templateProcessor(detailPage, post));
  res.writeHead(200, { "content-type": "text/html" }).end(page);
};

export const create = (req: IncomingMessage, res: ServerResponse) => {
  const page = layout.replace("{{content}}", templateProcessor(createPage, {}));
  res.writeHead(200, { "content-type": "text/html" }).end(page);
};

export const edit = (req: IncomingMessage, res: ServerResponse, id?: string) => {
  const post = posts.find((p: iPost) => p.id === Number(id));
  if (!post) return notFound(req, res);
  const page = layout.replace("{{content}}", templateProcessor(editPage, post));
  res.writeHead(200, { "content-type": "text/html" }).end(page);
};

export const styles = (req: IncomingMessage, res: ServerResponse) => {
  res.writeHead(200, { "content-type": "text/css" }).end(cssFile);
};

export const scripts = (req: IncomingMessage, res: ServerResponse) => {
  res.writeHead(200, { "content-type": "text/js" }).end(scriptFile);
};

export const notFound = (req: IncomingMessage, res: ServerResponse) => {
  const page = layout.replace("{{content}}", notFoundPage);
  res.writeHead(404, { "content-type": "text/html" }).end(page);
};
