const http = require("http");
const path = require("path");
const fs = require("fs");

const sendErrMsg = require("./utils/errorMsg.js");

const PORT = 8000;

function sendBlogData(res, blogData, blogId) {
  if (blogData) {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(
      JSON.stringify({
        data: blogData,
        message: "Blog data retrieved successfully",
      })
    );
  } else {
    sendErrMsg(res, 404, `Resource with id: ${blogId} not found`);
  }
}

const server = http.createServer((req, res) => {
  const { url, method } = req;

  const blogIdMatch = url.match(/^\/blogs\/([^/]+)$/);
  if (blogIdMatch && method === "GET") {
    const blogId = blogIdMatch[1];

    const dbPath = path.join(__dirname, "data.json");
    let blogData = null;

    fs.readFile(dbPath, (err, data) => {
      if (err) {
        sendErrMsg(res, 500, "Something went wrong on our end");
      }

      const decodedData = data.toString();
      try {
        const parsedData = JSON.parse(decodedData);
        blogData = parsedData.find((blog) => {
          return blog.blogId === blogId;
        });

        sendBlogData(res, blogData, blogId);
      } catch (error) {
        console.log("Error parsing data: ", error);
        return sendErrMsg(res, 500, "Something went wrong on our end.");
      }
    });
  } else {
    sendErrMsg(res, 404, "Resource not found");
  }
});

server.listen(PORT, () => {
  console.log("Server is running on PORT:", PORT);
});
