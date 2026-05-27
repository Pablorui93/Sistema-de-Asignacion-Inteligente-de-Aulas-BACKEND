import Materia from '../models/Materia.js';

export const getMaterias = async (req, res) => {
    try {
        const materias = await Materia.find();
        res.status(200).json(materias);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las materias', error: error.message });
    }
};

export const createMateria = async (req, res) => {
    try {
        const nuevaMateria = await Materia.create(req.body);
        res.status(201).json(nuevaMateria);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear la materia', error: error.message });
    }
};

export const updateMateria = async (req, res) => {
    try {
        const materiaActualizada = await Materia.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!materiaActualizada) return res.status(404).json({ mensaje: 'Materia no encontrada' });
        res.status(200).json(materiaActualizada);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar', error: error.message });
    }
};

export const deleteMateria = async (req, res) => {
    try {
        const materiaEliminada = await Materia.findByIdAndDelete(req.params.id);
        if (!materiaEliminada) return res.status(404).json({ mensaje: 'Materia no encontrada' });
        res.status(200).json({ mensaje: 'Materia eliminada' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar', error: error.message });
    }
};