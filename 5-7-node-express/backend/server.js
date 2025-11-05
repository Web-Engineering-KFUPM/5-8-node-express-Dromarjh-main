import express from "express";
import cors from "cors";
import { getRandomQuote } from "./quotes.js";

{/*write code for cors*/}
const PORT = 3000;
const app = express();

{/*write code to define routes*/}


{/*write code to create server*/}
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
