import fs from "fs";
import { join } from "path";

// Data Files👇🏻
export let posts = JSON.parse(fs.readFileSync(join(process.cwd(), "data", "posts.json"), "utf-8")) || [];

export const originalPosts =
  JSON.parse(fs.readFileSync(join(process.cwd(), "data", "original-posts.json"), "utf-8")) || [];

// CSS File👇🏻
export const cssFile = fs.readFileSync(join(process.cwd(), "public", "css", "styles.css"), "utf-8");

// Script File👇🏻
export const scriptFile = fs.readFileSync(join(process.cwd(), "public", "js", "script.js"), "utf-8");

// HTML Templates👇🏻
export const layout = fs.readFileSync(join(process.cwd(), "views", "layout.html"), "utf-8");

export const blogCard = fs.readFileSync(join(process.cwd(), "views", "blog-card.html"), "utf-8");

export const listingPage = fs.readFileSync(join(process.cwd(), "views", "listing-page.html"), "utf-8");

export const detailPage = fs.readFileSync(join(process.cwd(), "views", "post-detail.html"), "utf-8");

export const createPage = fs.readFileSync(join(process.cwd(), "views", "create-blog-page.html"), "utf-8");

export const editPage = fs.readFileSync(join(process.cwd(), "views", "edit-blog-page.html"), "utf-8");

export const notFoundPage = fs.readFileSync(join(process.cwd(), "views", "404.html"), "utf-8");

export const reloadPost = () => {
  posts = JSON.parse(JSON.stringify(originalPosts));
};
