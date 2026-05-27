import mongoose from 'mongoose';

const aulaSchema = new mongoose.Schema({
    nombre: { type: String, required: true, unique: true },
    capacidad: { type: Number, required: true }, // [cite: 249]
    tipoEspacio: {
        type: String,
        enum: ['Aula Común', 'Laboratorio', 'Gabinete', 'Auditorio', 'Salón Especial'], // [cite: 252]
        default: 'Aula Común'
    },
    equipamiento: [{ type: String }], // Ej: ['Proyector', 'PCs', 'Aire Acondicionado']
    estadoOperativo: {
        type: String,
        enum: ['Disponible', 'Ocupada', 'Reservada', 'Fuera de servicio'], // [cite: 397, 398, 399, 401]
        default: 'Disponible'
    },
    restriccionesUso: { type: String } // Notas adicionales
}, { timestamps: true });

export default mongoose.model('Aula', aulaSchema);