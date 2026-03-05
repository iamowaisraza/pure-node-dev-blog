import { IncomingMessage } from "http";

const getTransformedContent = (content: string, isCard: boolean) => {
  if (isCard) {
    return `${content.slice(0, 110)}${content.length > 110 ? "..." : ""}`;
  }
  return content;
};

export const templateProcessor = (temp: string, data: any, isCard = false) => {
  const { id, title, content, author, createdAt, views } = data;

  let output = temp.replace(/{{id}}/g, id?.toString() || "");
  output = output.replace(/{{title}}/g, title || "");
  output = output.replace(/{{content}}/g, getTransformedContent(content || "", isCard));
  output = output.replace(/{{author}}/g, author || "");
  output = output.replace(/{{createdAt}}/g, createdAt ? new Date(createdAt).toDateString() : "");
  output = output.replace(/{{views}}/g, views?.toString() || "0");

  return output;
};

export const parseBody = (req: IncomingMessage, isForm = false) => {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk: string) => {
      body += chunk;
      // Prevent large payloads
      if (body.length > 1e6) {
        reject(new Error("Payload too large"));
      }
    });

    req.on("end", () => {
      try {
        const result = isForm ? new URLSearchParams(body) : JSON.parse(body);
        resolve(result);
      } catch (err) {
        reject(new Error("Invalid request body"));
      }
    });

    req.on("error", (err) => {
      reject(err);
    });
  });
};
