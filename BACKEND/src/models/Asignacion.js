import mongoose from 'mongoose';

const asignacionSchema = new mongoose.Schema({
    comision: { type: mongoose.Schema.Types.ObjectId, ref: 'Comision', required: true },
    aula: { type: mongoose.Schema.Types.ObjectId, ref: 'Aula', required: true },
    dia: { type: String, enum: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], required: true },
    horaInicio: { type: String, required: true },
    horaFin: { type: String, required: true },
    tipo: {
        type: String,
        enum: ['Oficial', 'Simulación'],
        default: 'Oficial'
    }, // Fundamental para el entorno temporal de pruebas sin afectar el cronograma oficial [cite: 350, 351]
    estado: {
        type: String,
        enum: ['Activa', 'Conflictiva', 'Liberada'],
        default: 'Activa'
    }
}, { timestamps: true });

export default mongoose.model('Asignacion', asignacionSchema);