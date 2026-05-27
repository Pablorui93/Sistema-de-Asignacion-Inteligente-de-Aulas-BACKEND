import mongoose from 'mongoose';

const comisionSchema = new mongoose.Schema({
    materia: { type: mongoose.Schema.Types.ObjectId, ref: 'Materia', required: true },
    codigo: { type: String, required: true }, // Ej: "5K1"
    cantidadEstimadaAlumnos: { type: Number, required: true },
    docentes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Docente' }],
    requerimientosEspecificos: [{ type: String }] // Pisa o suma a los de la materia
}, { timestamps: true });

export default mongoose.model('Comision', comisionSchema);