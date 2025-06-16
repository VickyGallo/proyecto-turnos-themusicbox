"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelAppointment = exports.scheduleAppointment = exports.getAppointmentDetail = exports.getAllAppointments = void 0;
var getAllAppointments = function (req, res) {
    res.send('Obtener el listado de todos los turnos de todos los usuarios');
};
exports.getAllAppointments = getAllAppointments;
var getAppointmentDetail = function (req, res) {
    res.send('Obtener el detalle de un turno específico');
};
exports.getAppointmentDetail = getAppointmentDetail;
var scheduleAppointment = function (req, res) {
    res.send('Agendar un nuevo turno');
};
exports.scheduleAppointment = scheduleAppointment;
var cancelAppointment = function (req, res) {
    res.send('Cambiar el estatus de un turno a “cancelled”');
};
exports.cancelAppointment = cancelAppointment;
