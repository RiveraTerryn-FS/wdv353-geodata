import app from "./app/index.js";
import "./app/config/db.js";
// ------------------ SERVER CONNECTION -----------------
const PORT = process.env.PORT || 3000;
// -------------------- SERVER START --------------------
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));