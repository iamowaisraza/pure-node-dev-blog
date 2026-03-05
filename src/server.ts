import http from "http";
import dotenv from "dotenv";
import { router } from "./routes/router.route";

dotenv.config();

const PORT = process.env.PORT || 8080;

const server = http.createServer(async (req, res) => {
  try {
    await router(req, res);
  } catch (error) {
    console.error(error);
    res.writeHead(500, { "content-type": "text/html" }).end("<h1>500 Internal Server Error</h1>");
  }
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
