"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var appointmentController_1 = require("../controllers/appointmentController");
var router = express_1.default.Router();
router.get('/', appointmentController_1.getAllAppointments);
router.get('/detail', appointmentController_1.getAppointmentDetail);
router.post('/schedule', appointmentController_1.scheduleAppointment);
router.put('/cancel', appointmentController_1.cancelAppointment);
exports.default = router;
