"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var usersController_1 = require("../controllers/usersController");
var router = (0, express_1.Router)();
router.post("/users", usersController_1.createUser);
// router.get("/users");
// router.delete("/users");
exports.default = router;
