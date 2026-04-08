export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.name === "ValidationError") {
    return res.status(400).send({ message: "Validation error", error: err.message });
  }

  if (err.name === "MongoError" && err.code === 11000) {
    return res.status(400).send({ message: "Duplicate field value entered" });
  }

  res.status(err.status || 500).send({
    message: err.message || "Internal server error",
  });
};
