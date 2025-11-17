const http = require('http');

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>My First Web Server</title>
      </head>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 40px;
          background-color: #2da3daff;
          color: #333;
        }
        h1 {
          color: #007BFF;
        }
        p { 
          line-height: 1.6;
        }
      </style>
      <body>
        <h1>Welcome to My First NodeJs</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt 
          ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris 
          nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit 
          esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum. Pellentesque habitant morbi tristique senectus
          et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, fermentum sit amet, justo.
        </p>
      </body>
    </html>
  `;
  res.end(html);

}).listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
