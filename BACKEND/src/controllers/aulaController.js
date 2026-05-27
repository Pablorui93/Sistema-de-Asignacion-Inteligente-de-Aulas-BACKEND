import Aula from '../models/Aula.js';

// @desc    Obtener todas las aulas
// @route   GET /api/aulas
// @access  Public (por ahora)
export const getAulas = async (req, res) => {
    try {
        const aulas = await Aula.find({});
        res.status(200).json(aulas);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las aulas', error: error.message });
    }
};

// @desc    Crear una nueva aula
// @route   POST /api/aulas
// @access  Public (por ahora)
export const createAula = async (req, res) => {
    try {
        const { nombre, capacidad, tipoEspacio, equipamiento, estadoOperativo, restriccionesUso } = req.body;

        // Validación básica para asegurarnos de que no exista un aula con el mismo nombre
        const aulaExiste = await Aula.findOne({ nombre });
        if (aulaExiste) {
            return res.status(400).json({ mensaje: 'Ya existe un aula con ese nombre' });
        }

        const nuevaAula = await Aula.create({
            nombre,
            capacidad,
            tipoEspacio,
            equipamiento,
            estadoOperativo,
            restriccionesUso
        });

        res.status(201).json(nuevaAula);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear el aula', error: error.message });
    }
};
// @desc    Actualizar un aula existente
// @route   PUT /api/aulas/:id
export const updateAula = async (req, res) => {
    try {
        const { id } = req.params;

        // findByIdAndUpdate busca por ID y reemplaza con lo que viene en req.body. 
        // { new: true } es para que nos devuelva el objeto ya actualizado.
        const aulaActualizada = await Aula.findByIdAndUpdate(id, req.body, { new: true });

        if (!aulaActualizada) {
            return res.status(404).json({ mensaje: 'Aula no encontrada' });
        }

        res.status(200).json(aulaActualizada);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el aula', error: error.message });
    }
};

// @desc    Eliminar un aula
// @route   DELETE /api/aulas/:id
export const deleteAula = async (req, res) => {
    try {
        const { id } = req.params;
        const aulaEliminada = await Aula.findByIdAndDelete(id);

        if (!aulaEliminada) {
            return res.status(404).json({ mensaje: 'Aula no encontrada' });
        }

        res.status(200).json({ mensaje: 'Aula eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el aula', error: error.message });
    }
};