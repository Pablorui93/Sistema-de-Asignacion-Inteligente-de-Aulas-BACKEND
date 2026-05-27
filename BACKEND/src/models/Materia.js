import mongoose from 'mongoose';

const materiaSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    carrera: { type: String, required: true },
    anioAcademico: { type: Number, required: true }, // 1 a 5
    tipoCursada: {
        type: String,
        enum: ['Anual', 'Primer Cuatrimestre', 'Segundo Cuatrimestre'],
        required: true
    }, // Clave para la liberación automática a fin de cuatrimestre [cite: 407, 408]
    cargaHorariaSemanal: { type: Number, required: true },
    necesidadesInfraestructura: [{ type: String }] // Requisitos por defecto de la materia
}, { timestamps: true });

export default mongoose.model('Materia', materiaSchema);