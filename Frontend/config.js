// Change this to your deployed API URL (AWS) before deploying the frontend.
// Example: "http://my-todo-api.ap-southeast-1.elasticbeanstalk.com"
// Do NOT add a trailing slash and do NOT add /api/todos here.
const PRODUCTION_API_BASE = "PASTE_YOUR_DEPLOYED_API_URL_HERE";

const isLocal =
    location.hostname === "localhost" ||
    location.hostname === "127.0.0.1" ||
    location.protocol === "file:";

const API_BASE_URL = isLocal ? "http://localhost:5000" : PRODUCTION_API_BASE;
