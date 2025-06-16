"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var index_1 = __importDefault(require("./routes/index"));
var routes_1 = __importDefault(require("./routes"));
var morgan_1 = __importDefault(require("morgan"));
var server = (0, express_1.default)();
server.use(express_1.default.json());
server.use((0, morgan_1.default)('dev'));
server.use('/users', index_1.default);
server.use('/appointments', routes_1.default);
exports.default = server;
