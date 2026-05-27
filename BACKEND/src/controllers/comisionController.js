import Comision from '../models/Comision.js';

export const getComisiones = async (req, res) => {
    try {
        // populate nos trae los datos cruzados de las otras colecciones
        const comisiones = await Comision.find({})
            .populate('materia', 'nombre carrera anioAcademico')
            .populate('docentes', 'nombre apellido');
        res.status(200).json(comisiones);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las comisiones', error: error.message });
    }
};


export const createComision = async (req, res) => {
    try {
        const { materia, codigo, cantidadEstimadaAlumnos, docentes, requerimientosEspecificos } = req.body;

        const nuevaComision = await Comision.create({
            materia, codigo, cantidadEstimadaAlumnos, docentes, requerimientosEspecificos
        });

        res.status(201).json(nuevaComision);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear la comisión', error: error.message });
    }
};

export const updateComision = async (req, res) => {
    try {
        const comisionActualizada = await Comision.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!comisionActualizada) return res.status(404).json({ mensaje: 'Comisión no encontrada' });
        res.status(200).json(comisionActualizada);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar', error: error.message });
    }
};

export const deleteComision = async (req, res) => {
    try {
        const comisionEliminada = await Comision.findByIdAndDelete(req.params.id);
        if (!comisionEliminada) return res.status(404).json({ mensaje: 'Comisión no encontrada' });
        res.status(200).json({ mensaje: 'Comisión eliminada' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar', error: error.message });
    }
};