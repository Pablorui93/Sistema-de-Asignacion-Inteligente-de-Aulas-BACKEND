import Docente from '../models/Docente.js';

export const getDocentes = async (req, res) => {
    try {
        const docentes = await Docente.find({});
        res.status(200).json(docentes);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los docentes', error: error.message });
    }
};

export const createDocente = async (req, res) => {
    try {
        const { nombre, apellido, legajo, disponibilidad, incompatibilidadesRecurrentes } = req.body;

        const docenteExiste = await Docente.findOne({ legajo });
        if (docenteExiste) {
            return res.status(400).json({ mensaje: 'Ya existe un docente con ese legajo' });
        }

        const nuevoDocente = await Docente.create({
            nombre, apellido, legajo, disponibilidad, incompatibilidadesRecurrentes
        });

        res.status(201).json(nuevoDocente);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear el docente', error: error.message });
    }
};

export const updateDocente = async (req, res) => {
    try {
        const docenteActualizado = await Docente.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!docenteActualizado) return res.status(404).json({ mensaje: 'Docente no encontrado' });
        res.status(200).json(docenteActualizado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar', error: error.message });
    }
};

export const deleteDocente = async (req, res) => {
    try {
        const docenteEliminado = await Docente.findByIdAndDelete(req.params.id);
        if (!docenteEliminado) return res.status(404).json({ mensaje: 'Docente no encontrado' });
        res.status(200).json({ mensaje: 'Docente eliminado' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar', error: error.message });
    }
};