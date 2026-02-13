import swaggerAutogen from "swagger-autogen";

const swagger = swaggerAutogen();

const doc = {
  info: {
    title: "Expo Ecommerce API",
    description: "API automatically documented",
  },
  host: "localhost:3000",
  schemes: ["http"],
};

const outputFile = "./swagger-output.json";
const endpointsFiles = ["./src/routes/*.js"]; // only scan API routes

swagger(outputFile, endpointsFiles, doc).then(() => {
  import("./src/server.js"); // start server after Swagger generation
});
