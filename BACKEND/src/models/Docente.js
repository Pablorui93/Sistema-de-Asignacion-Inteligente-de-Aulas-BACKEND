import mongoose from 'mongoose';

const disponibilidadSchema = new mongoose.Schema({
    dia: { type: String, enum: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] },
    horaInicio: { type: String }, // Formato "HH:mm"
    horaFin: { type: String }
}, { _id: false });

const docenteSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    apellido: { type: String, required: true },
    legajo: { type: String, unique: true },
    disponibilidad: [disponibilidadSchema], // Franjas en las que PUEDE dar clases
    incompatibilidadesRecurrentes: { type: String }
}, { timestamps: true });

export default mongoose.model('Docente', docenteSchema);