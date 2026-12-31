// Serves /slow, a 200 kB file sent over 20 seconds, and /ping, which answers at once.
require("node:http")
	.createServer((request, response) => {
		if (request.url === "/ping") {
			response.end("pong");
			return;
		}
		response.writeHead(200, { "content-type": "application/octet-stream" });
		let sent = 0;
		const timer = setInterval(() => {
			response.write(Buffer.alloc(10_000));
			if (++sent === 20) {
				clearInterval(timer);
				response.end();
			}
		}, 1000);
		request.on("close", () => clearInterval(timer));
	})
	.listen(3055, () => console.log("listening on 3055"));
