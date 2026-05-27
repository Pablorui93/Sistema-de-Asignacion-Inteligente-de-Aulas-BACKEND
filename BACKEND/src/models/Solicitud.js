import mongoose from 'mongoose';

const solicitudSchema = new mongoose.Schema({
    docente: { type: mongoose.Schema.Types.ObjectId, ref: 'Docente', required: true },
    motivo: { type: String, enum: ['Cambio de aula', 'Solicitud de gabinete', 'Necesidad de equipamiento', 'Modificación horaria', 'Otro'], required: true },
    prioridad: { type: String, enum: ['Alta', 'Media', 'Baja'], default: 'Media' },
    descripcion: { type: String },
    estado: { type: String, enum: ['Pendiente', 'En Revisión', 'Resuelta', 'Rechazada'], default: 'Pendiente' },
    respuestaAdministrativa: { type: String }
}, { timestamps: true });

export default mongoose.model('Solicitud', solicitudSchema);