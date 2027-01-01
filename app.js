import "dotenv/config";
import express from "express";
import "./utils/passport.js";
import CustomError from "./utils/customError.js";
import apiRouter from "./routes/apiRouter.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());

app.use("/api", apiRouter);

app.use(() => {
  throw new CustomError("Route not found", 404);
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.status || 500;
  console.log(err);
  res.status(status).json({
    message: err.message,
  });
});

app.listen(PORT, () => {
  console.log(`listening to port: ${PORT}`);
  console.log(`go to : http://localhost:${PORT}/`);
});
