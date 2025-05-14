"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const routes_1 = __importDefault(require("./routes"));
const routes_2 = require("./presentation/falabella/routes");
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3007;
app.use(express_1.default.json());
app.use('/api', routes_1.default);
app.use('/api/v1/falabella', routes_2.FalabellaRoutes.routes);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
