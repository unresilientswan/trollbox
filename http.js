import express from 'express';
import https from "https";
import http from "http";
import fs from "fs/promises";
import mime from "mime-types";

const app = express();
const server = http.createServer(app);

app.use(express.static('static'));

export default server;
